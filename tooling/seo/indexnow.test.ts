import { describe, expect, it } from "vite-plus/test";
import { INDEXNOW_KEY, indexNowBody, ownSitemaps, urlsToSubmit } from "./indexnow";

const sitemap = `<urlset>
  <url>
    <loc>https://rezumi.app/</loc>
    <xhtml:link rel="alternate" hreflang="de" href="https://rezumi.app/de"/>
  </url>
  <url><loc>https://rezumi.app/de</loc></url>
  <url><loc>https://rezumi.app/docs</loc></url>
</urlset>`;

const templates = "<urlset><url><loc>https://rezumi.app/resume-templates/atlas</loc></url></urlset>";

describe("ownSitemaps", () => {
	it("follows every sitemap in the index except members' resumes and portfolios", () => {
		const names = ["pages", "templates", "guides", "resumes-1", "portfolios-12"];
		const index = names.map((name) => `<sitemap><loc>https://rezumi.app/sitemaps/${name}.xml</loc></sitemap>`);
		expect(ownSitemaps(`<sitemapindex>${index.join("")}</sitemapindex>`)).toEqual([
			"https://rezumi.app/sitemaps/pages.xml",
			"https://rezumi.app/sitemaps/templates.xml",
			"https://rezumi.app/sitemaps/guides.xml",
		]);
	});
});

describe("urlsToSubmit", () => {
	it("sends only changed pages a sitemap lists, once each", () => {
		expect(urlsToSubmit(["/de", "/de", "/zu", "/docs"], [sitemap], "https://rezumi.app")).toEqual([
			"https://rezumi.app/de",
			"https://rezumi.app/docs",
		]);
	});

	it("looks in every sitemap, so template pages are announced too", () => {
		const changed = ["/resume-templates/atlas", "/he/resume-templates/atlas", "/de"];
		expect(urlsToSubmit(changed, [sitemap, templates], "https://rezumi.app")).toEqual([
			"https://rezumi.app/resume-templates/atlas",
			"https://rezumi.app/de",
		]);
	});

	it("doesn't take an alternate link for a listed page", () => {
		expect(urlsToSubmit(["/fr"], [sitemap.replace('/de"', '/fr"')], "https://rezumi.app")).toEqual([]);
	});
});

it("points search engines at the key file on the site", () => {
	expect(indexNowBody(["https://rezumi.app/de"], "https://rezumi.app")).toEqual({
		host: "rezumi.app",
		key: INDEXNOW_KEY,
		keyLocation: `https://rezumi.app/${INDEXNOW_KEY}.txt`,
		urlList: ["https://rezumi.app/de"],
	});
});
