import { describe, expect, it } from "vite-plus/test";
import { getWebFont } from "@rezumi/fonts";
import { PORTFOLIO_ACCENTS, PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { contrastRatio, mixColors } from "@rezumi/utils/contrast";
import { ACCENT_SOFT_AMOUNT } from "../../design";
import { count, expectSoundPage, fullPortfolioData, fullTestResume, renderTestPage } from "../../fixtures.test-helpers";
import { SISI_CSS } from "./css";
import { SISI_PALETTE } from "./palette";

const sisi = { ...fullPortfolioData, theme: "sisi" } as const;
const variants = PORTFOLIO_THEME_INFO.sisi.variants;

describe("Sisi", () => {
	it("splits the home page into the side panel and the flow, with the glance numbers first and numbered sections", () => {
		const { html, view } = renderTestPage(sisi, { resume: fullTestResume() });
		expectSoundPage(html, "sisi");
		// The split is asked for on the root, so CSS can tell the home page from a work page.
		expect(html).toMatch(/<div class="pf"[^>]* data-split=""/);
		expect(html).toMatch(/<section class="ss-side"[^>]*aria-label="[^"]+"[^>]*data-variant="photo-top"/);
		// The panel keeps room for one link per section in the menu.
		expect(html).toMatch(/--ss-links:\d+/);
		expect(html.indexOf('class="ss-side"')).toBeLessThan(html.indexOf('class="ss-flow"'));
		expect(html.indexOf('class="pf-metrics ss-glance')).toBeGreaterThan(html.indexOf('class="ss-flow"'));
		expect(html).toContain('<span class="ss-num" aria-hidden="true">01</span>');
		// Short lists that follow each other are gathered, and only full sections take a number.
		expect(html).toContain('class="pf-extras ss-extras"');
		const numbered = count(html, /<span class="ss-num" aria-hidden="true">\d\d<\/span>/g);
		expect(numbered).toBeGreaterThan(3);
		expect(numbered).toBeLessThan(view.sections.length);
		// The brand is the person's initials in a monogram.
		expect(html).toMatch(/<span class="ss-mono" aria-hidden="true">[A-Z]{1,2}<\/span>/);
	});

	it("draws every intro, work, services, quotes, resume and skills variant it offers", () => {
		for (const hero of variants.hero) {
			const { html } = renderTestPage({ ...sisi, design: { variants: { hero } } });
			expectSoundPage(html, "sisi");
			expect(html).toMatch(new RegExp(`class="ss-side"[^>]*data-variant="${hero}"`));
		}
		for (const work of variants.work) {
			const { html } = renderTestPage({ ...sisi, design: { variants: { work } } });
			expectSoundPage(html, "sisi");
			expect(html).toContain(`<ul class="ss-works" data-variant="${work}">`);
			expect(html).toContain('<a class="ss-work__link" href="/nadia/work/kopi-app"');
		}
		for (const services of variants.services)
			expect(renderTestPage({ ...sisi, design: { variants: { services } } }).html).toContain(
				`class="ss-services" data-variant="${services}"`,
			);
		for (const testimonials of variants.testimonials)
			expect(renderTestPage({ ...sisi, design: { variants: { testimonials } } }).html).toContain(
				`class="ss-quotes" data-variant="${testimonials}"`,
			);
		for (const experience of variants.experience) {
			const { html } = renderTestPage({ ...sisi, design: { variants: { experience } } }, { resume: fullTestResume() });
			expectSoundPage(html, "sisi");
			expect(html).toContain(`<ol class="pf-cvlist" data-variant="${experience}">`);
		}
		for (const skills of variants.skills) {
			const { html } = renderTestPage({ ...sisi, design: { variants: { skills } } }, { resume: fullTestResume() });
			expectSoundPage(html, "sisi");
			expect(html).toContain(`data-variant="${skills}"`);
		}
		// Every variant the theme offers has its own rules.
		for (const value of [...variants.hero, ...variants.work, "cards", "carousel", "timeline", "compact"])
			expect(SISI_CSS, value).toContain(`[data-variant="${value}"]`);
	});

	it("hides a photo the user hid, and keeps the intro whole without one", () => {
		const { html } = renderTestPage({
			...sisi,
			hero: { ...fullPortfolioData.hero, showPicture: false },
			design: { variants: { hero: "photo-left" } },
		});
		expectSoundPage(html, "sisi");
		expect(html).not.toMatch(/ss-photo|data-photo/);
		expect(html).toContain('ss-name"');
	});

	it("puts the work's whole story on its own page without the split, and reads right to left", () => {
		const work = renderTestPage(sisi, { resume: fullTestResume(), page: { kind: "work", workId: "w1" } }).html;
		expectSoundPage(work, "sisi");
		expect(work).toContain('class="pf-workpage"');
		expect(work).not.toContain("data-split");
		expect(work).not.toContain("ss-side");
		const { html: rtl, page } = renderTestPage(sisi, { resume: fullTestResume(), locale: "ar-SA" });
		expectSoundPage(rtl, "sisi");
		expect(rtl).toContain('class="ss-side"');
		// Arabic has no mono face: the small labels fall back to the body font, without letter spacing.
		expect(page.css).toContain('.pf[data-theme="sisi"]:dir(rtl){--ss-track:0;');
		// Sideways rules are logical, so the page mirrors without its own right-to-left layout.
		expect(SISI_CSS).not.toMatch(/(?:margin|padding)-(?:left|right)|[^-]left:|[^-]right:|text-align:(?:left|right)/);
	});

	it("starts light and teal in Inter, with mono labels, and keeps chosen colours", () => {
		const { view, page, html } = renderTestPage({ theme: "sisi", basics: { name: "Laras Kinanti" } }, { resume: null });
		expectSoundPage(html, "sisi");
		expect(view.design.accent).toBe("#0F766E");
		expect(page.scheme).toBe("light");
		expect(view.design.effect.id).toBe("fade-up");
		expect(view.design.fonts).toMatchObject({ heading: "Inter", body: "Inter" });
		expect(page.css).toContain('font-family:"Inter";font-weight:600');
		expect(page.preloadFont).toBe(getWebFont("Inter")?.files["600"]);
		expect(page.themeColors).toEqual({ light: "#F8F8F6", dark: "#0B0D11" });
		const chosen = renderTestPage({ theme: "sisi", design: { accent: { source: "custom", color: "#e11d48" } } });
		expect(chosen.view.design.accent).toBe("#E11D48");
	});

	it("keeps its grey labels readable on the panel, the cards and every accent's soft tint", () => {
		const accents = ["#0F766E", ...Object.values(PORTFOLIO_ACCENTS).map((accent) => accent.color)];
		for (const mode of ["light", "dark"] as const) {
			const { bg, surface, muted } = SISI_PALETTE[mode];
			for (const base of [bg, surface]) {
				expect(contrastRatio(muted, base), mode).toBeGreaterThanOrEqual(4.5);
				expect(contrastRatio(muted, mixColors(muted, base, 0.12)), mode).toBeGreaterThanOrEqual(4.5);
			}
			for (const accent of accents)
				expect(
					contrastRatio(muted, mixColors(accent, bg, ACCENT_SOFT_AMOUNT)),
					`${mode} ${accent}`,
				).toBeGreaterThanOrEqual(4.5);
		}
	});

	it("keeps to the contract: scoped rules, tokens for corners and colours, nothing on the header, no script", () => {
		for (const line of SISI_CSS.trim().split("\n").filter(Boolean))
			expect(line, line.slice(0, 80)).toMatch(/^(?:\.pf\[data-theme="sisi"\]|@media|@container|@keyframes ss-|\}$)/);
		expect(SISI_CSS).not.toMatch(/#[0-9a-f]{3,8}\b/i);
		for (const [, value] of SISI_CSS.matchAll(/border-radius:([^;}]+)/g))
			expect(value, value).toMatch(
				/^(?:var\(--pf-radius(?:-xs|-sm|-lg|-ctl)?\)|calc\(var\(--pf-radius\) \* [\d.]+\)|50%|0)$/,
			);
		// The radius tokens are set once, with the schema's radius as the base.
		expect(SISI_CSS).toContain(`--pf-radius:${PORTFOLIO_THEME_INFO.sisi.radius}px;`);
		// A filter or transform on the header would trap the phone menu.
		expect(SISI_CSS).not.toMatch(/\.ss-head\{[^}]*(?:backdrop-filter|filter|transform|will-change|contain)/);
		expect(SISI_CSS).not.toMatch(/\.pf\[data-theme="sisi"\]\{[^}]*overflow/);
		expect(SISI_CSS).toContain("@media (prefers-reduced-motion:reduce)");
		expect(SISI_CSS).toContain("@media print");
		expect(SISI_CSS).not.toMatch(/content:"[^"]+"(?!\/|;content)/);
		const still = { hero: { ...fullPortfolioData.hero, effect: { id: "none" } } } as const;
		expect(renderTestPage({ ...sisi, ...still }).page.script).toBe(
			renderTestPage({ ...fullPortfolioData, ...still, theme: "lugas" }).page.script,
		);
	});
});
