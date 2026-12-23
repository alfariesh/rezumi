import { describe, expect, it } from "vite-plus/test";
import { newestDate, renderSitemap, renderSitemapIndex } from "./sitemap";

const older = new Date("2026-11-21T03:58:00.000Z");
const newer = new Date("2026-12-14T08:00:00.000Z");

describe("renderSitemap", () => {
	it("lists every language of a page and links them to each other", () => {
		const xml = renderSitemap([
			{
				en: { url: "https://blog.rezumi.app/", lastModified: older },
				id: { url: "https://blog.rezumi.app/id", lastModified: newer },
			},
		]);
		expect(xml.match(/<url>/g)).toHaveLength(2);
		expect(xml).toContain("<loc>https://blog.rezumi.app/id</loc>\n\t\t<lastmod>2026-12-14T08:00:00.000Z</lastmod>");
		expect(xml.match(/hreflang="id" href="https:\/\/blog\.rezumi\.app\/id"/g)).toHaveLength(2);
		expect(xml.match(/hreflang="x-default" href="https:\/\/blog\.rezumi\.app\/"/g)).toHaveLength(2);
	});

	it("points x-default at the only language a topic exists in", () => {
		const url = "https://blog.rezumi.app/id/category/surat-lamaran";
		const xml = renderSitemap([{ id: { url, lastModified: newer } }]);
		expect(xml).toContain(`hreflang="x-default" href="${url}"`);
		expect(xml).not.toContain('hreflang="en"');
	});

	it("skips a page no language has articles for", () => {
		expect(renderSitemap([{}])).not.toContain("<url>");
	});
});

describe("renderSitemapIndex", () => {
	it("escapes addresses and leaves out an unknown date", () => {
		const xml = renderSitemapIndex([
			{ url: "https://blog.rezumi.app/sitemap-posts.xml", lastModified: older },
			{ url: "https://blog.rezumi.app/a?b=1&c=2", lastModified: null },
		]);
		expect(xml).toContain("<lastmod>2026-11-21T03:58:00.000Z</lastmod>");
		expect(xml.match(/<lastmod>/g)).toHaveLength(1);
		expect(xml).toContain("a?b=1&amp;c=2");
	});
});

describe("newestDate", () => {
	it("is the latest date across pages and languages", () => {
		const page = (lastModified: Date) => ({ en: { url: "https://blog.rezumi.app/", lastModified } });
		expect(newestDate([page(older), page(newer)])).toEqual(newer);
		expect(newestDate([{}])).toBeNull();
	});
});
