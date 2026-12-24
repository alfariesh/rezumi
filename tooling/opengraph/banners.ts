/**
 * Draws the picture a shared link to a marketing page shows (`og:image`), in every primary language, with the words the
 * page itself uses in that language's catalog: its search title, and a short line under it.
 *
 *   pnpm --filter @rezumi/tooling opengraph:banners [--out <dir>]
 *
 * Writes `banner.jpg` (homepage), `resume-templates.jpg`, `ats-checker.jpg` and `portfolio.jpg` at 1200×630 under
 * `apps/web/public/opengraph`, each language but English in a folder named after its address (`/de` → `de/`). The server
 * picks them by language (apps/server/src/static/web.ts). Rerun it after changing one of these texts. Needs Chrome.
 */
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { portfolioThemePicture } from "@rezumi/portfolio/theme-sample";
import { templateSample } from "@rezumi/resume/template-sample";
import { localeSlug, primaryLocales } from "@rezumi/utils/locale";
import { readMessages } from "../i18n/po";
import { Camera, closePage, loadPictures } from "../portfolio/browser";

const repo = resolve(import.meta.dirname, "../..");
const webPublic = join(repo, "apps/web/public");
const { values } = parseArgs({ options: { out: { type: "string", default: join(webPublic, "opengraph") } } });

const size = { width: 1200, height: 630 };
const free = "Free plan, no card needed. PDF downloads without a watermark.";
const pages = [
	{
		file: "banner.jpg",
		title: "Resume builder with ATS check and AI tailoring",
		line: free,
		path: "",
		papers: ["cobalt", "kirana"],
	},
	{
		file: "resume-templates.jpg",
		title: "Resume templates with PDF examples",
		line: free,
		path: "/resume-templates",
		papers: ["senja", "atlas"],
	},
	{
		file: "ats-checker.jpg",
		title: "Free ATS resume checker",
		line: "Check whether software can read your resume PDF. Runs entirely in your browser, so your file is never uploaded.",
		path: "/ats-checker",
		papers: ["linen", "graphite"],
	},
	{
		file: "portfolio.jpg",
		title: "Free portfolio website builder",
		line: "Free plan, no card and no code.",
		path: "/portfolio",
		themes: ["lugas", "aurora"],
	},
] as const;

const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const fonts = pathToFileURL(join(repo, "packages/ui/node_modules/@fontsource-variable/google-sans/wght.css")).href;
const logo = await readFile(join(webPublic, "logo/light.svg"), "utf8");

type Banner = { lang: string; title: string; line: string; address: string; pictures: string[]; wide: boolean };

const html = ({ lang, title, line, address, pictures, wide }: Banner) => `<!doctype html>
<html lang="${lang}"><meta charset="utf-8"><link rel="stylesheet" href="${fonts}">
<style>
	* { margin: 0; box-sizing: border-box; }
	body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #fff; color: #18181b;
		font-family: "Google Sans Variable", sans-serif; }
	.text { position: absolute; inset: 64px auto 64px 72px; width: 600px; display: flex; flex-direction: column; }
	.brand { display: flex; align-items: center; gap: 14px; font-size: 36px; font-weight: 600; letter-spacing: -.02em; }
	.brand svg { width: 52px; height: 52px; }
	h1 { margin-top: auto; font-size: 62px; line-height: 1.1; font-weight: 700; letter-spacing: -.025em; text-wrap: balance; }
	p { margin-top: 24px; font-size: 27px; line-height: 1.35; color: #52525b; text-wrap: pretty; }
	.address { margin-top: auto; font-size: 24px; font-weight: 500; color: #0369c9; }
	.panel { position: absolute; inset: 0 0 0 740px; background: #0485f7; border-start-start-radius: 64px; overflow: hidden; }
	.panel img { position: absolute; width: 350px; box-shadow: 0 24px 60px rgb(0 20 60 / .35); }
	.panel img:first-child { top: 56px; left: 210px; }
	.panel img:last-child { top: 130px; left: 48px; }
	/* A portfolio theme is a landscape page, shown from its left edge. */
	.wide img { width: 560px; border-radius: 12px; }
	.wide img:first-child { top: 72px; left: 112px; }
	.wide img:last-child { top: 286px; left: 48px; }
</style>
<div class="text">
	<div class="brand">${logo}<span>Rezumi</span></div>
	<h1>${escapeHtml(title)}</h1>
	<p>${escapeHtml(line)}</p>
	<div class="address">${address}</div>
</div>
<div class="panel${wide ? " wide" : ""}">${pictures.map((picture) => `<img src="${picture}">`).join("")}</div>
</html>`;

const work = await mkdtemp(join(tmpdir(), "rezumi-opengraph-"));
const camera = await Camera.start();
try {
	for (const locale of primaryLocales) {
		const messages = await readMessages(locale);
		const text = (source: string) => {
			const message = messages.find((item) => item.source === source);
			if (!message?.translation) throw new Error(`${locale} has no "${source}": update the text in this script.`);
			return message.translation;
		};
		const slug = localeSlug(locale);
		await mkdir(join(values.out, slug), { recursive: true });

		for (const page of pages) {
			const file = join(work, "banner.html");
			await writeFile(
				file,
				html({
					lang: locale,
					title: text(page.title),
					line: text(page.line),
					address: `rezumi.app${slug && `/${slug}`}${page.path}`,
					pictures: ("themes" in page
						? page.themes.map((theme) => portfolioThemePicture(theme, locale).full.replace(/\?.*$/, ""))
						: page.papers.map((paper) => templateSample(paper, locale).image)
					).map((picture) => pathToFileURL(join(webPublic, picture)).href),
					wide: "themes" in page,
				}),
			);
			const tab = await camera.open({ viewport: size, deviceScaleFactor: 2 }, file);
			await loadPictures(tab);
			const spill = await tab.evaluate(() => {
				const box = document.querySelector(".text");
				return box ? Math.max(box.scrollHeight - box.clientHeight, box.scrollWidth - box.clientWidth) : 0;
			});
			if (spill > 0) throw new Error(`${locale} ${page.file}: the text is ${spill}px too long for the picture.`);
			const shot = await tab.screenshot();
			await closePage(tab);
			const image = await sharp(shot)
				.resize({ ...size, fit: "fill" })
				.jpeg({ quality: 84, mozjpeg: true })
				.toFile(join(values.out, slug, page.file));
			console.log(`${join(slug, page.file)}: ${Math.round(image.size / 1024)} KB`);
		}
	}
} finally {
	await camera.close();
	await rm(work, { recursive: true, force: true });
}
