import { describe, expect, it } from "vite-plus/test";
import { changedUrls, INDEXNOW_KEY, indexNowBody } from "./indexnow";

describe("IndexNow", () => {
	it("announces the article, its language's home and feed", () => {
		expect(changedUrls({ slug: "free-ats-resume-checker", locale: "en" })).toEqual([
			"https://blog.rezumi.app/free-ats-resume-checker",
			"https://blog.rezumi.app/",
			"https://blog.rezumi.app/rss.xml",
		]);
		expect(changedUrls({ slug: "cek-cv-ats", locale: "id" })).toEqual([
			"https://blog.rezumi.app/id/cek-cv-ats",
			"https://blog.rezumi.app/id",
			"https://blog.rezumi.app/id/rss.xml",
		]);
	});

	it("skips records without a slug", () => {
		expect(changedUrls({ locale: "en" })).toEqual([]);
	});

	it("names the blog's host and its key file", () => {
		expect(indexNowBody(["https://blog.rezumi.app/"])).toEqual({
			host: "blog.rezumi.app",
			key: INDEXNOW_KEY,
			keyLocation: `https://blog.rezumi.app/${INDEXNOW_KEY}.txt`,
			urlList: ["https://blog.rezumi.app/"],
		});
	});
});
