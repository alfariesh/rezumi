import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { AURORA_CSS } from "./css";

const aurora = { ...fullPortfolioData, theme: "aurora" } as const;

describe("Aurora", () => {
	it("starts dark and violet in Mona Sans, with the gradient name and the profile card on the right", () => {
		const { view, page, html } = renderTestPage(
			{ theme: "aurora", basics: { name: "Laras Kinanti" } },
			{ resume: null },
		);
		expectSoundPage(html, "aurora");
		expect(view.design.accent).toBe("#8B5CF6");
		expect(page.scheme).toBe("dark");
		expect(view.design.effect.id).toBe("gradient");
		expect(view.design.fonts).toMatchObject({ heading: "Mona Sans", body: "Mona Sans" });
		expect(page.css).toContain('font-family:"Mona Sans";font-weight:600');
		expect(page.preloadFont).toBe(getWebFont("Mona Sans")?.files["600"]);
		expect(PORTFOLIO_THEME_INFO.aurora.radius).toBe(22);
		expect(AURORA_CSS).toContain("--pf-radius:22px;");
	});

	it("draws the availability line above the name, then the card with the photo, the place, what the person looks for and the numbers", () => {
		const { html } = renderTestPage(aurora, { locale: "en-US" });
		expectSoundPage(html, "aurora");
		expect(html).toContain('<section class="au-hero" aria-label="Intro" data-variant="photo-right" data-bg="plain">');
		const lede = html.indexOf('class="au-hero__lede"');
		expect(lede).toBeGreaterThan(0);
		expect(lede).toBeLessThan(html.indexOf("<h1"));
		expect(html).toMatch(/<h1 class="pf-name au-name"[^>]*data-pfx="gradient"/);
		const card = html.slice(html.indexOf('class="au-card"'));
		expect(card).toMatch(/^class="au-card"><div class="au-card__photo"><img/);
		expect(card.indexOf('class="pf-opento"')).toBeGreaterThan(card.indexOf('class="pf-chips"'));
		expect(card).toContain('class="pf-metrics au-stats" data-variant="big"');
		// The contact link turns into the bar's button.
		expect(html).toMatch(/<li class="au-navcta"><a class="pf-btn pf-btn--primary" href="#contact"/);
	});

	it("moves the photo into the intro's top line in the other intros, and keeps a lone place out of an empty card", () => {
		for (const hero of ["photo-top", "big-name"] as const) {
			const { html } = renderTestPage({ ...aurora, design: { variants: { hero } } });
			expectSoundPage(html, "aurora");
			expect(html).toContain(`data-variant="${hero}"`);
			expect(html).toMatch(/<div class="au-hero__lede"><img class="au-avatar"/);
			expect(html).not.toContain("au-card__photo");
		}
		const bare = renderTestPage(
			{
				...aurora,
				hero: {
					...fullPortfolioData.hero,
					showPicture: false,
					highlights: [],
					availability: { show: false, text: "", roles: [], types: [] },
				},
			},
			{ locale: "en-US" },
		).html;
		expectSoundPage(bare, "aurora");
		expect(bare).toContain("data-solo");
		expect(bare).not.toContain('class="au-card"');
		// The place alone joins the intro's top line instead.
		expect(bare).toMatch(/<div class="au-hero__lede"><ul class="pf-chips"><li class="pf-chip"><svg/);
	});

	it("draws works as glass cards linking to their own pages, the first one wide in the featured grid", () => {
		const featured = renderTestPage(aurora).html;
		expect(featured).toContain('<ul class="au-works" data-variant="featured-grid">');
		expect(count(featured, /class="au-work au-work--lead"/g)).toBe(1);
		expect(featured).toContain(
			'<a class="au-work__link" href="/nadia/work/kopi-app" aria-labelledby="work-kopi-app--card-title">',
		);
		expect(featured).toContain('<span class="au-work__tags"><span>Mobile</span><span>Research</span></span>');
		for (const work of ["grid-2", "grid-3"] as const) {
			const { html } = renderTestPage({ ...aurora, design: { variants: { work } } });
			expectSoundPage(html, "aurora");
			expect(html).toContain(`<ul class="au-works" data-variant="${work}">`);
			expect(html).not.toContain("au-work--lead");
		}
	});

	it("numbers full sections, gathers short lists in one glass panel, and draws every other variant", () => {
		const { html } = renderTestPage(aurora, { resume: fullTestResume() });
		expectSoundPage(html, "aurora");
		expect(html).toContain('<span class="au-eyebrow" aria-hidden="true">01</span>');
		expect(html).toMatch(
			/<div class="au-panel au-extras"><section class="pf-section pf-extra" id="(?:certifications|languages)"/,
		);
		const variants = PORTFOLIO_THEME_INFO.aurora.variants;
		for (const services of variants.services) {
			const page = renderTestPage({ ...aurora, design: { variants: { services } } }).html;
			expect(page).toContain(`class="au-services" data-variant="${services}"`);
		}
		for (const testimonials of variants.testimonials) {
			const page = renderTestPage({ ...aurora, design: { variants: { testimonials } } }).html;
			expect(page).toContain(`class="au-quotes" data-variant="${testimonials}"`);
		}
		for (const experience of variants.experience) {
			const page = renderTestPage(
				{ ...aurora, design: { variants: { experience } } },
				{ resume: fullTestResume() },
			).html;
			expect(page).toContain(`<ol class="pf-cvlist" data-variant="${experience}">`);
		}
		for (const skills of variants.skills) {
			const page = renderTestPage({ ...aurora, design: { variants: { skills } } }, { resume: fullTestResume() }).html;
			expect(page).toContain(`data-variant="${skills}"`);
		}
		// Every variant the theme offers has its own rules.
		for (const value of [...variants.hero, ...variants.work, "list", "carousel", "timeline"])
			expect(AURORA_CSS, value).toContain(`[data-variant="${value}"]`);
	});

	it("puts the work's whole story on its own page, and reads right to left", () => {
		const work = renderTestPage(aurora, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "aurora");
		expect(work).toContain('class="pf-workpage"');
		expect(work).not.toContain("au-hero");
		const rtl = renderTestPage(aurora, { resume: fullTestResume(), locale: "ar-SA" }).html;
		expectSoundPage(rtl, "aurora");
		expect(rtl).toContain('class="au-card"');
		// Sideways rules are logical, so the page mirrors without its own right-to-left rules.
		expect(AURORA_CSS).not.toMatch(/(?:margin|padding)-(?:left|right)|[^-]left:|[^-]right:|text-align:(?:left|right)/);
	});

	it("keeps to the contract: scoped rules, tokens for corners and colours, glass off the header, no script", () => {
		for (const line of AURORA_CSS.trim().split("\n").filter(Boolean))
			expect(line, line.slice(0, 80)).toMatch(/^(?:\.pf\[data-theme="aurora"\]|@media|@supports|@keyframes au-)/);
		// No hex colours: the accent and the neutrals arrive as tokens.
		expect(AURORA_CSS).not.toMatch(/#[0-9a-f]{3,8}\b/i);
		for (const [, value] of AURORA_CSS.matchAll(/border-radius:([^;}]+)/g))
			expect(value, value).toMatch(
				/^(?:var\(--pf-radius(?:-xs|-sm|-lg|-ctl)?\)|calc\(var\(--pf-radius(?:-lg)?\) \* [\d.]+\)|50%|inherit)$/,
			);
		// The header's glass is on its ::before: a filter on the header would trap the phone drawer.
		expect(AURORA_CSS).not.toMatch(/\.au-top\{[^}]*(?:backdrop-filter|filter|transform|will-change|contain)/);
		expect(AURORA_CSS).toMatch(/\.au-top::before\{[^}]*backdrop-filter/);
		expect(AURORA_CSS).toMatch(/\[data-bg\]:not\(\[data-bg="plain"\]\)\{[^}]*background:var\(--pf-hero-bg\)\}/);
		expect(AURORA_CSS).not.toMatch(/\[data-bg="(?:soft-gradient|pattern)"\]|"aurora"\]\{[^}]*overflow:hidden/);
		// Motion only when the visitor allows it; no blooms when printing.
		expect(AURORA_CSS).toMatch(/@media \(prefers-reduced-motion:no-preference\)\{[^\n]*animation:au-drift/);
		expect(AURORA_CSS).toMatch(/@media print\{\.pf\[data-theme="aurora"\]::before,/);
		const still = { hero: { ...fullPortfolioData.hero, effect: { id: "none" } } } as const;
		expect(renderTestPage({ ...aurora, ...still }).page.script).toBe(
			renderTestPage({ ...fullPortfolioData, ...still, theme: "lugas" }).page.script,
		);
	});
});
