import { mkdir, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { openAiCompatibleClient, resolveConfig } from "./client";
import { translateLocale } from "./engine";
import { tierOf, translatableLocales } from "./tiers";

/**
 * pnpm --filter @rezumi/tooling i18n:translate --locale de-DE [--dry-run] [--limit 40] [--model <id>]
 * pnpm --filter @rezumi/tooling i18n:translate --locale all --tier 1
 *
 * Fills empty translations (`--missing` is the default and only mode; `--redo` translates every message again).
 * Reads the API settings from .env.local (see `resolveConfig`). Writes the catalogs, the review list in
 * `i18n/ai-translated/`, and a report with failures and samples in `i18n/reports/` (git-ignored).
 */

const { values } = parseArgs({
	options: {
		locale: { type: "string", default: "all" },
		tier: { type: "string" },
		model: { type: "string" },
		"dry-run": { type: "boolean", default: false },
		missing: { type: "boolean", default: true },
		redo: { type: "boolean", default: false },
		limit: { type: "string" },
		batch: { type: "string", default: "60" },
		concurrency: { type: "string", default: "4" },
	},
});

const all = await translatableLocales();
let locales = values.locale === "all" ? all : (values.locale ?? "").split(",");
const unknown = locales.filter((locale) => !all.includes(locale));
if (unknown.length) throw new Error(`Unknown locale: ${unknown.join(", ")}. Known: ${all.join(", ")}`);
if (values.tier) locales = locales.filter((locale) => String(tierOf(locale)) === values.tier);

const dryRun = values["dry-run"];
let totalCost = 0;
let costKnown = true;

for (const locale of locales) {
	const tier = tierOf(locale);
	const config = resolveConfig(process.env, tier, values.model);
	if ("error" in config && !dryRun) throw new Error(config.error);
	const model = "error" in config ? (values.model ?? "(model not set)") : config.model;
	const client =
		"error" in config
			? () => Promise.resolve({ content: "{}", inputTokens: 0, outputTokens: 0 })
			: openAiCompatibleClient(config);
	const prices: { inputUsdPerMTok?: number; outputUsdPerMTok?: number } = "error" in config ? {} : config;
	const cost = (input: number, output: number) =>
		prices.inputUsdPerMTok !== undefined && prices.outputUsdPerMTok !== undefined
			? (input * prices.inputUsdPerMTok + output * prices.outputUsdPerMTok) / 1_000_000
			: undefined;

	console.log(`${locale} (tier ${tier}, ${model}${"error" in config ? "" : `, key from ${config.source}`})`);
	const result = await translateLocale({
		locale,
		model,
		client,
		dryRun,
		redo: values.redo,
		batchSize: Number(values.batch),
		concurrency: Number(values.concurrency),
		...(values.limit ? { limit: Number(values.limit) } : {}),
		log: (line) => console.log(line),
	});

	if (result.estimate) {
		const estimate = cost(result.estimate.inputTokens, result.estimate.outputTokens);
		if (estimate === undefined) costKnown = false;
		else totalCost += estimate;
		console.log(
			`  ${result.pending} to translate · ~${result.estimate.requests} requests · ~${result.estimate.inputTokens.toLocaleString("en")} input + ~${result.estimate.outputTokens.toLocaleString("en")} output tokens${estimate === undefined ? "" : ` · ~US$${estimate.toFixed(2)}`}`,
		);
		continue;
	}

	const spent = cost(result.inputTokens, result.outputTokens);
	if (spent === undefined) costKnown = false;
	else totalCost += spent;
	console.log(
		`  written ${result.written}/${result.pending} · failed ${result.failed.length} · ${result.requests} requests · ${result.inputTokens.toLocaleString("en")} input + ${result.outputTokens.toLocaleString("en")} output tokens${spent === undefined ? "" : ` · US$${spent.toFixed(2)}`}`,
	);
	await mkdir(new URL("./reports/", import.meta.url), { recursive: true });
	await writeFile(
		new URL(`./reports/${locale}.json`, import.meta.url),
		`${JSON.stringify({ model, ...result }, null, "\t")}\n`,
	);
	for (const failure of result.failed.slice(0, 10))
		console.log(`  ✗ ${failure.source} → ${failure.translation} (${failure.problems.join("; ")})`);
}

if (locales.length > 1 || dryRun)
	console.log(
		costKnown
			? `Total: ~US$${totalCost.toFixed(2)}`
			: "Set I18N_TRANSLATE_INPUT_USD_PER_MTOK and _OUTPUT_ to see the cost.",
	);
if (!dryRun) console.log("Next: pnpm lingui:extract, then pnpm --filter @rezumi/tooling i18n:check");
