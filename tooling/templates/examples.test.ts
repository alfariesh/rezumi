import type { ReadingSummary, TemplateExamples } from "@rezumi/resume/template-sample";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import { templateSampleLocales } from "@rezumi/resume/template-sample";
import { templateLayouts, templateLineup } from "@rezumi/schema/templates";
import { exampleText } from "./example-text";
import { personas } from "./personas";

const directory = join(resolve(import.meta.dirname, "../.."), "apps/web/src/features/templates/examples");
const read = async <T>(file: string) => JSON.parse(await readFile(join(directory, file), "utf8")) as T;

// Fails when a persona or the lineup changed without `pnpm --filter @rezumi/tooling templates:examples`.
describe("the template pages' examples", () => {
	it.each(templateLineup)("%s says what its samples say, in every sample language", async (id) => {
		const examples = await read<TemplateExamples>(`${id}.json`);
		expect(Object.keys(examples)).toEqual([...templateSampleLocales]);
		for (const locale of templateSampleLocales) {
			const { words, reading, summary, ...text } = examples[locale];
			const persona = exampleText(personas[locale][id], locale);
			// Cendekia draws no summary.
			expect({ ...text, summary }, locale).toEqual({ ...persona, summary: id === "cendekia" ? "" : persona.summary });
			expect(text.experience.length + text.education.length, locale).toBeGreaterThan(0);
			expect(words, locale).toBeGreaterThan(100);
			expect(reading.sentences, locale).toBeGreaterThan(0);
			expect(reading.whole, locale).toBeLessThanOrEqual(reading.sentences);
			// One column: straight across the page is the reading order.
			if (templateLayouts[id].columns === 1) expect(reading.whole, locale).toBe(reading.sentences);
			// The page leaves the contact line out. A made-up name may stay in a company's name ("Jonah Reyes Photo").
			for (const contact of [personas[locale][id].email, personas[locale][id].phone])
				expect(JSON.stringify(text), locale).not.toContain(contact);
		}
	});

	it("add up to the summary the gallery and the ATS checker show", async () => {
		const summary = await read<ReadingSummary>("readings.json");
		const counts = { oneColumn: { sentences: 0, whole: 0 }, twoColumn: { sentences: 0, whole: 0 } };
		for (const id of templateLineup) {
			const examples = await read<TemplateExamples>(`${id}.json`);
			const count = templateLayouts[id].columns === 1 ? counts.oneColumn : counts.twoColumn;
			for (const { reading } of Object.values(examples)) {
				count.sentences += reading.sentences;
				count.whole += reading.whole;
			}
		}
		expect(summary).toEqual(counts);
	});
});
