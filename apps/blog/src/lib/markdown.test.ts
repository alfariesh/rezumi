import { describe, expect, it } from "vite-plus/test";
import { articleMarkdown, llmsTxt, portableTextToMarkdown } from "./markdown";

const block = (style: string, text: string, extra: Record<string, unknown> = {}) => ({
	_type: "block",
	style,
	markDefs: [],
	children: [{ _type: "span", text, marks: [] }],
	...extra,
});

describe("portableTextToMarkdown", () => {
	it("renders headings, paragraphs, lists and quotes", () => {
		const markdown = portableTextToMarkdown([
			block("normal", "Intro."),
			block("h2", "Steps"),
			block("normal", "First", { listItem: "number", level: 1 }),
			block("normal", "Second", { listItem: "number", level: 1 }),
			block("normal", "Point", { listItem: "bullet", level: 2 }),
			block("blockquote", "Check the file."),
		]);
		expect(markdown).toBe("Intro.\n\n## Steps\n\n1. First\n2. Second\n  - Point\n\n> Check the file.\n");
	});

	it("keeps links and decorators, escapes Markdown characters", () => {
		const markdown = portableTextToMarkdown([
			{
				_type: "block",
				style: "normal",
				markDefs: [{ _key: "l1", _type: "link", href: "https://rezumi.app/ats-checker" }],
				children: [
					{ _type: "span", text: "Use the ", marks: [] },
					{ _type: "span", text: "ATS checker", marks: ["l1", "strong"] },
					{ _type: "span", text: " on *your* file", marks: [] },
				],
			},
		]);
		expect(markdown).toBe("Use the [**ATS checker**](https://rezumi.app/ats-checker) on \\*your\\* file\n");
	});

	it("drops blocks it cannot express", () => {
		expect(portableTextToMarkdown([{ _type: "embed", url: "x" }, block("normal", "Text")])).toBe("Text\n");
	});
});

describe("articleMarkdown", () => {
	it("leads with the title, summary and facts", () => {
		const markdown = articleMarkdown({
			title: "DOCX vs PDF",
			excerpt: "Which format to send.",
			url: "https://blog.rezumi.app/ats-resume-docx-vs-pdf",
			locale: "en",
			publishedAt: new Date("2026-11-21T03:58:17Z"),
			updatedAt: new Date("2026-11-22T10:00:00Z"),
			authors: ["Rezumi Team"],
			body: [block("normal", "Body.")],
		});
		expect(markdown).toBe(
			"# DOCX vs PDF\n\n> Which format to send.\n\nSource: https://blog.rezumi.app/ats-resume-docx-vs-pdf\nLanguage: en\nAuthor: Rezumi Team\nPublished: 2026-11-21\nUpdated: 2026-11-22\n\nBody.\n",
		);
	});
});

describe("llmsTxt", () => {
	it("lists articles by language and skips empty languages", () => {
		const text = llmsTxt({
			title: "Rezumi Blog",
			summary: "Advice.",
			about: "About.",
			sections: [
				{ heading: "English", links: [{ title: "A", url: "https://blog.rezumi.app/a.md", description: "First." }] },
				{ heading: "Bahasa Indonesia", links: [] },
			],
		});
		expect(text).toBe(
			"# Rezumi Blog\n\n> Advice.\n\nAbout.\n\n## English\n\n- [A](https://blog.rezumi.app/a.md): First.\n",
		);
	});
});
