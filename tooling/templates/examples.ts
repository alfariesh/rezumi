/**
 * Writes what each template's page says about its sample (`apps/web/src/features/templates/examples`): the sample
 * resume as words, from the personas, and how its sentences survive in the PDF. `readings.json` sums that up over every
 * sample, for the gallery and the ATS checker's page.
 *
 *   pnpm --filter @rezumi/tooling templates:examples
 *
 * Software takes a PDF's text in one of two orders: the one the file stores, or line by line straight across the page,
 * as our ATS checker does. Each sentence is looked for in both. The page tells visitors these are real results, so
 * never edit the files by hand. Reads the PDFs `templates:previews` wrote; run it after that.
 */
import type { ReadingSummary, TemplateExample, TemplateSampleLocale } from "@rezumi/resume/template-sample";
import type { Template } from "@rezumi/schema/templates";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { getDocument, VerbosityLevel } from "pdfjs-dist/legacy/build/pdf.mjs";
import { buildExtractedDocument, harvestPdfDocument } from "@rezumi/resume/ats-pdf";
import { templateSample, templateSampleLocales } from "@rezumi/resume/template-sample";
import { templateLayouts, templateLineup } from "@rezumi/schema/templates";
import { exampleText } from "./example-text";
import { personas } from "./personas";

const repo = resolve(import.meta.dirname, "../..");
const target = join(repo, "apps/web/src/features/templates/examples");

/** Text down to its letters: spaces, hyphens and letter case differ between a persona and a PDF, the words don't. */
const letters = (text: string) =>
	text
		.normalize("NFKC")
		.replace(/[\s\u00ad\u200b-\u200f\u2060-]+/g, "")
		.toLowerCase();

/** A paragraph's sentences. A break that leaves fewer than three words is an abbreviation ("4 Mio. Nutzern"). */
const sentencesOf = (paragraph: string) =>
	paragraph.split(/(?<=[.!?])\s+(?=\p{Lu})/u).reduce<string[]>((sentences, part) => {
		const previous = sentences.at(-1);
		if (previous === undefined || part.split(/\s+/).length >= 3) return [...sentences, part];
		return [...sentences.slice(0, -1), `${previous} ${part}`];
	}, []);

async function readExample(id: Template, locale: TemplateSampleLocale): Promise<TemplateExample> {
	const path = templateSample(id, locale).pdf;
	const data = new Uint8Array(await readFile(join(repo, "apps/web/public", path)));
	const sizeBytes = data.length;
	const task = getDocument({
		data,
		fontExtraProperties: true,
		useSystemFonts: false,
		verbosity: VerbosityLevel.ERRORS,
	});
	try {
		const raw = await harvestPdfDocument(await task.promise, {
			file: { name: `${id}.pdf`, sizeBytes, magicBytesOk: true },
			// Only the text matters here, not how the page is drawn.
			operatorBudgetMs: 0,
		});
		// The page says "one-page sample".
		if (raw.pageCount !== 1) throw new Error(`${path} has ${raw.pageCount} pages, not one.`);
		const document = buildExtractedDocument(raw);
		const stored = letters(raw.pages.flatMap((page) => page.items.map((item) => item.str)).join(""));
		const across = letters(document.fullText);

		const text = exampleText(personas[locale][id], locale);
		// Cendekia, the academic layout, draws no summary, so its page doesn't show one either.
		const summary = stored.includes(letters(text.summary)) ? text.summary : "";
		const sentences = [summary, ...text.experience.flatMap((job) => job.bullets)].filter(Boolean).flatMap(sentencesOf);
		// The page says every sentence comes out whole in the file's own order.
		const broken = sentences.find((sentence) => !stored.includes(letters(sentence)));
		if (broken) throw new Error(`${path} doesn't store this in one piece: ${broken}`);
		const whole = sentences.filter((sentence) => across.includes(letters(sentence))).length;
		return { ...text, summary, words: document.wordCount, reading: { sentences: sentences.length, whole } };
	} finally {
		await task.destroy();
	}
}

const summary: ReadingSummary = {
	oneColumn: { sentences: 0, whole: 0 },
	twoColumn: { sentences: 0, whole: 0 },
};

await mkdir(target, { recursive: true });
const write = (file: string, content: unknown) =>
	writeFile(join(target, file), `${JSON.stringify(content, null, "\t")}\n`);

for (const id of templateLineup) {
	const examples: Partial<Record<TemplateSampleLocale, TemplateExample>> = {};
	for (const locale of templateSampleLocales) {
		const example = await readExample(id, locale);
		examples[locale] = example;
		const count = templateLayouts[id].columns === 1 ? summary.oneColumn : summary.twoColumn;
		count.sentences += example.reading.sentences;
		count.whole += example.reading.whole;
	}
	await write(`${id}.json`, examples);
}
await write("readings.json", summary);
console.log(summary);
