/**
 * Renders the theme gallery pictures: each theme with its fictional persona (`THEME_PERSONAS` in `persona.ts`: Lugas and
 * Paper Nadia, Prima Anindya, Kanvas Bayu, Mozaik and Brutal Citra, Sintaks Raka, Warta Laras, and so on), in every language
 * with samples (`PERSONA_LANGS`), photographed in the system Chrome at twice the pixels. The picture is the top of the
 * page on a 1440×900 desktop screen, in the theme's own mode (`defaultScheme`) and accent (`fallbackAccent`), with the
 * intro effect finished and a 3D scene at rest.
 *
 *   pnpm --filter @rezumi/tooling portfolio:previews [themes…] [--lang <folder>…] [--out <dir>]
 *
 * Writes, under `apps/web/public/portfolio-themes` unless `--out` says otherwise (English at the root, every other
 * language in a folder named like its address prefix, `id/`, `de/`): `webp/<theme>.webp` at 1200×750 and
 * `thumb/<theme>.webp` at 600×375 (gallery cards from `portfolioThemePicture`).
 */
import type { PersonaLang } from "./persona";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { PORTFOLIO_THEME_INFO, portfolioThemeSchema } from "@rezumi/schema/portfolio/themes";
import { Camera, closePage, loadPictures, playEffects, stillScene } from "./browser";
import { PERSONA_LANGS, THEME_PERSONAS } from "./persona";
import { writePersonaPage } from "./render";

const repo = resolve(import.meta.dirname, "../..");
const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		out: { type: "string", default: join(repo, "apps/web/public/portfolio-themes") },
		lang: { type: "string", multiple: true, default: [...PERSONA_LANGS] },
	},
});

const themes = positionals.length
	? positionals.map((id) => portfolioThemeSchema.parse(id))
	: portfolioThemeSchema.options;
const langs = values.lang.map((lang) => {
	if (!(PERSONA_LANGS as readonly string[]).includes(lang))
		throw new Error(`Unknown language "${lang}": use one of ${PERSONA_LANGS.join(", ")}.`);
	return lang as PersonaLang;
});
const viewport = { width: 1440, height: 900 };
const sizes = { preview: { width: 1200, height: 750 }, thumb: { width: 600, height: 375 } };

const work = await mkdtemp(join(tmpdir(), "rezumi-portfolio-previews-"));
const camera = await Camera.start();
try {
	for (const theme of themes) {
		for (const lang of langs) {
			const page = await writePersonaPage(work, `${theme}-${lang}.html`, {
				persona: THEME_PERSONAS[theme],
				theme,
				...(PORTFOLIO_THEME_INFO[theme].fallbackAccent ? { accent: PORTFOLIO_THEME_INFO[theme].fallbackAccent } : {}),
				lang,
				scheme: PORTFOLIO_THEME_INFO[theme].defaultScheme,
			});
			const tab = await camera.open({ ...stillScene(theme), viewport, deviceScaleFactor: 2 }, page.file);
			await loadPictures(tab);
			// The intro effect plays to its end, so the picture shows the name as visitors read it.
			await playEffects(tab);
			// Loading the pictures scrolled the page, and the navigation marks the section on screen from an observer that
			// reports after a frame is drawn: draw one and give it a moment, so the picture shows the page at its top.
			await tab.screenshot({ type: "jpeg", quality: 1 });
			await sleep(200);
			const shot = await tab.screenshot({ animations: "disabled" });
			await closePage(tab);

			const folder = lang === "en" ? "" : lang;
			const preview = join(values.out, "webp", folder, `${theme}.webp`);
			const thumb = join(values.out, "thumb", folder, `${theme}.webp`);
			await mkdir(join(values.out, "webp", folder), { recursive: true });
			await mkdir(join(values.out, "thumb", folder), { recursive: true });
			const image = await sharp(shot)
				.resize({ ...sizes.preview, fit: "fill" })
				.webp({ quality: 83, effort: 6, smartSubsample: true })
				.toFile(preview);
			const small = await sharp(shot)
				.resize({ ...sizes.thumb, fit: "fill" })
				.webp({ quality: 80, effort: 6, smartSubsample: true })
				.toFile(thumb);
			console.log(
				`${theme} ${lang}: ${THEME_PERSONAS[theme]}, preview ${Math.round(image.size / 1024)} KB, thumb ${Math.round(small.size / 1024)} KB`,
			);
		}
	}
} finally {
	await camera.close();
	await rm(work, { recursive: true, force: true });
}
