/**
 * Renders the gallery samples: each template with its fictional persona (`personas/`) and its preset look, in every
 * sample language (`templateSampleLocales`), as the sample PDF and the preview images the web app and the mobile picker
 * show.
 *
 *   pnpm --filter @rezumi/tooling templates:previews [templates…] [--lang en,id] [--out <dir>]
 *
 * Writes, under `apps/web/public/templates` unless `--out` says otherwise (each language but
 * English in a folder of its own, `pdf/id/<id>.pdf`):
 * `pdf/<id>.pdf`, `jpg/<id>.jpg` at 600×848 (builder and letter cards, the mobile picker, the README),
 * `thumb/<id>.webp` at 596×843 and `thumb/<id>-small.webp` at 300×424 (homepage and gallery), and the English page at
 * 1242×1756 for the docs (`docs/images/templates/<id>.webp`, or `<out>/docs` with `--out`). Needs `pdftoppm` (poppler)
 * to draw the first page. Renders are deterministic: an unchanged persona writes the same bytes.
 */
import type { TemplateSampleLocale } from "@rezumi/resume/template-sample";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { createResumePdfFile } from "@rezumi/pdf/server";
import { applyTemplatePreset } from "@rezumi/resume/template-preset";
import { templateSample, templateSampleLocales } from "@rezumi/resume/template-sample";
import { templateSchema } from "@rezumi/schema/templates";
import { localeSlug } from "@rezumi/utils/locale";
import { personas } from "./personas";
import { buildPersonaResume } from "./personas/persona";

const repo = resolve(import.meta.dirname, "../..");
const publicTemplates = join(repo, "apps/web/public/templates");
const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		out: { type: "string", default: publicTemplates },
		lang: { type: "string" },
	},
});

const templates = positionals.length > 0 ? positionals.map((id) => templateSchema.parse(id)) : templateSchema.options;
/** English has no address prefix, so it goes by "en" here. */
const langOf = (locale: TemplateSampleLocale) => localeSlug(locale) || "en";
const locales =
	values.lang?.split(",").map((lang) => {
		const locale = templateSampleLocales.find((sample) => langOf(sample) === lang);
		if (!locale) throw new Error(`No samples in "${lang}": use ${templateSampleLocales.map(langOf).join(", ")}.`);
		return locale;
	}) ?? templateSampleLocales;
const docs = values.out === publicTemplates ? join(repo, "docs/images/templates") : join(values.out, "docs");
const work = await mkdtemp(join(tmpdir(), "rezumi-previews-"));
// A4 at 300 dpi; every sample is A4.
const page = (width: number) => ({ width, height: Math.round((width * 3508) / 2481), fit: "fill" as const });
const webp = { quality: 75, effort: 6, smartSubsample: true };

/** A portrait as the PDF embeds it: the JPEGs are already 480 px wide, the larger WebP originals are brought down to it. */
async function portrait(name: string) {
	const file = await readFile(join(import.meta.dirname, "photos", name));
	const jpeg = name.endsWith(".webp")
		? await sharp(file).resize({ width: 480 }).jpeg({ mozjpeg: true, quality: 82 }).toBuffer()
		: file;
	return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}

try {
	for (const template of templates) {
		for (const locale of locales) {
			const persona = personas[locale][template];
			const photo = persona.photo ? await portrait(persona.photo) : "";
			const data = buildPersonaResume(persona, template, locale, photo);
			applyTemplatePreset(data, template);
			persona.finish?.(data);

			const sample = templateSample(template, locale);
			const target = (path: string) => join(values.out, path.replace("/templates/", ""));
			await Promise.all(Object.values(sample).map((path) => mkdir(dirname(target(path)), { recursive: true })));

			const file = await createResumePdfFile({ data, filename: `${template}.pdf` });
			const pdf = Buffer.from(await file.arrayBuffer());
			await writeFile(target(sample.pdf), pdf);

			const png = join(work, `${template}-${locale}`);
			execFileSync("pdftoppm", ["-png", "-r", "300", "-singlefile", "-f", "1", "-l", "1", target(sample.pdf), png]);
			const first = await readFile(`${png}.png`);
			await sharp(first).resize(page(600)).jpeg({ mozjpeg: true, quality: 75 }).toFile(target(sample.image));
			await sharp(first).resize(page(596)).webp(webp).toFile(target(sample.thumbnail));
			await sharp(first).resize(page(300)).webp(webp).toFile(target(sample.smallThumbnail));
			if (locale === "en-US") {
				await mkdir(docs, { recursive: true });
				await sharp(first)
					.resize(page(1242))
					.webp(webp)
					.toFile(join(docs, `${template}.webp`));
			}

			const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
			console.log(`${template} ${locale}: ${pages} page${pages === 1 ? "" : "s"}`);
		}
	}
} finally {
	await rm(work, { recursive: true, force: true });
}
