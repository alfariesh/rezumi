import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { GALERI_CSS } from "./css";
import { romanNumeral } from "./theme";

const galeri = { ...fullPortfolioData, theme: "galeri" } as const;

describe("Galeri", () => {
	it("keeps the user's order and titles, and hangs works as numbered plates linking to their own pages", () => {
		const { html } = renderTestPage({
			...galeri,
			locale: "en-US",
			sections: { order: ["about", "work", "contact"], titles: { work: "Exhibition" } },
		});
		expectSoundPage(html, "galeri");
		expect(html.indexOf('id="about"')).toBeLessThan(html.indexOf('id="work"'));
		expect(html).toContain("Exhibition");
		expect(html).toContain(
			'<a class="gl-plate__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		// The gallery label: the plate number, then role and year.
		expect(html).toContain('<span class="gl-plate__no" aria-hidden="true">N° 01</span>');
		expect(html).toContain('<span class="gl-plate__credit">Lead designer · 2024</span>');
		// A work without a cover still hangs, as a typographic plate with its number.
		const bare = html.slice(html.indexOf('data-image="false"'));
		expect(bare.slice(0, bare.indexOf("</li>"))).toContain(
			'<span class="gl-plate__blank" aria-hidden="true"><span>02</span>',
		);
		expect(html).not.toContain("Hidden work");
	});

	it("draws the featured hang, the salon pairs and the index as their own layouts", () => {
		for (const work of ["featured-grid", "grid-2", "list"] as const) {
			const { html } = renderTestPage({ ...galeri, design: { variants: { work } } });
			expectSoundPage(html, "galeri");
			expect(html).toContain(`<ol class="gl-plates" data-variant="${work}">`);
			expect(count(html, /class="gl-plate"/g)).toBe(2);
		}
		for (const [kind, variant] of [
			["services", "cards"],
			["testimonials", "carousel"],
			["experience", "timeline"],
			["skills", "chips"],
		] as const) {
			const { html } = renderTestPage(
				{ ...galeri, design: { variants: { [kind]: variant } } },
				{ resume: fullTestResume() },
			);
			expectSoundPage(html, "galeri");
			expect(html, kind).toContain(`data-variant="${variant}"`);
		}
	});

	it("puts the work's whole story, embeds included, on its own page", () => {
		const { html } = renderTestPage(galeri, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } });
		expectSoundPage(html, "galeri");
		expect(html).toContain('class="pf-workpage"');
		expect(html).toContain("Orders took too long.");
		for (const marker of ["pf-gallery", "pf-video", "pf-pdf", "pf-link", "pf-workpage__more"])
			expect(html, marker).toContain(marker);
		expect(html).not.toMatch(/<iframe/);
		expect(html).not.toContain("gl-hero");
	});

	it("opens with the headline above the name, the portrait as a matted artwork, then the statement", () => {
		const { html } = renderTestPage(galeri);
		expectSoundPage(html, "galeri");
		expect(html).toContain('data-variant="big-name"');
		expect(html.indexOf('class="gl-headline')).toBeLessThan(html.indexOf("<h1"));
		expect(html.indexOf('class="gl-portrait"')).toBeGreaterThan(html.indexOf("<h1"));
		expect(html.indexOf('class="gl-statement"')).toBeGreaterThan(html.indexOf('class="gl-portrait"'));
		expect(html.indexOf('class="pf-opento"')).toBeGreaterThan(html.indexOf('class="pf-chips"'));
		for (const hero of ["photo-left", "photo-right"] as const) {
			const other = renderTestPage({ ...galeri, design: { variants: { hero } } }).html;
			expectSoundPage(other, "galeri");
			expect(other).toContain(`data-variant="${hero}" data-photo=""`);
		}
		const hidden = renderTestPage({
			...galeri,
			hero: { ...fullPortfolioData.hero, showPicture: false },
			design: { variants: { hero: "photo-left" } },
		}).html;
		expectSoundPage(hidden, "galeri");
		expect(hidden).not.toMatch(/gl-portrait|data-photo/);
	});

	it("numbers rooms in roman numerals and gathers short lists that follow each other in a colophon", () => {
		expect([1, 4, 9, 14, 40, 1999].map(romanNumeral)).toEqual(["I", "IV", "IX", "XIV", "XL", "MCMXCIX"]);
		const { html } = renderTestPage(galeri, { resume: fullTestResume() });
		expectSoundPage(html, "galeri");
		expect(html).toContain('<span class="gl-room__no" aria-hidden="true">I</span>');
		expect(html).toContain('<span class="gl-room__no" aria-hidden="true">II</span>');
		const numbers = [...html.matchAll(/<span class="gl-room__no" aria-hidden="true">([IVXLCDM]+)<\/span>/g)].map(
			(match) => match[1],
		);
		expect(numbers).toEqual(numbers.map((_, index) => romanNumeral(index + 1)));
		const colophon = html.slice(html.indexOf('<div class="gl-colophon">'));
		expect(html).toContain('<div class="gl-colophon">');
		expect(colophon.indexOf('id="certifications"')).toBeGreaterThan(0);
		expect(colophon.indexOf('id="languages"')).toBeGreaterThan(0);
	});

	it("reads right to left", () => {
		const { html } = renderTestPage({ ...galeri, locale: "ar-SA" }, { resume: fullTestResume() });
		expectSoundPage(html, "galeri");
		expect(html).toContain('<span class="gl-room__no" aria-hidden="true">I</span>');
		expect(GALERI_CSS).toContain('[dir="rtl"] .pf[data-theme="galeri"]{--gl-track:0em;');
	});

	it("starts light and bronze without a resume, in Cormorant Garamond with Jost, and keeps chosen colours", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "galeri", basics: { name: "Laras Kinanti" } },
			{ resume: null },
		);
		expectSoundPage(html, "galeri");
		expect(view.design.accent).toBe("#8A5A2B");
		expect(page.scheme).toBe("light");
		expect(view.design.effect.id).toBe("fade-up");
		expect(view.design.fonts).toMatchObject({ heading: "Cormorant Garamond", body: "Jost" });
		for (const weight of ["300", "400", "500"])
			expect(page.css).toContain(`font-family:"Cormorant Garamond";font-weight:${weight}`);
		// Titles and figures are italic, so the renderer loads the serif's italics (`headingItalics`).
		expect(page.css).toMatch(/font-family:"Cormorant Garamond";font-weight:300;font-style:italic/);
		expect(page.preloadFont).toBe(getWebFont("Cormorant Garamond")?.files["300"]);
		expect(page.themeColors).toEqual({ light: "#F5F1EA", dark: "#151412" });
		const chosen = renderTestPage({ theme: "galeri", design: { accent: { source: "custom", color: "#0f766e" } } });
		expect(chosen.view.design.accent).toBe("#0F766E");
	});

	it("scopes every rule to the theme and adds no script", () => {
		for (const line of GALERI_CSS.trim().split("\n"))
			expect(line, line.slice(0, 80)).toMatch(
				/^(?:\.pf\[data-theme="galeri"\]|@media|\[dir="rtl"\] \.pf\[data-theme="galeri"\])/,
			);
		expect(GALERI_CSS).toMatch(/\[data-bg\]:not\(\[data-bg="plain"\]\)\{[^}]*background:var\(--pf-hero-bg\)\}/);
		expect(GALERI_CSS).not.toMatch(/\[data-variant="timeline"\] \.pf-cvitem|\[data-bg="(?:soft-gradient|pattern)"\]/);
		const still = { hero: { ...fullPortfolioData.hero, effect: { id: "none" } } } as const;
		expect(renderTestPage({ ...galeri, ...still }).page.script).toBe(
			renderTestPage({ ...fullPortfolioData, ...still, theme: "lugas" }).page.script,
		);
	});
});
