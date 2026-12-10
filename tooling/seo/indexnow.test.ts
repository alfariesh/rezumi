import { describe, expect, it } from "vite-plus/test";
import { INDEXNOW_KEY, indexNowBody, urlsToSubmit } from "./indexnow";

const sitemap = `<urlset>
  <url>
    <loc>https://rezumi.app/</loc>
    <xhtml:link rel="alternate" hreflang="de" href="https://rezumi.app/de"/>
  </url>
  <url><loc>https://rezumi.app/de</loc></url>
  <url><loc>https://rezumi.app/docs</loc></url>
</urlset>`;

describe("urlsToSubmit", () => {
	it("sends only changed pages the sitemap lists, once each", () => {
		expect(urlsToSubmit(["/de", "/de", "/zu", "/docs"], sitemap, "https://rezumi.app")).toEqual([
			"https://rezumi.app/de",
			"https://rezumi.app/docs",
		]);
	});

	it("doesn't take an alternate link for a listed page", () => {
		expect(urlsToSubmit(["/fr"], sitemap.replace('/de"', '/fr"'), "https://rezumi.app")).toEqual([]);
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
