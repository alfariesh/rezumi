// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";
import { prerenderedPages, renderPage } from "./prerender";

beforeEach(() => {
	vi.stubGlobal("__APP_VERSION__", "test");
});
afterEach(() => {
	vi.unstubAllGlobals();
});

// Links inside the page, leaving out the footer's language list (each link there names its language with hreflang).
const hrefs = (html: string) =>
	[...html.matchAll(/<a\b[^>]*>/g)]
		.filter(([tag]) => !/\shreflang=/i.test(tag))
		.flatMap(([tag]) => tag.match(/\shref="([^"#][^"]*)"/)?.[1] ?? []);
const marketingPaths = new Set(["/", "/portfolio", "/resume-templates", "/ats-checker"]);

// Production: plans and portfolios open to everyone.
const open = { billingEnabled: true, portfolioEnabled: true };

describe("prerendered marketing pages", () => {
	it.each(prerenderedPages)("links %s in German only to the German marketing pages", async (name) => {
		const { html } = await renderPage(name, "de-DE", open);
		const links = hrefs(html);

		// Every link to a marketing page carries /de; links elsewhere (sign-up, docs, legal) keep their address.
		expect(links.filter((href) => marketingPaths.has(href.split("?")[0] ?? href))).toEqual([]);
		if (name !== "ats-checker") expect(links.some((href) => /^\/de(\/|$)/.test(href))).toBe(true);
	});

	it("shows each language's own sample person in the hero", async () => {
		const german = await renderPage("home", "de-DE", open);
		expect(german.html).toContain("Lena Hoffmann");
		expect(german.html).toContain("Produktdesignerin · München");
		const english = await renderPage("home", "en-US", open);
		expect(english.html).toContain("Alex Bennett");
		for (const { html } of [german, english]) expect(html).not.toMatch(/Jakarta|Nusantara|Kopi Kita/);
	});

	it("links the English pages at their plain addresses", async () => {
		const { html } = await renderPage("home", "en-US", open);
		expect(hrefs(html)).toContain("/resume-templates");
		expect(hrefs(html)).not.toContain("/en/resume-templates");
	});

	it("sells the plans in the first response while they are open", async () => {
		const { html } = await renderPage("home", "en-US", open);
		expect(html).not.toMatch(/coming soon/i);
		expect(hrefs(html)).toContain("/portfolio");
	});

	it("answers what the portfolio builder is, does and costs before any script runs", async () => {
		const { html, title } = await renderPage("portfolio", "en-US", open);
		const text = html.replaceAll(/<script[\s\S]*?<\/script>/g, "").replaceAll(/<[^>]+>/g, " ");
		expect(title).toBe("Free portfolio website builder | Rezumi");
		expect(html.match(/<h1\b/g)).toHaveLength(1);
		expect(text).toContain("Rezumi is a free portfolio website builder");
		for (const { name } of portfolioThemeLineup) expect(html).toContain(`alt="${name} portfolio theme preview"`);
		expect(text).toMatch(new RegExp(`Portfolio themes\\s+2\\s+${portfolioThemeLineup.length}`));
		expect(text).toMatch(/Works\s+6\s+50/);
		expect(text).toContain("$4.99");

		// The structured answers are the ones on the page.
		const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
		expect(data["@type"]).toBe("FAQPage");
		expect(data.mainEntity.length).toBeGreaterThan(4);
		const plain = (value: string) => value.replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
		for (const item of data.mainEntity) {
			expect(plain(text)).toContain(item.name);
			expect(plain(text)).toContain(item.acceptedAnswer.text);
		}
	});

	it("shows Rupiah on the Indonesian portfolio page and names no plan while there are none", async () => {
		expect((await renderPage("portfolio", "id-ID", open)).html).toContain("29.000");
		const { html } = await renderPage("portfolio", "en-US", { billingEnabled: false, portfolioEnabled: true });
		expect(html).not.toContain("<table");
	});
});
