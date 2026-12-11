import { describe, expect, it } from "vite-plus/test";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { RANCANG_CSS } from "./css";

const rancang = { ...fullPortfolioData, theme: "rancang" } as const;

describe("Rancang", () => {
	it("draws the intro as the first sheet: a measured name, the framed photo and a title block after the name", () => {
		const { html } = renderTestPage(rancang, { resume: fullTestResume() });
		expectSoundPage(html, "rancang");
		expect(html).toContain('data-variant="photo-right"');
		// The dimension line over the name, and the title block's own marks, are decoration only.
		expect(html).toMatch(
			/<span class="rc-dim rc-dim--name" aria-hidden="true"><span class="rc-dim__label" dir="ltr">\d\d</,
		);
		expect(html).toContain('<span class="rc-dim rc-dim--v" aria-hidden="true">');
		expect(html).toContain('<span class="rc-tb__mark" aria-hidden="true">');
		expect(html).toMatch(
			/<span class="rc-tb__cell rc-tb__cell--sheet" aria-hidden="true" dir="ltr">01 \/ \d\d<\/span>/,
		);
		expect(html.indexOf('class="rc-tb"')).toBeGreaterThan(html.indexOf("<h1"));
		expect(html.indexOf('class="pf-opento"')).toBeGreaterThan(html.indexOf('class="pf-chips"'));
		expect(html).toContain('class="rc-photo__img"');
		// With nothing more to say, there are no empty notes.
		const plain = renderTestPage(
			{ theme: "rancang", hero: { showPicture: false }, location: { label: "" } },
			{ resume: null },
		).html;
		expectSoundPage(plain, "rancang");
		expect(plain).not.toMatch(/rc-hero__notes|rc-photo|rc-readouts/);
		expect(plain).toContain('data-variant="big-name"');
	});

	it("puts the photo on the left, or drops it for the big name", () => {
		const left = renderTestPage({ ...rancang, design: { variants: { hero: "photo-left" } } }).html;
		expectSoundPage(left, "rancang");
		expect(left).toContain('data-variant="photo-left"');
		expect(left).toContain("rc-photo");
		const big = renderTestPage({ ...rancang, design: { variants: { hero: "big-name" } } }).html;
		expectSoundPage(big, "rancang");
		expect(big).toContain('data-variant="big-name"');
		expect(big).not.toContain("rc-photo");
	});

	it("draws works as figures that link to their own pages, with a spec table and in every layout", () => {
		const { html } = renderTestPage({ ...rancang, locale: "en-US" });
		expectSoundPage(html, "rancang");
		expect(html).toContain('<ul class="rc-figs" data-variant="grid-2">');
		expect(html).toContain(
			'<a class="rc-fig__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		expect(html).toMatch(
			/<span class="rc-spec rc-spec--role"><span class="rc-spec__label">My role<\/span><b class="rc-spec__value">/,
		);
		expect(html).toContain('<li class="rc-fig" data-image="false">');
		expect(html).not.toContain("Hidden work");
		for (const work of ["list", "grid-3"] as const) {
			const other = renderTestPage({ ...rancang, design: { variants: { work } } }).html;
			expectSoundPage(other, "rancang");
			expect(other).toContain(`<ul class="rc-figs" data-variant="${work}">`);
		}
	});

	it("runs the career along an axis or a schedule, and lists skills as a bill of materials or a parts bin", () => {
		const resume = fullTestResume();
		const { html } = renderTestPage(rancang, { resume });
		expectSoundPage(html, "rancang");
		expect(html).toContain('<ol class="rc-axis" data-variant="timeline">');
		expect(html).toContain('<ul class="rc-axis" data-variant="compact">');
		expect(html).toContain('<ol class="rc-bom" data-variant="groups">');
		expect(html).toMatch(/<span class="rc-bom__qty" aria-hidden="true" dir="ltr">×\d+<\/span>/);
		const other = renderTestPage(
			{ ...rancang, design: { variants: { experience: "compact", education: "timeline", skills: "chips" } } },
			{ resume },
		).html;
		expectSoundPage(other, "rancang");
		expect(other).toContain('<ol class="rc-axis" data-variant="compact">');
		expect(other).toContain('<ul class="rc-axis" data-variant="timeline">');
		expect(other).toContain('<ul class="pf-tags rc-parts" data-variant="chips">');
		expect(other).not.toContain("rc-bom");
	});

	it("draws services, testimonials and clients in every offered layout", () => {
		for (const variants of [
			{ services: "list", testimonials: "cards", clients: "grayscale" },
			{ services: "cards", testimonials: "carousel", clients: "color" },
		] as const) {
			const { html } = renderTestPage({ ...rancang, design: { variants } }, { resume: fullTestResume() });
			expectSoundPage(html, "rancang");
			expect(html).toContain(`data-variant="${variants.services}"`);
			expect(html).toContain(`data-variant="${variants.testimonials}"`);
		}
	});

	it("numbers sections as callouts and boxes short lists that follow each other", () => {
		const { html } = renderTestPage(rancang, { resume: fullTestResume() });
		expect(html).toContain('class="pf-section rc-section rc-section--about"');
		expect(html).toContain('<div class="rc-extras">');
		expect(count(html, /class="pf-section pf-extra rc-extra"/g)).toBeGreaterThanOrEqual(2);
	});

	it("puts the work's whole story on its own page", () => {
		const { html } = renderTestPage(rancang, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } });
		expectSoundPage(html, "rancang");
		expect(html).toContain('class="pf-workpage"');
		expect(html).not.toContain("rc-hero");
	});

	it("reads right to left with the same structure", () => {
		const { html, page } = renderTestPage(rancang, { resume: fullTestResume(), locale: "ar-SA" });
		expectSoundPage(html, "rancang");
		expect(page.dir).toBe("rtl");
		expect(html).toContain('class="rc-tb"');
		// Numbers drawn on the sheet stay left to right inside the Arabic page.
		expect(html).toMatch(/rc-tb__cell--year" aria-hidden="true" dir="ltr"/);
	});

	it("starts as a dark blueprint with amber, in Chakra Petch with IBM Plex Sans, and keeps chosen colours", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "rancang", basics: { name: "Laras Kinanti" } },
			{ resume: null },
		);
		expectSoundPage(html, "rancang");
		expect(view.design.accent).toBe("#F5B83D");
		expect(page.scheme).toBe("dark");
		expect(view.design.effect.id).toBe("scramble");
		expect(view.design.fonts).toMatchObject({ heading: "Chakra Petch", body: "IBM Plex Sans" });
		expect(page.css).toContain('font-family:"Chakra Petch";font-weight:700');
		const chosen = renderTestPage({ theme: "rancang", design: { accent: { source: "custom", color: "#0f766e" } } });
		expect(chosen.view.design.accent).toBe("#0F766E");
	});

	it("scopes every rule to the theme, squares its corners by default, uses no fixed colour and adds no script", () => {
		for (const line of RANCANG_CSS.trim().split("\n"))
			expect(line, line.slice(0, 80)).toMatch(
				/^(?:\.pf\[data-theme="rancang"\]|@media|@keyframes|:root\[dir="rtl"\] \.pf\[data-theme="rancang"\])/,
			);
		expect(RANCANG_CSS).toContain(
			'.pf[data-theme="rancang"]{--pf-max-width:1180px;--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px;',
		);
		expect(RANCANG_CSS).not.toMatch(/#[0-9a-f]{3,8}\b/i);
		// Only true circles keep a fixed radius; every other corner follows the chosen roundness.
		expect(RANCANG_CSS).not.toMatch(/border-radius:(?!50%)[1-9]/);
		expect(RANCANG_CSS).toMatch(/\[data-bg\]:not\(\[data-bg="plain"\]\)\{[^}]*background:var\(--pf-hero-bg\)\}/);
		expect(RANCANG_CSS).not.toMatch(/\[data-variant="timeline"\] \.pf-cvitem|\[data-bg="(?:soft-gradient|pattern)"\]/);
		expect(RANCANG_CSS).not.toMatch(/\.pf-detail(?:\{|:target|__panel|__bar)|\.pf-open\b|\.pf-extra (?:ul|li)\b/);
		expect(RANCANG_CSS).not.toMatch(/content:"[^"]+"(?!\/|;content| counter)/);
		expect(RANCANG_CSS).toContain("@media (prefers-reduced-motion:reduce)");
		expect(RANCANG_CSS).toContain("@media print");
		const still = { hero: { ...fullPortfolioData.hero, effect: { id: "none" } } } as const;
		expect(renderTestPage({ ...rancang, ...still }).page.script).toBe(
			renderTestPage({ ...fullPortfolioData, ...still, theme: "lugas" }).page.script,
		);
	});
});
