import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { BALOK_CSS } from "./css";

const balok = { ...fullPortfolioData, theme: "balok" } as const;

describe("Balok", () => {
	it("starts light and blue in Rubik, the initials as cubes beside the name", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "balok", basics: { name: "Raka Wijaya" } },
			{ resume: null, locale: "en-US" },
		);
		expectSoundPage(html, "balok");
		expect(view.design.accent).toBe("#2F6BFF");
		expect(page.scheme).toBe("light");
		expect(view.design.fonts).toMatchObject({ heading: "Rubik", body: "Rubik" });
		expect(page.preloadFont).toBe(getWebFont("Rubik")?.files["800"]);
		expect(html).toContain('<section class="bl-hero" aria-label="Intro" data-variant="photo-right"');
		// The cubes spell the initials; the same letters stand there in CSS until (or without) the scene.
		expect(html).toContain('data-pf-scene="RW"');
		expect(html).toContain('<span class="bl-stage__mark">RW</span>');
	});

	it("draws every intro with the same parts, the photo as a block only when there is one", () => {
		for (const hero of PORTFOLIO_THEME_INFO.balok.variants.hero) {
			const { html } = renderTestPage({ ...balok, design: { variants: { hero } } });
			expectSoundPage(html, "balok");
			expect(html).toContain(`class="bl-hero" aria-label="Intro" data-variant="${hero}" data-photo="true"`);
			expect(html).toMatch(/<h1 class="pf-name bl-name"/);
			expect(html).toContain('<div class="bl-photo"><img');
			expect(html).toContain('class="pf-metrics bl-stats" data-variant="big"');
		}
		const bare = renderTestPage({ ...balok, hero: { ...fullPortfolioData.hero, showPicture: false } }).html;
		expect(bare).toContain('data-photo="false"');
		expect(bare).not.toContain("bl-photo");
	});

	it("draws works as blocks linking to their own pages, the first one wide in the featured grid", () => {
		const featured = renderTestPage(balok).html;
		expect(featured).toContain('<ul class="bl-works" data-variant="featured-grid">');
		expect(count(featured, /class="bl-work bl-work--lead"/g)).toBe(1);
		expect(featured).toContain(
			'<a class="bl-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		for (const work of ["grid-2", "grid-3"] as const) {
			const { html } = renderTestPage({ ...balok, design: { variants: { work } } });
			expect(html).toContain(`<ul class="bl-works" data-variant="${work}">`);
			expect(html).not.toContain("bl-work--lead");
		}
	});

	it("numbers full sections on little cubes, in order, and leaves the short lists out of the count", () => {
		const { html } = renderTestPage(balok, { resume: fullTestResume() });
		const numbers = Array.from(
			html.matchAll(/<div class="bl-head"><span class="bl-cube" aria-hidden="true"><i>(\d+)<\/i>/g),
			([, number]) => Number(number),
		);
		expect(numbers.length).toBeGreaterThan(4);
		expect(numbers).toEqual(numbers.map((_, index) => index + 1));
		expect(html).toMatch(/<div class="bl-block bl-extras"><section class="pf-section pf-extra"/);
	});

	it("puts a work's story on its own page, and reads right to left", () => {
		const work = renderTestPage(balok, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "balok");
		expect(work).not.toContain("bl-hero");
		expectSoundPage(renderTestPage(balok, { resume: fullTestResume(), locale: "ar-SA" }).html, "balok");
		// The photo block leans towards the words on both sides.
		expect(BALOK_CSS).toContain('[dir="rtl"] .pf[data-theme="balok"] .bl-photo{');
	});

	it("gives under a press only for visitors who don't ask for less motion", () => {
		const outside = BALOK_CSS.replace(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,
			"",
		);
		expect(outside).not.toMatch(/animation:bl-/);
	});
});
