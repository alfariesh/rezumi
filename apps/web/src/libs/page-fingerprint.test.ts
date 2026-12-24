import { describe, expect, it } from "vite-plus/test";
import { pageFingerprint } from "./page-fingerprint";

const page = (html: string, meta = { title: "Templates", description: "Pick one." }) => ({ ...meta, html });
const main = '<main id="main-content"><h1>Meridian</h1><p>One column</p><a href="/docs">Docs</a></main>';

describe("pageFingerprint", () => {
	it("stays the same when only the header, footer, styling or generated ids change", () => {
		const before = pageFingerprint(page(`<header><a href="/x">X</a></header>${main}<footer>v1</footer>`));
		const after = pageFingerprint(
			page(
				`<header><a href="/x">X</a><a href="/blog">Blog</a></header>${main
					.replace("<h1>", '<h1 class="text-5xl" id="_R_4_">')
					.replace("One column", "One<!-- --> column")}<footer>v2</footer>`,
			),
		);
		expect(after.replace(/^main:/, "")).toMatch(/^[0-9a-f]{16}$/);
		expect(pageFingerprint(page(`<header></header>${main}`))).toBe(before);
		expect(after).toBe(before);
	});

	it("changes with the words, a link, a picture's description, the title or the description", () => {
		const before = pageFingerprint(page(main));
		const changed = [
			page(main.replace("One column", "Two columns")),
			page(main.replace("/docs", "/docs/guides")),
			page(main.replace("<h1>", '<img src="/a.webp" alt="The sample"><h1>')),
			page(main, { title: "Resume templates", description: "Pick one." }),
			page(main, { title: "Templates", description: "Pick any." }),
		];
		for (const version of changed) expect(pageFingerprint(version)).not.toBe(before);
	});

	it("reads the whole page when it has no main content", () => {
		expect(pageFingerprint(page("<p>One</p>"))).not.toBe(pageFingerprint(page("<p>Two</p>")));
	});
});
