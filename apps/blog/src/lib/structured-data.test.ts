import { describe, expect, it } from "vite-plus/test";
import { blogStructuredData, isTeamByline, organization } from "./structured-data";

const article = {
	pageType: "article",
	canonical: "https://blog.rezumi.app/free-ats-resume-checker",
	title: "Free ATS resume checker | Rezumi Blog",
	pageTitle: "Free ATS resume checker",
	description: "Read your PDF results.",
	image: "https://blog.rezumi.app/og/en.png",
	locale: "en",
	articleMeta: {
		publishedTime: "2026-11-21T03:58:08.512Z",
		modifiedTime: "2026-11-22T00:00:00.000Z",
		author: "Rezumi Team",
	},
};

type Graph = { "@graph": Record<string, unknown>[] };
const nodes = (data: Record<string, unknown>) => (data as Graph)["@graph"];
const byType = (data: Record<string, unknown>, type: string) => nodes(data).find((node) => node["@type"] === type);

describe("blogStructuredData", () => {
	it("credits the team as the Rezumi Organization the app describes", () => {
		const posting = byType(blogStructuredData(article, "Rezumi Blog"), "BlogPosting");
		expect(posting?.author).toEqual({ "@id": "https://rezumi.app/#organization" });
		expect(posting?.publisher).toEqual({ "@id": "https://rezumi.app/#organization" });
		expect(posting?.inLanguage).toBe("en");
		expect(posting?.headline).toBe("Free ATS resume checker");
		expect(posting?.dateModified).toBe("2026-11-22T00:00:00.000Z");
		expect(byType(blogStructuredData(article, "Rezumi Blog"), "Organization")).toEqual(organization);
	});

	it("keeps a named writer as a Person", () => {
		const page = { ...article, articleMeta: { ...article.articleMeta, author: "Nadia Putri, Rezumi Team" } };
		const posting = byType(blogStructuredData(page, "Rezumi Blog"), "BlogPosting");
		expect(posting?.author).toEqual([
			{ "@type": "Person", name: "Nadia Putri" },
			{ "@id": "https://rezumi.app/#organization" },
		]);
	});

	it("describes other pages as the blog's WebSite, published by Rezumi", () => {
		const data = blogStructuredData({ ...article, pageType: "website", locale: "id" }, "Rezumi Blog");
		expect(byType(data, "BlogPosting")).toBeUndefined();
		expect(byType(data, "WebSite")).toMatchObject({
			"@id": "https://blog.rezumi.app/#website",
			url: "https://blog.rezumi.app/",
			inLanguage: "id",
			publisher: { "@id": "https://rezumi.app/#organization" },
		});
	});

	it("recognises team bylines in either language", () => {
		expect(isTeamByline("Rezumi Team")).toBe(true);
		expect(isTeamByline("Tim Rezumi")).toBe(true);
		expect(isTeamByline("Nadia Putri")).toBe(false);
	});
});
