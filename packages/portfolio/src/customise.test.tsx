import type { PortfolioDataInput } from "@rezumi/schema/portfolio/data";
import { describe, expect, it } from "vite-plus/test";
import { parseWritablePortfolioData } from "@rezumi/schema/portfolio/data";
import {
	PORTFOLIO_MENUS,
	PORTFOLIO_NAVIGATIONS,
	PORTFOLIO_THEME_INFO,
	PORTFOLIO_THEMES,
	PORTFOLIO_TONES,
} from "@rezumi/schema/portfolio/themes";
import { contrastRatio } from "@rezumi/utils/contrast";
import { radiusCss } from "./design";
import { applyPortfolioEdits } from "./edits";
import { expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "./fixtures.test-helpers";
import { sanitizePortfolioData } from "./rich-text";
import { themeRenderer } from "./themes";
import { THEME_PALETTES, tonedPalette } from "./themes/palettes";

const page = (design: NonNullable<PortfolioDataInput["design"]>, theme: PortfolioDataInput["theme"] = "lugas") =>
	renderTestPage({ ...fullPortfolioData, theme, design }, { resume: fullTestResume() });

describe("corner radius", () => {
	it("leaves the theme's own corners alone until one is chosen", () => {
		expect(radiusCss(null)).toBe("");
		expect(page({}).page.css).not.toContain(":root .pf[data-theme]{");
	});

	it("sets every radius token from the chosen radius, above the theme's own", () => {
		expect(radiusCss(0)).toBe(
			":root .pf[data-theme]{--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px}",
		);
		expect(radiusCss(16)).toBe(
			":root .pf[data-theme]{--pf-radius:16px;--pf-radius-xs:5px;--pf-radius-sm:10px;--pf-radius-lg:24px;--pf-radius-ctl:32px}",
		);
		const brutal = page({ radius: 16 }, "brutal");
		expect(brutal.page.css).toContain(radiusCss(16));
		expectSoundPage(brutal.html, "brutal");
	});

	for (const theme of PORTFOLIO_THEMES)
		it(`${theme}: declares the radius the editor shows as its own, and draws corners from the tokens`, () => {
			const { css } = themeRenderer(theme);
			expect(css).toContain(`--pf-radius:${PORTFOLIO_THEME_INFO[theme].radius}px`);
			// Circles, the tokens, their multiples and a cap on them (small boxes, as in the shared rules) only: a fixed
			// radius would ignore the person's choice.
			const fixed = [...css.matchAll(/border(?:-[a-z]+)*-radius:([^;}]+)/g)]
				.map((match) => (match[1] as string).trim())
				.filter(
					(value) =>
						!/^(?:(?:50%|0|[012]px|inherit|var\(--pf-radius[a-z-]*\)|calc\([^)]*var\(--pf-radius[a-z-]*\)[^)]*\)|min\(var\(--pf-radius[a-z-]*\),\d+px\))\s*)+$/.test(
							value,
						),
				);
			expect(fixed, `fixed radii in ${theme}`).toEqual([]);
		});
});

describe("navigation designs", () => {
	it("ships no navigation rules and no attributes for a theme's own header with the dropdown menu", () => {
		const plain = page({});
		expect(plain.html).toMatch(/<div class="pf" data-theme="lugas"(?! data-nav)/);
		expect(plain.html).not.toContain("data-menu=");
		expect(plain.page.css).not.toContain(".pf[data-nav]");
	});

	for (const theme of PORTFOLIO_THEMES)
		it(`${theme}: every navigation design and phone menu draws a sound page with the same links`, () => {
			const plain = page({}, theme).html;
			const links = (html: string) => html.slice(html.indexOf('<nav class="pf-nav"'), html.indexOf("</nav>"));
			for (const navigation of PORTFOLIO_NAVIGATIONS)
				for (const menu of PORTFOLIO_MENUS) {
					const { html, page: rendered } = page({ navigation, menu }, theme);
					expectSoundPage(html, theme);
					expect(html).toContain(`data-nav="${navigation}"`);
					expect(html.includes(`data-menu="${menu}"`)).toBe(menu !== "dropdown");
					expect(rendered.css).toContain(`.pf[data-nav="${navigation}"]`);
					expect(html).toMatch(/<header class="pf-head /);
					// The dock adds its home button to the name; nothing else in the navigation changes.
					expect(links(html).replace(/<span class="pf-nav__home".*?<\/span>/, "")).toBe(links(plain));
					expect(html.includes('class="pf-nav__home"')).toBe(navigation === "dock");
				}
		});

	it("keeps the theme's header when only the phone menu changes", () => {
		const sheet = page({ menu: "sheet" });
		expect(sheet.html).toContain('data-theme="lugas" data-menu="sheet"');
		expect(sheet.page.css).toContain('.pf[data-menu="sheet"]');
	});
});

describe("background tint", () => {
	it("keeps the theme's neutrals without a tint", () => {
		expect(tonedPalette(THEME_PALETTES.lugas, null, "#1D4ED8")).toBe(THEME_PALETTES.lugas);
	});

	for (const theme of PORTFOLIO_THEMES)
		for (const tone of PORTFOLIO_TONES)
			it(`${theme} ${tone}: text stays readable and the mode stays the mode`, () => {
				const own = THEME_PALETTES[theme];
				const toned = tonedPalette(own, tone, "#E11D48");
				for (const mode of ["light", "dark"] as const) {
					expect(contrastRatio(toned[mode].text, toned[mode].bg), `${mode} text`).toBeGreaterThanOrEqual(7);
					expect(contrastRatio(toned[mode].muted, toned[mode].bg), `${mode} muted`).toBeGreaterThanOrEqual(4.5);
					expect(
						contrastRatio(toned[mode].muted, toned[mode].surface),
						`${mode} muted on cards`,
					).toBeGreaterThanOrEqual(4.5);
					// A tint, not another palette: the ground stays within a small step of the theme's own.
					expect(contrastRatio(toned[mode].bg, own[mode].bg), `${mode} ground`).toBeLessThan(1.25);
				}
			});

	it("reaches the page's colours", () => {
		const plain = page({}).page.css;
		const warm = page({ tone: "warm" }).page.css;
		const ground = (css: string) => /--pf-bg:(#[0-9a-f]{6})/i.exec(css)?.[1];
		expect(ground(warm)).toBeDefined();
		expect(ground(warm)).not.toBe(ground(plain));
	});
});

describe("scroll animation", () => {
	it("is off unless chosen, and holds still for people who ask for less motion", () => {
		expect(page({}).html).not.toContain("data-motion");
		const reveal = page({ motion: "reveal" });
		expect(reveal.html).toContain('data-motion="reveal"');
		expect(reveal.page.css).toMatch(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{@supports \(animation-timeline:view\(\)\)/,
		);
		// A section drawn lower while it waits would make a link to it stop too far: only what's in it moves.
		expect(reveal.page.css).toContain("@keyframes pf-reveal{from{opacity:0}}");
	});
});

describe("edits", () => {
	const stored = () => sanitizePortfolioData(parseWritablePortfolioData(fullPortfolioData));
	const apply = (edits: unknown[]) =>
		applyPortfolioEdits(stored(), edits as never, { mode: "strict", newId: () => "id", images: [] });

	it("sets and clears the new design choices", () => {
		const set = apply([
			{ op: "set", path: "design.radius", value: 20 },
			{ op: "set", path: "design.navigation", value: "dock" },
			{ op: "set", path: "design.menu", value: "drawer" },
			{ op: "set", path: "design.tone", value: "warm" },
			{ op: "set", path: "design.motion", value: "reveal" },
		]);
		expect(set.failed).toEqual([]);
		expect(set.data.design).toMatchObject({
			radius: 20,
			navigation: "dock",
			menu: "drawer",
			tone: "warm",
			motion: "reveal",
		});
		const cleared = applyPortfolioEdits(
			set.data,
			["radius", "navigation", "menu", "tone", "motion"].map((key) => ({
				op: "set",
				path: `design.${key}`,
				value: null,
			})) as never,
			{ mode: "strict", newId: () => "id", images: [] },
		);
		expect(cleared.failed).toEqual([]);
		expect(cleared.data.design).toEqual(stored().design);
	});

	it("refuses values outside the choices", () => {
		const result = apply([
			{ op: "set", path: "design.radius", value: 64 },
			{ op: "set", path: "design.navigation", value: "sidebar" },
		]);
		expect(result.failed).toHaveLength(2);
	});
});
