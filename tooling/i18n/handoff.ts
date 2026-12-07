import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
	isPublicMessage,
	markMachineTranslated,
	messagePayload,
	readReviewList,
	reviewListDirectory,
	translationBrief,
	lengthRatioOf,
} from "./engine";
import { loadGlossary } from "./glossary";
import { readMessages, webLocalesDirectory, writeTranslations } from "./po";
import { validateTranslation } from "./validate";

/**
 * Translation by an agent session instead of an API (multibahasa-seo plan, Phase 02): `exportWork` writes the empty
 * messages of a language to small JSON files with a brief; the agent fills each `translation`; `applyWork` checks every
 * one with the same rules as the API path and writes the good ones to the catalog. Rejected messages stay in their
 * file with the problems named, so the agent can fix them and apply again.
 */

export const workDirectory = fileURLToPath(new URL("./work/", import.meta.url));

export type WorkMessage = ReturnType<typeof messagePayload> & {
	/** The catalog's present text, in a `legacy` export. */
	current?: string;
	translation: string;
	problems?: string[];
};

type ExportOptions = Directories & {
	size?: number;
	/** Every message, translated or not. */
	redo?: boolean;
	/** Also the translations inherited from before Phase 02 (not in the language's `ai-translated` list), to check. */
	legacy?: boolean;
	/** Only messages of the public pages. */
	publicOnly?: boolean;
};
export type WorkFile = { locale: string; howTo: string; messages: WorkMessage[] };

type Directories = { directory?: string; work?: string; reviewDirectory?: string };

const howTo = (locale: string) =>
	`Fill every "translation" following _brief.md, then run: pnpm --filter @rezumi/tooling i18n:apply --locale ${locale}`;

export async function exportWork(locale: string, options: ExportOptions = {}) {
	const {
		directory = webLocalesDirectory,
		work = workDirectory,
		reviewDirectory = reviewListDirectory,
		size = 100,
		redo = false,
		legacy = false,
		publicOnly = false,
	} = options;
	const messages = await readMessages(locale, directory);
	const glossary = await loadGlossary(locale);
	const translated = legacy ? await readReviewList(locale, reviewDirectory) : {};
	const pending = messages
		.filter((message) => redo || !message.translation.trim() || (legacy && !(message.id in translated)))
		.filter((message) => !publicOnly || isPublicMessage(message))
		.sort((a, b) => Number(isPublicMessage(b)) - Number(isPublicMessage(a)));
	const folder = join(work, locale);
	await rm(folder, { recursive: true, force: true });
	await mkdir(folder, { recursive: true });

	const brief = [
		`# Translating Rezumi into ${locale}`,
		"",
		...translationBrief(locale, glossary, messages),
		"",
		"## How to work",
		"",
		`- Each NNN.json file here holds up to ${size} messages. Write the ${locale} text in "translation"; change nothing else.`,
		...(redo
			? [
					"- Every message is listed, including ones already translated: keep a message identical to the English when nothing needs to change.",
				]
			: []),
		...(legacy
			? [
					'- "current" is an older translation of unknown quality. Copy it to "translation" when it is right and natural; otherwise write a better one. Fix wrong meanings, literal machine phrasing, and forms of address or terms that differ from this brief.',
				]
			: []),
		`- After a few files, run \`pnpm --filter @rezumi/tooling i18n:apply --locale ${locale}\`. Accepted messages leave the files; rejected ones stay with "problems" saying what to fix.`,
		"- Files are done when this folder holds only _brief.md.",
	].join("\n");
	await writeFile(join(folder, "_brief.md"), `${brief}\n`);

	for (let index = 0; index * size < pending.length; index++) {
		const file: WorkFile = {
			locale,
			howTo: howTo(locale),
			messages: pending.slice(index * size, (index + 1) * size).map((message) => ({
				...messagePayload(message),
				...(legacy && message.translation ? { current: message.translation } : {}),
				translation: "",
			})),
		};
		await writeFile(
			join(folder, `${String(index + 1).padStart(3, "0")}.json`),
			`${JSON.stringify(file, null, "\t")}\n`,
		);
	}
	return { pending: pending.length, files: Math.ceil(pending.length / size), folder };
}

export type ApplyResult = {
	applied: number;
	rejected: { id: string; en: string; translation: string; problems: string[] }[];
	empty: number;
	files: number;
};

export async function applyWork(locale: string, options: Directories = {}): Promise<ApplyResult> {
	const { directory = webLocalesDirectory, work = workDirectory, reviewDirectory = reviewListDirectory } = options;
	const folder = join(work, locale);
	const files = (await readdir(folder).catch(() => [] as string[])).filter((file) => /^\d+\.json$/.test(file)).sort();
	const messages = await readMessages(locale, directory);
	const glossary = await loadGlossary(locale);
	const validation = { locale, keep: glossary.keep, lengthRatio: lengthRatioOf(messages) };
	const known = new Map(messages.map((message) => [message.id, message]));

	const accepted: Record<string, string> = {};
	const result: ApplyResult = { applied: 0, rejected: [], empty: 0, files: 0 };
	for (const name of files) {
		const path = join(folder, name);
		const file = JSON.parse(await readFile(path, "utf8")) as WorkFile;
		const remaining: WorkMessage[] = [];
		for (const item of file.messages) {
			const message = known.get(item.id);
			if (!message) continue; // gone from the catalog since the export
			const translation = item.translation ?? "";
			if (!translation.trim()) {
				result.empty++;
				const { problems: _, ...rest } = item;
				remaining.push(rest);
				continue;
			}
			const problems = validateTranslation(message.source, translation, validation);
			if (problems.length) {
				result.rejected.push({ id: item.id, en: message.source, translation, problems });
				remaining.push({ ...item, problems });
			} else accepted[item.id] = translation;
		}
		if (remaining.length) {
			await writeFile(path, `${JSON.stringify({ ...file, messages: remaining }, null, "\t")}\n`);
			result.files++;
		} else await rm(path);
	}

	if (Object.keys(accepted).length) {
		result.applied = await writeTranslations(locale, accepted, directory);
		await markMachineTranslated(
			locale,
			Object.fromEntries(Object.keys(accepted).map((id) => [id, known.get(id)?.source ?? ""])),
			reviewDirectory,
		);
	}
	return result;
}
