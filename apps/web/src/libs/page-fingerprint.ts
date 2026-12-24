import { createHash } from "node:crypto";

type PageContent = { title: string; description: string; html: string };

/** Marks how the fingerprint was made. Change it with the recipe below, so a deploy doesn't read every page as edited. */
const SCHEME = "main";

/**
 * A short mark of what a page tells its reader, for the sitemap's `<lastmod>` (tooling/seo/page-dates.ts): the title,
 * the description, and the words, link targets and picture descriptions of its `<main>`. The header, the footer, class
 * names and generated ids are left out: a new link in the header or a restyle once redated 2,180 of 2,235 pages, and
 * dates that move without the content moving teach search engines to ignore them.
 */
export function pageFingerprint(page: PageContent) {
	const main = /<main\b[\s\S]*<\/main>/.exec(page.html)?.[0] ?? page.html;
	const content = main
		.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, " ")
		.replace(/<[^>]*>/g, (tag) => ` ${[...tag.matchAll(/\s(?:href|alt)="[^"]*"/g)].map(([kept]) => kept).join("")} `)
		.replace(/\s+/g, " ");
	const hash = createHash("sha256").update(`${page.title}\n${page.description}\n${content}`).digest("hex");
	return `${SCHEME}:${hash.slice(0, 16)}`;
}
