import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { KRISTAL_CSS } from "./css";

const kristal = { ...fullPortfolioData, theme: "kristal" } as const;

describe("Kristal", () => {
	it("starts dark and coral in Geologica, the crystal over the end of a page-wide name", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "kristal", basics: { name: "Laras Kinanti" } },
			{ resume: null, locale: "en-US" },
		);
		expectSoundPage(html, "kristal");
		expect(view.design.accent).toBe("#FF6B8B");
		expect(page.scheme).toBe("dark");
		expect(view.design.fonts).toMatchObject({ heading: "Geologica" });
		expect(page.preloadFont).toBe(getWebFont("Geologica")?.files["500"]);
		expect(html).toContain('<section class="kr-hero" aria-label="Intro" data-variant="big-name"');
		expect(html).toContain('data-pf-scene="Laras Kinanti"');
	});

	it("draws every intro with the same parts, the crystal's box last so it lies over the words it bends", () => {
		for (const hero of PORTFOLIO_THEME_INFO.kristal.variants.hero) {
			const { html } = renderTestPage({ ...kristal, design: { variants: { hero } } });
			expectSoundPage(html, "kristal");
			expect(html).toContain(`class="kr-hero" aria-label="Intro" data-variant="${hero}" data-photo="true"`);
			const intro = html.slice(html.indexOf('class="kr-hero"'), html.indexOf("data-pf-scene="));
			for (const part of ["<h1", 'class="kr-photo"', 'class="pf-metrics kr-stats"', 'class="kr-shard"'])
				expect(intro, `${hero} ${part}`).toContain(part);
			// Under a round photo the name comes below the crystal, whose small stones then keep off it.
			expect(html).toContain(`data-pf-scene-slot="${hero === "photo-top" ? "above" : ""}"`);
		}
		const bare = renderTestPage({ ...kristal, hero: { ...fullPortfolioData.hero, showPicture: false } }).html;
		expect(bare).toContain('data-photo="false"');
		expect(bare).not.toContain("kr-photo");
	});

	it("never breaks a word of the name beside the crystal, and keeps the photo clear of it", () => {
		expect(KRISTAL_CSS).toContain(
			'.kr-hero[data-variant="big-name"] .kr-name{min-width:min-content;max-width:76%;overflow-wrap:normal}',
		);
		expect(KRISTAL_CSS).toMatch(/\[data-variant="big-name"\] \.kr-hero__name\{[^}]*min-height:clamp\(/);
	});

	it("draws works as panes linking to their own pages, the first one wide in the featured grid", () => {
		const featured = renderTestPage(kristal).html;
		expect(featured).toContain('<ul class="kr-works" data-variant="featured-grid">');
		expect(count(featured, /class="kr-work kr-work--lead"/g)).toBe(1);
		expect(featured).toContain(
			'<a class="kr-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		for (const work of ["grid-2", "list"] as const) {
			const { html } = renderTestPage({ ...kristal, design: { variants: { work } } });
			expect(html).toContain(`<ul class="kr-works" data-variant="${work}">`);
			expect(html).not.toContain("kr-work--lead");
		}
	});

	it("puts a gem beside every full section's title and in the brand", () => {
		const { html } = renderTestPage(kristal, { resume: fullTestResume() });
		expect(count(html, /class="kr-gem" aria-hidden="true"/g)).toBe(count(html, /class="kr-head"/g) + 1);
		expect(html).toMatch(/<a class="[^"]*kr-brand[^"]*"[^>]*><span class="kr-gem"/);
	});

	it("puts a work's story on its own page, reads right to left, and turns only when motion is welcome", () => {
		const work = renderTestPage(kristal, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "kristal");
		expect(work).not.toContain("kr-hero");
		expectSoundPage(renderTestPage(kristal, { resume: fullTestResume(), locale: "ar-SA" }).html, "kristal");
		const outside = KRISTAL_CSS.replace(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,
			"",
		);
		expect(outside).not.toMatch(/animation:kr-/);
	});
});
