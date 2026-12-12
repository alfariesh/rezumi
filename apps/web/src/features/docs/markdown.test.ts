import { describe, expect, it } from "vite-plus/test";
import { docsMarkdownPath, mdxToMarkdown } from "./markdown";

const site = {
	slugs: new Set(["getting-started", "guides/editor-overview"]),
	redirects: { "guides/old": "guides/editor-overview" },
};
const convert = (body: string) =>
	mdxToMarkdown(
		`---\ntitle: "T"\ndescription: "D"\n---\n\n${body}`,
		{ title: "T", description: "D" },
		site,
		"https://rezumi.app",
	);

describe("docs as Markdown", () => {
	it("puts each copy beside its page, the introduction at /docs/index.md", () => {
		expect(docsMarkdownPath("getting-started")).toBe("/docs/index.md");
		expect(docsMarkdownPath("guides/editor-overview")).toBe("/docs/guides/editor-overview.md");
	});

	it("starts with the title and description, without the front matter", () => {
		expect(convert("Body.")).toBe("# T\n\n> D\n\nBody.\n");
	});

	it("numbers steps and keeps their content out of code blocks", () => {
		expect(
			convert(
				'<Steps>\n  <Step title="Open">\n    Go to the page.\n\n    - a list\n  </Step>\n  <Step title="Save">\n    Done.\n  </Step>\n</Steps>',
			),
		).toBe("# T\n\n> D\n\n**1. Open**\n\nGo to the page.\n\n- a list\n\n**2. Save**\n\nDone.\n");
	});

	it("writes callouts as quotes and pictures as their descriptions", () => {
		expect(convert("<Note>\n  Keep it short.\n</Note>\n\n<Tip>One line.</Tip>")).toContain(
			"> **Note:** Keep it short.\n\n> **Tip:** One line.",
		);
		expect(
			convert('<Frame caption="c">\n  <img\n    src="/images/a.webp"\n    alt="The editor"\n  />\n</Frame>'),
		).toContain("*Screenshot: The editor*");
	});

	it("turns cards into links and makes every link a full address", () => {
		const text = convert(
			'<CardGroup>\n  <Card title="Editor" href="/guides/old">\n    The panels.\n  </Card>\n</CardGroup>\n\nSee [the start](/getting-started), [the app](https://rezumi.app/dashboard) and [elsewhere](https://example.com).',
		);
		expect(text).toContain("- [Editor](https://rezumi.app/docs/guides/editor-overview)\n  The panels.");
		expect(text).toContain("[the start](https://rezumi.app/docs)");
		expect(text).toContain("[the app](https://rezumi.app/dashboard)");
		expect(text).toContain("[elsewhere](https://example.com)");
	});

	it("leaves code blocks exactly as written", () => {
		expect(convert("```tsx\n<Note>not a callout</Note>\n```")).toContain("```tsx\n<Note>not a callout</Note>\n```");
	});
});
