// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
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
const marketingPaths = new Set(["/", "/resume-templates", "/ats-checker"]);

describe("prerendered marketing pages", () => {
	it.each(prerenderedPages)("links %s in German only to the German marketing pages", async (name) => {
		const { html } = await renderPage(name, "de-DE", { portfolioEnabled: true });
		const links = hrefs(html);

		// Every link to a marketing page carries /de; links elsewhere (sign-up, docs, legal) keep their address.
		expect(links.filter((href) => marketingPaths.has(href.split("?")[0] ?? href))).toEqual([]);
		if (name !== "ats-checker") expect(links.some((href) => /^\/de(\/|$)/.test(href))).toBe(true);
	});

	it("shows each language's own sample person in the hero", async () => {
		const german = await renderPage("home", "de-DE", { portfolioEnabled: true });
		expect(german.html).toContain("Lena Hoffmann");
		expect(german.html).toContain("Produktdesignerin · München");
		const english = await renderPage("home", "en-US", { portfolioEnabled: true });
		expect(english.html).toContain("Alex Bennett");
		for (const { html } of [german, english]) expect(html).not.toMatch(/Jakarta|Nusantara|Kopi Kita/);
	});

	it("links the English pages at their plain addresses", async () => {
		const { html } = await renderPage("home", "en-US", { portfolioEnabled: true });
		expect(hrefs(html)).toContain("/resume-templates");
		expect(hrefs(html)).not.toContain("/en/resume-templates");
	});
});
