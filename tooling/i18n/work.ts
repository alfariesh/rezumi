import { parseArgs } from "node:util";
import { applyWork, exportWork } from "./handoff";
import { translatableLocales } from "./tiers";

/**
 * pnpm --filter @rezumi/tooling i18n:export --locale de-DE [--size 100] [--redo | --legacy] [--public]
 * pnpm --filter @rezumi/tooling i18n:apply --locale de-DE
 *
 * The agent-session path of Phase 02: export a language's empty messages to `i18n/work/<locale>/` (git-ignored), fill
 * them in the session, apply them back with every check. `--legacy` also lists the translations older than Phase 02
 * with their present text, to check; `--public` keeps to the public pages. See handoff.ts.
 */

const [command] = process.argv.slice(2);
const { values } = parseArgs({
	args: process.argv.slice(3),
	options: {
		locale: { type: "string" },
		size: { type: "string", default: "100" },
		redo: { type: "boolean", default: false },
		legacy: { type: "boolean", default: false },
		public: { type: "boolean", default: false },
	},
});

const all = await translatableLocales();
const locales = (values.locale ?? "").split(",").filter(Boolean);
if (!locales.length || locales.some((locale) => !all.includes(locale)))
	throw new Error(`Pass --locale with one of: ${all.join(", ")}`);

for (const locale of locales) {
	if (command === "export") {
		const result = await exportWork(locale, {
			size: Number(values.size),
			redo: values.redo,
			legacy: values.legacy,
			publicOnly: values.public,
		});
		console.log(`${locale}: ${result.pending} messages in ${result.files} files → ${result.folder}`);
	} else if (command === "apply") {
		const result = await applyWork(locale);
		console.log(
			`${locale}: applied ${result.applied} · rejected ${result.rejected.length} · still empty ${result.empty} · ${result.files} files left`,
		);
		for (const item of result.rejected.slice(0, 20))
			console.log(`  ✗ ${item.id} ${item.en} → ${item.translation}\n    ${item.problems.join("; ")}`);
		if (result.rejected.length > 20)
			console.log(`  … ${result.rejected.length - 20} more, each marked with "problems" in its file`);
		if (result.applied) console.log("Then: pnpm lingui:extract and pnpm --filter @rezumi/tooling i18n:check");
	} else throw new Error("Usage: work.ts export|apply --locale <locale>");
}
