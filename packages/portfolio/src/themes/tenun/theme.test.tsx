import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { TENUN_CSS } from "./css";

const tenun = { ...fullPortfolioData, theme: "tenun" } as const;

describe("Tenun", () => {
	it("starts dark and madder red in Fraunces, the cloth woven from the name", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "tenun", basics: { name: "Anindya Putri" } },
			{ resume: null, locale: "en-US" },
		);
		expectSoundPage(html, "tenun");
		expect(view.design.accent).toBe("#C5362B");
		expect(page.scheme).toBe("dark");
		expect(view.design.effect.id).toBe("fade-up");
		expect(view.design.fonts).toMatchObject({ heading: "Fraunces", body: "Inter" });
		expect(getWebFont("Fraunces")).toBeTruthy();
		expect(html).toContain('<section class="tn-hero" aria-label="Intro" data-variant="big-name"');
		expect(html).toContain('data-pf-scene="Anindya Putri"');
		// Another name, another cloth: in the scene's motif and in the drawing without the scene.
		const cloth = (name: string) => {
			const page = renderTestPage({ theme: "tenun", basics: { name } }, { resume: null }).html;
			return [/data-motif="([0-4 ]+)"/.exec(page)?.[1], /<g id="tn-half"[\s\S]*?<\/g>/.exec(page)?.[0]];
		};
		expect(cloth("Anindya Putri")).toEqual(cloth("Anindya Putri"));
		for (const [at, drawing] of cloth("Anindya Putri").entries()) {
			expect(drawing).toBeTruthy();
			expect(drawing).not.toBe(cloth("Raka Wijaya")[at]);
		}
	});

	it("draws the cloth once and takes every ribbon, fringe and figure from it", () => {
		const { html } = renderTestPage(tenun, { resume: fullTestResume() });
		expect(count(html, /<g id="tn-half"/g)).toBe(1);
		const drawn = new Set(Array.from(html.matchAll(/ id="(tn-[a-z]+)"/g), ([, id]) => id));
		const used = new Set(Array.from(html.matchAll(/(?:url\(|href=")#(tn-[a-z]+)/g), ([, id]) => id));
		for (const id of used) expect(drawn, id).toContain(id);
		for (const id of ["tn-cloth", "tn-letters", "tn-teeth", "tn-lattice", "tn-fringe", "tn-figure"])
			expect(used, id).toContain(id);
		// Shapes copied by `<use>` don't see the page's rules, so each yarn carries its own colour.
		expect(html).toContain('<path style="fill:var(--tn-ground)"');
	});

	it("draws every intro with the same parts, the photo sewn on when there is one", () => {
		for (const hero of PORTFOLIO_THEME_INFO.tenun.variants.hero) {
			const { html } = renderTestPage({ ...tenun, design: { variants: { hero } } });
			expectSoundPage(html, "tenun");
			expect(html).toContain(`class="tn-hero" aria-label="Intro" data-variant="${hero}" data-photo="true"`);
			expect(html).toMatch(/<h1 class="pf-name tn-name"/);
			expect(html).toMatch(/<span class="tn-photo__frame"><img/);
			expect(html).toContain('class="pf-metrics tn-stats" data-variant="big"');
		}
		const bare = renderTestPage({ ...tenun, hero: { ...fullPortfolioData.hero, showPicture: false } }).html;
		expect(bare).toContain('data-photo="false"');
		expect(bare).not.toContain("tn-photo");
	});

	it("links every work to its own page in each layout, with a woven tab on works that have a cover", () => {
		for (const work of PORTFOLIO_THEME_INFO.tenun.variants.work) {
			const { html } = renderTestPage({ ...tenun, design: { variants: { work } } });
			expect(html).toContain(`<ul class="tn-works" data-variant="${work}">`);
			expect(html).toContain(
				'<a class="tn-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
			);
			expect(count(html, /class="tn-tab"/g)).toBe(count(html, /class="tn-work" data-image="true"/g));
		}
	});

	it("lays the testimonials and the contact section on the cloth, and gives other titles a ribbon", () => {
		const { html } = renderTestPage(tenun, { resume: fullTestResume() });
		expect(html).toMatch(/class="pf-section tn-sec tn-sec--testimonials tn-sec--cloth"/);
		expect(html).toMatch(/class="pf-section tn-sec tn-sec--contact tn-sec--cloth"/);
		expect(count(html, /tn-sec--cloth"/g)).toBe(2);
		expect(count(html, /class="tn-ribbon"/g)).toBe(count(html, /class="tn-head"/g) - 2);
	});

	it("puts a work's story on its own page, reads right to left, and moves only when motion is welcome", () => {
		const work = renderTestPage(tenun, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "tenun");
		expect(work).not.toContain("tn-hero");
		expectSoundPage(renderTestPage(tenun, { resume: fullTestResume(), locale: "ar-SA" }).html, "tenun");
		const outside = TENUN_CSS.replace(
			/@media screen and \(prefers-reduced-motion:no-preference\)\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,
			"",
		);
		expect(outside).not.toMatch(/animation:tn-/);
	});
});
