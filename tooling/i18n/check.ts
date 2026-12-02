import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { isPublicMessage, reviewListDirectory } from "./engine";
import { readMessages } from "./po";
import { tierOf, translatableLocales } from "./tiers";
import { structureProblems } from "./validate";

/**
 * pnpm --filter @rezumi/tooling i18n:check [--locale de-DE] [--details]
 *
 * Per language: empty messages (all, and on the public pages), translations with broken placeholders, tags or ICU
 * plurals, and machine translations waiting for review. Fails when a translation is broken, or with `--strict` when a
 * tier 1 language has an empty message.
 */

const { values } = parseArgs({
	options: {
		locale: { type: "string", default: "all" },
		details: { type: "boolean", default: false },
		strict: { type: "boolean", default: false },
	},
});

const all = await translatableLocales();
const locales = values.locale === "all" ? all : (values.locale ?? "").split(",");

async function reviewCount(locale: string) {
	try {
		return Object.keys(JSON.parse(await readFile(`${reviewListDirectory}/${locale}.json`, "utf8")) as object).length;
	} catch {
		return 0;
	}
}

let broken = 0;
let incompleteTierOne = 0;
const rows: string[][] = [["locale", "tier", "empty", "empty public", "broken", "AI, unreviewed"]];

for (const locale of locales) {
	const messages = await readMessages(locale);
	const empty = messages.filter((message) => !message.translation.trim());
	const problems = messages
		.filter((message) => message.translation.trim())
		.map((message) => ({ message, problems: structureProblems(message.source, message.translation, locale) }))
		.filter((entry) => entry.problems.length);
	broken += problems.length;
	if (tierOf(locale) === 1 && empty.length) incompleteTierOne++;
	rows.push([
		locale,
		String(tierOf(locale)),
		String(empty.length),
		String(empty.filter(isPublicMessage).length),
		String(problems.length),
		String(await reviewCount(locale)),
	]);
	if (values.details)
		for (const { message, problems: found } of problems)
			console.log(`${locale} ${message.id}: ${message.source} → ${message.translation}\n  ${found.join("; ")}`);
}

const widths = rows[0]?.map((_, column) => Math.max(...rows.map((row) => row[column]?.length ?? 0))) ?? [];
for (const row of rows) console.log(row.map((cell, column) => cell.padEnd(widths[column] ?? 0)).join("  "));

if (broken) console.log(`\n${broken} broken translation(s); run with --details to list them.`);
if (broken || (values.strict && incompleteTierOne)) process.exitCode = 1;
