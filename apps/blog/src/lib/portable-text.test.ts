import { describe, expect, it } from "vite-plus/test";
import {
	anchorHeadings,
	blockText,
	linkPortfolioPage,
	plainText,
	readingMinutes,
	slugifyHeading,
} from "./portable-text";

const block = (text: string, style = "normal") => ({
	_type: "block",
	_key: text,
	style,
	children: [{ _type: "span", text }],
});

describe("plain text", () => {
	it("joins a block's spans and skips non-text blocks", () => {
		const body = [
			{
				_type: "block",
				style: "normal",
				children: [
					{ _type: "span", text: "Hello " },
					{ _type: "span", text: "there" },
				],
			},
			{ _type: "image", asset: { _ref: "x" } },
			block("Second"),
		];
		expect(blockText(body[0])).toBe("Hello there");
		expect(plainText(body)).toBe("Hello there\nSecond");
		expect(plainText(undefined)).toBe("");
	});

	it("estimates reading time, never below a minute", () => {
		expect(readingMinutes([])).toBe(1);
		expect(readingMinutes([block(Array.from({ length: 660 }, () => "word").join(" "))])).toBe(3);
	});

	it("counts characters in Japanese, which has no spaces between words", () => {
		expect(readingMinutes([block("就活のポートフォリオ".repeat(150))])).toBe(3);
		expect(readingMinutes([block("RezumiでPDFを作る。")])).toBe(1);
	});
});

describe("heading anchors", () => {
	it("slugifies text to ASCII words", () => {
		expect(slugifyHeading("What a useful check measures")).toBe("what-a-useful-check-measures");
		expect(slugifyHeading("Café & CV: résumé!")).toBe("cafe-cv-resume");
		expect(slugifyHeading("Đặt link portfolio ở đâu?")).toBe("dat-link-portfolio-o-dau");
	});

	it("keeps other scripts, so a Japanese heading has an address of its own", () => {
		expect(slugifyHeading("ポートフォリオとは？ 就活での意味")).toBe("ポートフォリオとは-就活での意味");
	});

	it("anchors h2 and h3 blocks with unique ids and leaves the rest untouched", () => {
		const body = [
			block("Intro"),
			block("Skills", "h2"),
			block("Skills", "h2"),
			block("Skills 2", "h3"),
			block("", "h2"),
		];
		const { headings, blocks } = anchorHeadings(body);
		expect(headings).toEqual([
			{ id: "skills", text: "Skills", level: 2 },
			{ id: "skills-2", text: "Skills", level: 2 },
			{ id: "skills-2-2", text: "Skills 2", level: 3 },
			{ id: "section", text: "", level: 2 },
		]);
		expect(blocks[0]).toBe(body[0]);
		expect(blocks[1]).toMatchObject({ anchor: "skills", style: "h2" });
		expect(body[1]).not.toHaveProperty("anchor");
	});
});

describe("linkPortfolioPage", () => {
	const linked = (href: string) => ({ ...block("A portfolio"), markDefs: [{ _key: "a", _type: "link", href }] });
	const hrefs = (href: string) => linkPortfolioPage([linked(href)]).map((item) => item.markDefs[0]?.href);

	it("sends links to the homepage's portfolio section to the portfolio builder's page, in the same language", () => {
		expect(hrefs("https://rezumi.app/#portfolio")).toEqual(["https://rezumi.app/portfolio"]);
		expect(hrefs("https://rezumi.app/id#portfolio")).toEqual(["https://rezumi.app/id/portfolio"]);
		expect(hrefs("https://rezumi.app/pt-br#portfolio")).toEqual(["https://rezumi.app/pt-br/portfolio"]);
	});

	it("leaves every other link and block alone", () => {
		for (const href of ["https://rezumi.app/#pricing", "https://example.com/#portfolio", "#portfolio"])
			expect(hrefs(href)).toEqual([href]);
		const picture = { _type: "image" };
		expect(linkPortfolioPage([picture])[0]).toBe(picture);
	});
});
