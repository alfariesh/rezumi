/**
 * Photographs one portfolio page in the system Chrome, for looking at a theme or a design choice while working on it
 * (the whole matrix is `matrix.ts`):
 *
 *   pnpm --filter @rezumi/tooling portfolio:shoot --theme <theme> --out <dir> [--persona <id>] [--lang en|id|…]
 *     [--variant full|minimal|long|rtl] [--scheme light|dark] [--accent <#rrggbb>] [--effect <id>] [--fonts <pair>]
 *     [--set work=grid-2] [--design radius=16] [--design navigation=dock] [--design menu=drawer] [--design tone=warm]
 *     [--background soft-gradient|pattern|image] [--width 1440,390] [--work] [--menu] [--scroll <px>] [--name <label>]
 *
 * Writes `<dir>/<label>-<width>.jpg`, the whole page, and `<label>-<width>-<n>.jpg`, the same page cut into screens
 * of about 1,600 px, which are easier to read closely. `--work` photographs the first work's own page instead of the
 * home page. `--menu` opens the phone menu first and `--scroll` scrolls down first; both then photograph the screen
 * as a visitor sees it (not the whole page), which is how a sticky header, a dock, a drawer or a sheet is checked.
 * Sideways scrolling is reported.
 */
import type { PortfolioHeroEffect, PortfolioScheme, PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { PORTFOLIO_FONT_PAIR_IDS, PORTFOLIO_THEME_INFO, PORTFOLIO_THEMES } from "@rezumi/schema/portfolio/themes";
import { Camera, closePage, fullPageShot, horizontalOverflow, loadPictures, playEffects, stillScene } from "./browser";
import { isPersonaId, PERSONA_LANGS, PERSONA_VARIANTS, THEME_PERSONAS } from "./persona";
import { writePersonaPage } from "./render";

const { values } = parseArgs({
	options: {
		out: { type: "string", default: "." },
		theme: { type: "string", default: "lugas" },
		persona: { type: "string" },
		lang: { type: "string", default: "en" },
		variant: { type: "string", default: "full" },
		scheme: { type: "string" },
		accent: { type: "string" },
		effect: { type: "string" },
		fonts: { type: "string" },
		set: { type: "string", multiple: true, default: [] },
		design: { type: "string", multiple: true, default: [] },
		background: { type: "string" },
		width: { type: "string", default: "1440,390" },
		work: { type: "boolean", default: false },
		menu: { type: "boolean", default: false },
		scroll: { type: "string" },
		name: { type: "string" },
	},
});

function oneOf<T extends string>(name: string, value: string, options: readonly T[]): T {
	if ((options as readonly string[]).includes(value)) return value as T;
	throw new Error(`Unknown ${name} "${value}": use ${options.join(", ")}.`);
}

const pairs = (list: string[]) => list.map((assignment) => assignment.split("=", 2) as [string, string]);
const theme = oneOf<PortfolioTheme>("theme", values.theme, PORTFOLIO_THEMES);
const persona = values.persona ?? THEME_PERSONAS[theme];
if (!isPersonaId(persona)) throw new Error(`Unknown persona "${persona}".`);
const scheme = (values.scheme ?? PORTFOLIO_THEME_INFO[theme].defaultScheme) as PortfolioScheme;
const accent = values.accent ?? PORTFOLIO_THEME_INFO[theme].fallbackAccent;
const out = resolve(values.out);
const label = values.name ?? `${theme}-${scheme}`;
const screenOnly = values.menu || values.scroll !== undefined;

await mkdir(out, { recursive: true });
const options = {
	persona,
	theme,
	scheme,
	lang: oneOf("language", values.lang, PERSONA_LANGS),
	variant: oneOf("variant", values.variant, PERSONA_VARIANTS),
	...(accent ? { accent } : {}),
	...(values.effect ? { effect: values.effect as PortfolioHeroEffect } : {}),
	...(values.fonts ? { fonts: oneOf("font pair", values.fonts, PORTFOLIO_FONT_PAIR_IDS) } : {}),
	...(values.background ? { background: values.background as "soft-gradient" | "pattern" | "image" } : {}),
	variants: Object.fromEntries(pairs(values.set)),
	// Whole numbers are stored as numbers (the radius); everything else as given.
	design: Object.fromEntries(
		pairs(values.design).map(([key, value]) => [key, /^\d+$/.test(value) ? Number(value) : value]),
	),
};
const home = await writePersonaPage(join(out, "html"), `${label}.html`, options);
let file = home.file;
if (values.work) {
	if (!home.firstWork) throw new Error("This page lists no work.");
	file = (await writePersonaPage(join(out, "html"), `${label}.html`, { ...options, work: home.firstWork })).file;
}

const SCREEN = 1600;
const camera = await Camera.start();
try {
	for (const width of values.width.split(",").map(Number)) {
		const phone = width < 700;
		const height = phone ? 844 : 900;
		const tab = await camera.open(
			{
				...stillScene(theme),
				viewport: { width, height },
				deviceScaleFactor: 1,
				...(phone ? { hasTouch: true, isMobile: true } : {}),
			},
			file,
		);
		await loadPictures(tab);
		// The intro effect plays to its end.
		await playEffects(tab);
		const overflow = await horizontalOverflow(tab);
		if (overflow.px > 0) console.warn(`  ! scrolls sideways by ${overflow.px}px: ${overflow.culprits.join(", ")}`);
		const base = join(out, `${label}-${width}`);
		if (screenOnly) {
			if (values.scroll !== undefined)
				await tab.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), Number(values.scroll));
			if (values.menu) await tab.locator(".pf-menu > summary").click();
			await tab.clock.runFor(1000);
			// The navigation marks the section on screen from an observer, which reports after a frame is drawn: draw one,
			// give it a moment, then photograph.
			await tab.screenshot({ type: "jpeg", quality: 1 });
			await sleep(200);
			await tab.screenshot({ path: `${base}-screen.jpg`, type: "jpeg", quality: 88, animations: "disabled" });
			console.log(`${base}-screen.jpg`);
		} else {
			const shot = await fullPageShot(tab, 1);
			const image = sharp(shot, { limitInputPixels: false });
			const { height: total = 0 } = await image.metadata();
			await writeFile(`${base}.jpg`, await image.clone().jpeg({ quality: 82 }).toBuffer());
			const screens = Math.ceil(total / SCREEN);
			for (let index = 0; index < screens; index++) {
				const top = index * SCREEN;
				await image
					.clone()
					.extract({ left: 0, top, width, height: Math.min(SCREEN, total - top) })
					.jpeg({ quality: 86 })
					.toFile(`${base}-${index + 1}.jpg`);
			}
			console.log(`${base}.jpg (${width}×${total}, ${screens} screens)`);
		}
		await closePage(tab);
	}
} finally {
	await camera.close();
}
