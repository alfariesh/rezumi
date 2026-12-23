import { describe, expect, it } from "vite-plus/test";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { SABLON_CSS } from "./css";
import { posterLine } from "./theme";

const sablon = { ...fullPortfolioData, theme: "sablon" } as const;

describe("Sablon", () => {
	it("starts light and pink in Sofia Sans Extra Condensed, with square corners", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "sablon", basics: { name: "Anindya Putri" } },
			{ resume: null, locale: "en-US" },
		);
		expectSoundPage(html, "sablon");
		expect(view.design.accent).toBe("#FF5A9E");
		expect(page.scheme).toBe("light");
		expect(view.design.effect.id).toBe("none");
		expect(view.design.fonts).toMatchObject({ heading: "Sofia Sans Extra Condensed", body: "Instrument Sans" });
		expect(html).toContain('<section class="sb-hero" aria-label="Intro" data-variant="big-name"');
		expect(html).toContain('data-pf-scene="Anindya Putri"');
	});

	it("sizes the name by its longest line, on as few lines as the poster allows", () => {
		// One line while the sheet is wide enough.
		expect(posterLine("Chloe Nguyen")).toBe(12);
		expect(posterLine("Raka")).toBe(4);
		// Two lines, split where the longest one is shortest.
		expect(posterLine("Alexandra Montgomery")).toBe(10);
		// A hyphenated word can end a line too.
		expect(posterLine("Chloe Thi Minh Nguyen-Featherstonhaugh")).toBe(16);
		// Never more than three lines, and never an empty one.
		expect(posterLine("Raden Mas Haryo Suryo Kusumo Adiningrat Wijayakusuma")).toBe(21);
		for (const name of ["", " ", "-", "李小龍"]) expect(posterLine(name), name).toBeGreaterThan(0);
	});

	it("prints the photo in every intro, and the initials when there is none", () => {
		for (const hero of PORTFOLIO_THEME_INFO.sablon.variants.hero) {
			const { html } = renderTestPage({ ...sablon, design: { variants: { hero } } });
			expectSoundPage(html, "sablon");
			expect(html).toContain(`class="sb-hero" aria-label="Intro" data-variant="${hero}" data-photo="true"`);
			expect(html).toMatch(/<h1 class="pf-name sb-name"/);
			expect(html).toMatch(/<span class="sb-photo__screen"><img/);
			expect(html).toContain('class="pf-metrics sb-stats" data-variant="big"');
		}
		const bare = renderTestPage({ ...sablon, hero: { ...fullPortfolioData.hero, showPicture: false } }).html;
		expect(bare).toContain('data-photo="false"');
		expect(bare).not.toContain("sb-photo");
		expect(bare).toMatch(/data-pf-scene-slot="" data-initials="[^"]+"/);
		expect(bare).toMatch(/<b class="sb-initials">[^<]+<\/b>/);
	});

	it("links every work to its own page in each layout", () => {
		for (const work of PORTFOLIO_THEME_INFO.sablon.variants.work) {
			const { html } = renderTestPage({ ...sablon, design: { variants: { work } } });
			expect(html).toContain(`<ul class="sb-works" data-variant="${work}">`);
			expect(html).toContain(
				'<a class="sb-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
			);
		}
	});

	it("prints the services and the contact section on fields of ink that fade in as dots", () => {
		const { html } = renderTestPage(sablon, { resume: fullTestResume() });
		expect(html).toMatch(/class="pf-section sb-sec sb-sec--contact sb-field sb-field--accent"/);
		expect(html).toContain("url(#sb-fade-accent)");
		const inks = new Set(Array.from(html.matchAll(/ id="(sb-fade-[a-z]+)"/g), ([, id]) => id));
		for (const [, id] of html.matchAll(/url\(#(sb-fade-[a-z]+)\)/g)) expect(inks).toContain(id);
		// The last field runs into the end of the page, so it has no fade below it.
		expect(count(html, /class="sb-fade"/g)).toBe(count(html, / sb-field /g));
	});

	it("puts a work's story on its own page, reads right to left, and moves only when motion is welcome", () => {
		const work = renderTestPage(sablon, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "sablon");
		expect(work).not.toContain("sb-hero");
		expectSoundPage(renderTestPage(sablon, { resume: fullTestResume(), locale: "ar-SA" }).html, "sablon");
		const outside = SABLON_CSS.replace(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,
			"",
		);
		expect(outside).not.toMatch(/animation:sb-/);
	});
});
