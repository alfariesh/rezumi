import type { PortfolioDataInput } from "@rezumi/schema/portfolio/data";
import { describe, expect, it } from "vite-plus/test";
import { PORTFOLIO_THEME_INFO, PORTFOLIO_THEMES } from "@rezumi/schema/portfolio/themes";
import { sceneScript } from ".";
import { freeNames, fullPortfolioData, fullTestResume, renderTestPage } from "../fixtures.test-helpers";
import { PORTFOLIO_PAGE_SCRIPT } from "../script";
import { BALOK_CSS } from "../themes/balok/css";
import { KONTUR_CSS } from "../themes/kontur/css";
import { KRISTAL_CSS } from "../themes/kristal/css";
import { SABLON_CSS } from "../themes/sablon/css";
import { TENUN_CSS } from "../themes/tenun/css";
import { playThemeScene, scenePictures, THEME_SCENES } from "./editor";
import { glsl } from "./glsl";

const SCENE_THEMES = ["balok", "kristal", "kontur", "tenun", "sablon"] as const;
const CSS = { balok: BALOK_CSS, kristal: KRISTAL_CSS, kontur: KONTUR_CSS, tenun: TENUN_CSS, sablon: SABLON_CSS };
/** The theme's own drawing, shown wherever the scene isn't. */
const MARKS = {
	balok: ".bl-stage__mark",
	kristal: ".kr-shard",
	kontur: ".kt-island",
	tenun: ".tn-cloth",
	sablon: ".sb-disc",
};
const PREFIX = { balok: "bl", kristal: "kr", kontur: "kt", tenun: "tn", sablon: "sb" };

/** The language's own objects; everything of the browser comes from the document a scene is given. */
const GLOBALS = new Set(
	"document undefined Array Boolean Intl Map Math Number Object Promise Set String Float32Array Uint8Array Uint16Array".split(
		" ",
	),
);

const pageOf = (data: PortfolioDataInput, options: Parameters<typeof renderTestPage>[1] = {}) =>
	renderTestPage(data, { resume: fullTestResume(), ...options });

describe("3D scenes", () => {
	it("belong to their own themes, and only those themes' home pages carry a scene's script", () => {
		expect(Object.keys(THEME_SCENES).toSorted()).toEqual([...SCENE_THEMES].toSorted());
		const still = { hero: { ...fullPortfolioData.hero, effect: { id: "none" } } } as const;
		for (const theme of PORTFOLIO_THEMES) {
			const { html, page } = pageOf({ ...fullPortfolioData, ...still, theme });
			const scene = THEME_SCENES[theme];
			expect(page.script, theme).toBe(PORTFOLIO_PAGE_SCRIPT + (scene ? sceneScript(scene) : ""));
			expect(html.includes("data-pf-scene="), theme).toBe(Boolean(scene));
			const work = pageOf({ ...fullPortfolioData, ...still, theme }, { page: { kind: "work", workId: "w1" } });
			expect(work.page.script, theme).toBe(PORTFOLIO_PAGE_SCRIPT);
			expect(work.html, theme).not.toContain("data-pf-scene");
		}
	});

	it("are self-contained: every name a script reads is its own or the language's", () => {
		for (const theme of SCENE_THEMES) {
			const script = sceneScript(THEME_SCENES[theme] ?? expect.fail(theme));
			// In a try, so a scene that fails can't stop the script after it.
			expect(script).toMatch(/^try\{.*\}catch\{\}$/s);
			expect(script).not.toMatch(/\bimport\b|\brequire\(|<\/?script|<!--/i);
			expect(
				freeNames(script).filter((name) => !GLOBALS.has(name)),
				theme,
			).toEqual([]);
		}
	});

	it("leave a page alone that has no box for them, or a browser that can't draw them", () => {
		for (const theme of SCENE_THEMES) {
			const script = sceneScript(THEME_SCENES[theme] ?? expect.fail(theme));
			const host = { dataset: {} as Record<string, string>, append: () => expect.fail("nothing is drawn") };
			for (const found of [null, host]) {
				const document = {
					defaultView: { matchMedia: () => ({ matches: false }) },
					querySelector: () => found,
					createElement: () => ({ setAttribute: () => undefined, getContext: () => null }),
				};
				// oxlint-disable-next-line no-new-func -- runs the inlined source against a document of nothing.
				expect(() => new Function("document", script)(document)).not.toThrow();
			}
			// The box never says a scene is on, so the theme's own drawing stays.
			expect(host.dataset).toEqual({});
		}
	});

	it("play from the app's own script only in a page of a theme that has one", () => {
		const page = (theme: string | null) => ({ querySelector: () => (theme ? { dataset: { theme } } : null) });
		for (const theme of [null, "lugas", "constructor"])
			for (const play of [playThemeScene, scenePictures().draw])
				expect(() => play(page(theme) as unknown as Document)()).not.toThrow();
	});

	it("stay small: a page with one is under 40 KB of script before compression", () => {
		for (const theme of SCENE_THEMES)
			expect(sceneScript(THEME_SCENES[theme] ?? expect.fail(theme)).replace(/\s+/g, " ").length, theme).toBeLessThan(
				40 * 1024,
			);
	});

	it("write shaders without comments, spare space or a tag a page's script could stumble over", () => {
		expect(glsl`
			// a note
			void main() { if (a < b) c = - 1.; }
		`).toBe("void main(){if(a<b)c=-1.;}");
		for (const theme of SCENE_THEMES)
			for (const [name, source] of Object.entries(THEME_SCENES[theme]?.shaders ?? {})) {
				expect(source, `${theme} ${name}`).not.toMatch(/\/\/|\/\*|\n|^\s*#/);
				expect(source, `${theme} ${name}`).toContain("void main()");
			}
	});
});

describe("the themes with a scene", () => {
	for (const theme of SCENE_THEMES) {
		const css = CSS[theme];
		const scope = `.pf[data-theme="${theme}"]`;

		it(`${theme}: shows its own drawing without the scene, in print and with scripts off`, () => {
			const { html } = pageOf({ ...fullPortfolioData, theme });
			expect(html).toContain(`class="${MARKS[theme].slice(1)}`);
			// The scene and the drawing are decoration: the name and the words are the page's own.
			expect(html).toMatch(/<div class="pf-scene [a-z]{2}-scene" data-pf-scene="[^"]+" aria-hidden="true"><\/div>/);
			expect(html).toMatch(/aria-hidden="true" data-pf-scene-slot="/);
			expect(css).toContain(`@media screen{${scope}:has(.pf-scene[data-on]) ${MARKS[theme]}{visibility:hidden}}`);
			expect(css).toContain(`@media print{${scope} .pf-scene{display:none}}`);
			expect(css).toContain(`${scope} .pf-scene{position:absolute;inset:0;pointer-events:none}`);
		});

		it(`${theme}: keeps to the theme contract`, () => {
			for (const line of css.trim().split("\n").filter(Boolean))
				expect(line, line.slice(0, 80)).toMatch(
					new RegExp(
						`^(?:\\[dir="rtl"\\] )?\\.pf\\[data-theme="${theme}"\\]|^@media|^@supports|^@property --${PREFIX[theme]}-|^@keyframes (?:${PREFIX[theme]}-|pf-scene)`,
					),
				);
			// No hex colours: the accent and the neutrals arrive as tokens.
			expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
			expect(css).toContain(`--pf-radius:${PORTFOLIO_THEME_INFO[theme].radius}px;`);
			for (const [, value] of css.matchAll(/border-radius:([^;}]+)/g))
				expect(value, value).toMatch(
					/^(?:var\(--pf-radius(?:-xs|-sm|-lg|-ctl)?\)|calc\(var\(--pf-radius(?:-lg)?\) \* [\d.]+\)|min\(var\(--pf-radius(?:-xs|-sm)?\),\d+px\)|50%|inherit|0|[12]px)$/,
				);
			// A filter or a transform on the header would trap the phone's menu inside it.
			expect(css).not.toMatch(
				/\.(?:bl|kr|kt|tn|sb)-top\{[^}]*(?:backdrop-filter|filter|transform|will-change|contain)/,
			);
			// Sideways rules are logical, so the page mirrors by itself.
			expect(css).not.toMatch(/(?:margin|padding)-(?:left|right)|text-align:(?:left|right)/);
			// Every way of laying out the intro and the works has its own rules.
			const { hero, work } = PORTFOLIO_THEME_INFO[theme].variants;
			for (const value of [...hero, ...work]) expect(css, value).toContain(`[data-variant="${value}"]`);
		});
	}
});
