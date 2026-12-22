import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { KONTUR_CSS } from "./css";

const kontur = { ...fullPortfolioData, theme: "kontur" } as const;

describe("Kontur", () => {
	it("starts light and sea green in Schibsted Grotesk, the island made from the name", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "kontur", basics: { name: "Anindya Putri" } },
			{ resume: null, locale: "en-US" },
		);
		expectSoundPage(html, "kontur");
		expect(view.design.accent).toBe("#0E9F8E");
		expect(page.scheme).toBe("light");
		expect(view.design.effect.id).toBe("fade-up");
		expect(view.design.fonts).toMatchObject({ heading: "Schibsted Grotesk" });
		expect(page.preloadFont).toBe(getWebFont("Schibsted Grotesk")?.files["700"]);
		expect(html).toContain('<section class="kt-hero" aria-label="Intro" data-variant="big-name"');
		expect(html).toContain('data-pf-scene="Anindya Putri"');
		// Another name, another island, in the drawing without the scene too.
		const island = (name: string) =>
			/<span class="kt-island">[\s\S]*?<\/span>/.exec(
				renderTestPage({ theme: "kontur", basics: { name } }, { resume: null }).html,
			)?.[0];
		expect(island("Anindya Putri")).toBeTruthy();
		expect(island("Anindya Putri")).toBe(island("Anindya Putri"));
		expect(island("Anindya Putri")).not.toBe(island("Raka Wijaya"));
	});

	it("draws every intro with the same parts, the photo at the bottom of a paper-cut box when there is one", () => {
		for (const hero of PORTFOLIO_THEME_INFO.kontur.variants.hero) {
			const { html } = renderTestPage({ ...kontur, design: { variants: { hero } } });
			expectSoundPage(html, "kontur");
			expect(html).toContain(`class="kt-hero" aria-label="Intro" data-variant="${hero}" data-photo="true"`);
			expect(html).toMatch(/<h1 class="pf-name kt-name"/);
			expect(html).toMatch(/<div class="kt-photo__box"><img[^>]*><svg/);
			expect(html).toContain('class="pf-metrics kt-stats" data-variant="big"');
		}
		const bare = renderTestPage({ ...kontur, hero: { ...fullPortfolioData.hero, showPicture: false } }).html;
		expect(bare).toContain('data-photo="false"');
		expect(bare).not.toContain("kt-photo");
	});

	it("draws works as piles of paper linking to their own pages, the first one wide in the featured grid", () => {
		const featured = renderTestPage({ ...kontur, design: { variants: { work: "featured-grid" } } }).html;
		expect(count(featured, /class="kt-work kt-work--lead"/g)).toBe(1);
		expect(featured).toContain(
			'<a class="kt-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		for (const work of ["grid-2", "list"] as const) {
			const { html } = renderTestPage({ ...kontur, design: { variants: { work } } });
			expect(html).toContain(`<ul class="kt-works" data-variant="${work}">`);
			expect(html).not.toContain("kt-work--lead");
		}
	});

	it("lays every section over the next one, however many there are, with one drawing of the contour lines", () => {
		const { html } = renderTestPage(kontur, { resume: fullTestResume() });
		const layers = count(html, /class="[^"]*\bkt-layer\b[^"]*"/g);
		expect(layers).toBeGreaterThan(5);
		// The intro is the first sheet of the pile, and every sheet's place is written down, each lower than the last.
		const places = Array.from(KONTUR_CSS.matchAll(/\.kt-main>:nth-child\(\d+\)\{[^}]*z-index:(\d+)\}/g), ([, z]) =>
			Number(z),
		);
		expect(places.length).toBeGreaterThan(layers + 1);
		expect(places).toEqual(places.toSorted((a, b) => b - a));
		expect(new Set(places).size).toBe(places.length);
		expect(places.at(-1)).toBe(1);
		expect(count(html, /<symbol id="kt-rings"/g)).toBe(1);
		expect(html).toContain('href="#kt-rings"');
	});

	it("puts a work's story on its own page, reads right to left, and moves only when motion is welcome", () => {
		const work = renderTestPage(kontur, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "kontur");
		expect(work).not.toContain("kt-hero");
		expectSoundPage(renderTestPage(kontur, { resume: fullTestResume(), locale: "ar-SA" }).html, "kontur");
		const outside = KONTUR_CSS.replace(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,
			"",
		);
		expect(outside).not.toMatch(/animation:kt-/);
	});
});
