import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { formatter } from "@lingui/format-po";

/** The web app's catalogs, written by `pnpm lingui:extract` (apps/web/lingui.config.ts). */
export const webLocalesDirectory = fileURLToPath(new URL("../../apps/web/locales/", import.meta.url));
export const sourceLocale = "en-US";
export const pseudoLocale = "zu-ZA";

// Same options as apps/web/lingui.config.ts, so a write here matches what `lingui extract` writes.
const po = formatter({ lineNumbers: false });

export type CatalogMessage = {
	id: string;
	/** The English text (an ICU message). */
	source: string;
	translation: string;
	context?: string;
	/** Developer comments (`#.`), such as what a placeholder holds. */
	comments: string[];
	/** Source files the message comes from (`#:`). */
	origins: string[];
};

async function parseFile(locale: string, directory: string) {
	const filename = join(directory, `${locale}.po`);
	const text = await readFile(filename, "utf8");
	const catalog = await po.parse(text, { locale, sourceLocale, filename });
	return { filename, text, catalog };
}

/** Every locale with a catalog, sorted. */
export async function catalogLocales(directory = webLocalesDirectory) {
	return (await readdir(directory))
		.filter((file) => file.endsWith(".po"))
		.map((file) => file.slice(0, -3))
		.sort();
}

/** A locale's current messages; obsolete entries are left out. */
export async function readMessages(locale: string, directory = webLocalesDirectory): Promise<CatalogMessage[]> {
	const { catalog } = await parseFile(locale, directory);
	return Object.entries(catalog)
		.filter(([, message]) => !message.obsolete)
		.map(([id, message]) => ({
			id,
			source: message.message ?? "",
			translation: message.translation ?? "",
			...(message.context ? { context: message.context } : {}),
			comments: message.comments ?? [],
			origins: (message.origin ?? []).map(([file]) => file),
		}));
}

/** Sets translations by message id and writes the catalog back in Lingui's own format; unknown ids are ignored. */
export async function writeTranslations(
	locale: string,
	translations: Record<string, string>,
	directory = webLocalesDirectory,
) {
	const { filename, text, catalog } = await parseFile(locale, directory);
	let written = 0;
	for (const [id, translation] of Object.entries(translations)) {
		const message = catalog[id];
		if (!message || message.obsolete) continue;
		message.translation = translation;
		written++;
	}
	await writeFile(filename, await po.serialize(catalog, { locale, sourceLocale, filename, existing: text }));
	return written;
}
