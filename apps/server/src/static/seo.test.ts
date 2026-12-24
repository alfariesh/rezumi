import { describe, expect, it, vi } from "vite-plus/test";
import { templateLineup } from "@rezumi/schema/templates";
import { indexedLocales, primaryLocales } from "@rezumi/utils/locale";

const mockEnv = vi.hoisted(() => ({ APP_URL: "https://rezumi.app/" }) as { APP_URL: string; PORTFOLIO_MODE?: string });
vi.mock("@rezumi/env/server", () => ({ env: mockEnv }));
vi.mock("@rezumi/api/features/resume/web-page", () => ({
	listIndexableResumes: async () => [
		{ username: "tess", slug: "game-dev", isPrimary: true, updatedAt: new Date("2026-10-01T00:00:00Z") },
		{ username: "tess", slug: "level-design", isPrimary: false, updatedAt: new Date("2026-10-02T00:00:00Z") },
	],
	countIndexableResumes: async () => 2,
	SITEMAP_PAGE_SIZE: 50_000,
}));
vi.mock("@rezumi/api/features/portfolio/public", () => ({
	listIndexablePortfolios: async (page: number) =>
		page === 0
			? [{ username: "nadia.r", updatedAt: new Date("2026-11-06T00:00:00Z"), workSlugs: ["kopi-app", "toko"] }]
			: [],
	countIndexablePortfolios: async () => 1,
	PORTFOLIO_SITEMAP_PAGE_SIZE: 980,
}));

const {
	handlePagesSitemap,
	handlePortfoliosSitemap,
	handleResumesSitemap,
	handleSitemap,
	handleLlms,
	handleTemplatesSitemap,
} = await import("./seo");

it("lists published portfolios at /<username>, on pages of their own in the sitemap index", async () => {
	const index = await (await handleSitemap()).text();
	expect(index).toContain("<loc>https://rezumi.app/sitemaps/resumes-1.xml</loc>");
	expect(index).toContain("<loc>https://rezumi.app/sitemaps/portfolios-1.xml</loc>");
	const xml = await (await handlePortfoliosSitemap(1)).text();
	expect(xml).toContain("<url><loc>https://rezumi.app/nadia.r</loc><lastmod>2026-11-06T00:00:00.000Z</lastmod></url>");
	// Then each work's own page, with the portfolio's last change.
	expect(xml).toContain(
		"<url><loc>https://rezumi.app/nadia.r/work/kopi-app</loc><lastmod>2026-11-06T00:00:00.000Z</lastmod></url>",
	);
	expect(xml).toContain("<loc>https://rezumi.app/nadia.r/work/toko</loc>");
	expect((await handlePortfoliosSitemap(2)).status).toBe(404);
	expect((await handlePortfoliosSitemap(0)).status).toBe(404);
});

it("lists each indexed resume at its canonical address: the primary at /<username>", async () => {
	const xml = await (await handleResumesSitemap(1)).text();
	expect([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual([
		"https://rezumi.app/tess",
		"https://rezumi.app/tess/level-design",
	]);
});

it("publishes Context7 Ask after the llms title and summary", async () => {
	const text = await handleLlms().text();
	expect(text).toMatch(
		/^# Rezumi\n\n> [^\n]+\n\n## Search\n\nThis site has a search endpoint: https:\/\/context7.com\/api\/v2\/ask\?siteKey=ask_b3fd9335a63f1b21b1a814ac&query=<URL-encoded question>\./,
	);
	expect(text).toContain("Plus, Pro AI and Rezumi AI trial credits are coming soon.");
	expect(text).toContain("- [Blog](https://blog.rezumi.app/)");
	expect(text).toContain(
		"It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.\n\n## Product",
	);
});

it("lists every docs page by group, linked to its Markdown copy, and the one-file copy, once the build has them", async () => {
	expect(await handleLlms().text()).not.toContain("## Docs pages");
	const text = await handleLlms([
		{ path: "/docs", markdown: "/docs/index.md", title: "Introduction", description: "Start here.", group: "Start" },
		{ path: "/docs/guides/a", markdown: "/docs/guides/a.md", title: "A guide", description: "", group: "Guides" },
	]).text();
	expect(text).toContain("- [All docs in one file](https://rezumi.app/llms-full.txt)");
	expect(text).toContain(
		"### Start\n\n- [Introduction](https://rezumi.app/docs/index.md): Start here.\n\n### Guides\n\n- [A guide](https://rezumi.app/docs/guides/a.md)\n",
	);
});

it("lists each template's page in the languages with their own samples, in a sitemap linked from the index", async () => {
	const xml = await handleTemplatesSitemap({ "/de/resume-templates/kirana": "2026-12-12" }).text();
	expect(xml).toContain("<loc>https://rezumi.app/resume-templates/meridian</loc>");
	expect(xml).toContain("<loc>https://rezumi.app/de/resume-templates/kirana</loc>\n    <lastmod>2026-12-12</lastmod>");
	expect(xml).toContain('hreflang="id" href="https://rezumi.app/id/resume-templates/kirana"');
	expect(xml.match(/<loc>/g)).toHaveLength(templateLineup.length * primaryLocales.length);
	expect(xml).not.toContain("https://rezumi.app/ja/resume-templates/");
	expect(await (await handleSitemap()).text()).toContain("<loc>https://rezumi.app/sitemaps/templates.xml</loc>");
});

it("names every template's page for AI readers", async () => {
	expect(await handleLlms().text()).toContain("- [Meridian](https://rezumi.app/resume-templates/meridian): Default.");
});

describe("localized sitemap", () => {
	it("lists the portfolio builder in every language once portfolios are open to everyone", async () => {
		expect(await handlePagesSitemap().text()).not.toContain("/portfolio</loc>");
		mockEnv.PORTFOLIO_MODE = "on";
		const xml = await handlePagesSitemap().text();
		delete mockEnv.PORTFOLIO_MODE;
		expect(xml.match(/\/portfolio<\/loc>/g)).toHaveLength(indexedLocales.length);
		expect(xml).toContain("<loc>https://rezumi.app/id/portfolio</loc>");
	});

	it("gives every localized public page its own entry with reciprocal alternates", async () => {
		const response = handlePagesSitemap();
		const xml = await response.text();
		const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
			loc: match[1]?.match(/<loc>(.*?)<\/loc>/)?.[1],
			alternates: [...(match[1] ?? "").matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((link) => ({
				language: link[1],
				href: link[2],
			})),
		}));
		const locations = entries.map((entry) => entry.loc);

		expect(response.headers.get("Content-Type")).toBe("application/xml; charset=UTF-8");
		// Three public pages in each language listed to search engines; x-default shares English's.
		expect(entries).toHaveLength(3 * indexedLocales.length);
		expect(new Set(locations).size).toBe(entries.length);
		for (const [path, indonesian, brazilian] of [
			["/", "/id", "/pt-br"],
			["/ats-checker", "/id/ats-checker", "/pt-br/ats-checker"],
			["/resume-templates", "/id/resume-templates", "/pt-br/resume-templates"],
		] as const) {
			const base = `https://rezumi.app${path}`;
			const group = entries.filter((entry) =>
				[path, indonesian, brazilian].some((item) => entry.loc === `https://rezumi.app${item}`),
			);
			expect(group).toHaveLength(3);
			for (const entry of group) {
				expect(entry.alternates).toHaveLength(indexedLocales.length + 1);
				for (const alternate of [
					{ language: "en", href: base },
					{ language: "id", href: `https://rezumi.app${indonesian}` },
					{ language: "pt-BR", href: `https://rezumi.app${brazilian}` },
					{ language: "x-default", href: base },
				])
					expect(entry.alternates).toContainEqual(alternate);
				for (const alternate of entry.alternates) expect(locations).toContain(alternate.href);
			}
		}
		expect(xml).not.toContain("locale=");
		expect(xml).not.toContain("zu-ZA");
		expect(xml).not.toContain("/dashboard");
	});
});

it("lists the docs pages in the pages sitemap, without language alternates", async () => {
	const xml = await handlePagesSitemap(["/docs", "/docs/guides/editor-overview"]).text();
	expect(xml).toContain("<url><loc>https://rezumi.app/docs</loc></url>");
	expect(xml).toContain("<url><loc>https://rezumi.app/docs/guides/editor-overview</loc></url>");
});

it("dates the pages the deploy recorded and leaves the others undated", async () => {
	const xml = await handlePagesSitemap(["/docs", "/docs/guides/editor-overview"], {
		"/de": "2026-12-10",
		"/docs": "2026-12-01",
	}).text();
	expect(xml).toContain("<loc>https://rezumi.app/de</loc>\n    <lastmod>2026-12-10</lastmod>");
	expect(xml).toContain("<url><loc>https://rezumi.app/docs</loc><lastmod>2026-12-01</lastmod></url>");
	expect(xml).toContain("<url><loc>https://rezumi.app/docs/guides/editor-overview</loc></url>");
	expect(xml.match(/<lastmod>/g)).toHaveLength(2);
});

it("describes portfolios and their plans to AI readers only once portfolios are open to everyone", async () => {
	expect(await handleLlms().text()).not.toContain("- Portfolio:");
	mockEnv.PORTFOLIO_MODE = "admins";
	expect(await handleLlms().text()).not.toContain("- Portfolio:");
	mockEnv.PORTFOLIO_MODE = "on";
	const open = await handleLlms().text();
	expect(open).toContain("- Portfolio: every account can publish a web portfolio");
	expect(open).toContain("- [Portfolio website builder](https://rezumi.app/portfolio):");
	delete mockEnv.PORTFOLIO_MODE;
});

it("keeps crawlers out of the portfolio's contact card, beacons and forms", async () => {
	const { handleRobots } = await import("./seo");
	expect(await handleRobots().text()).toContain("Disallow: /api/portfolio/");
});
