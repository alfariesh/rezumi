/**
 * Plain Markdown copies of the docs pages, for AI assistants and other readers that prefer text to a web page. The
 * build (`vite.config.ts`) writes each page beside its address (`/docs/guides/x.md`, `/docs/index.md` for `/docs`) and
 * every page in one file, `/llms-full.txt`, which `/llms.txt` points to.
 *
 * The pages are MDX written for the hosted docs site (Mintlify), so its components become Markdown here: steps turn into
 * numbered bold lines, callouts into quotes, cards into links, and pictures into their descriptions. Links become full
 * addresses, so a copy read on its own still leads to the right page.
 */
import type { DocsSite } from "./build";
import { DOCS_HOME, docsPath, resolveDocsHref } from "./paths";

/** The Markdown copy's address for a docs page. */
export const docsMarkdownPath = (slug: string) =>
	slug === DOCS_HOME ? `${docsPath(slug)}/index.md` : `${docsPath(slug)}.md`;

const attribute = (tag: string, name: string) =>
	new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`)
		.exec(tag)
		?.slice(1)
		.find((value) => value !== undefined);

const callouts: Record<string, string> = { Note: "Note", Tip: "Tip", Warning: "Warning", Info: "Info", Check: "Check" };

/** Tags that only group others: dropped, their content kept. */
const wrappers = new Set(["Steps", "CardGroup", "Columns", "AccordionGroup", "Tabs", "Frame"]);

/**
 * One docs page as Markdown: its title and description, then its body with Mintlify's components written out.
 * `origin` is the app's address (`https://rezumi.app`), used to make links absolute.
 */
export function mdxToMarkdown(
	source: string,
	page: { title: string; description: string },
	site: Pick<DocsSite, "slugs" | "redirects">,
	origin: string,
) {
	const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
	// An <img> may span lines; fold each one into a single line first.
	const folded = body.replace(/<img\b[\s\S]*?\/?>/g, (tag) => {
		const alt = attribute(tag.replace(/\s+/g, " "), "alt");
		return alt ? `*Screenshot: ${alt}*` : "";
	});

	const out: string[] = [`# ${page.title}`, ""];
	if (page.description) out.push(`> ${page.description}`, "");

	let depth = 0;
	let inFence = false;
	const stepNumbers: number[] = [];
	// The callout being written (its first line gets the label, the rest are quoted), and whether a card's text follows.
	let callout: { label: string; started: boolean } | null = null;
	let inCard = false;

	const lines = folded.split(/\r?\n/);
	for (let index = 0; index < lines.length; index++) {
		const raw = lines[index] ?? "";
		// A component on one line (`<Step title="Open">Go there.</Step>`) is read as its three lines.
		const oneLine = inFence ? null : /^(\s*)<([A-Z][A-Za-z]*)\b([^>]*)>(.+)<\/\2>\s*$/.exec(raw);
		if (oneLine) {
			const [, indent = "", name = "", attrs = "", content = ""] = oneLine;
			lines.splice(index + 1, 0, `${indent}<${name}${attrs}>`, `${indent}  ${content}`, `${indent}</${name}>`);
			continue;
		}
		// Content inside components is indented by two spaces a level; without that, Markdown would read it as code.
		const line = raw.replace(new RegExp(`^ {0,${depth * 2}}`), "");
		const trimmed = line.trim();

		if (/^(```|~~~)/.test(trimmed)) inFence = !inFence;
		if (inFence || /^(```|~~~)/.test(trimmed)) {
			out.push(line);
			continue;
		}

		const open = /^<([A-Z][A-Za-z]*)\b([^>]*?)(\/?)>$/.exec(trimmed);
		const close = /^<\/([A-Z][A-Za-z]*)>$/.exec(trimmed);
		if (open) {
			const [, name = "", attrs = "", selfClosing] = open;
			const tag = ` ${attrs}`;
			if (name === "Steps") stepNumbers.push(0);
			if (name === "Step") {
				const number = (stepNumbers.at(-1) ?? 0) + 1;
				if (stepNumbers.length) stepNumbers[stepNumbers.length - 1] = number;
				out.push("", `**${number}. ${attribute(tag, "title") ?? ""}**`, "");
			} else if (name === "Card") {
				const title = attribute(tag, "title") ?? "";
				const href = attribute(tag, "href");
				out.push(href ? `- [${title}](${href})` : `- **${title}**`);
				inCard = !selfClosing;
			} else if (name === "Accordion" || name === "Tab" || name === "Update") {
				out.push("", `**${attribute(tag, "title") ?? attribute(tag, "label") ?? ""}**`, "");
			} else if (callouts[name]) {
				callout = { label: callouts[name], started: false };
			} else if (!wrappers.has(name)) {
				// An unknown component: keep its title if it has one.
				const title = attribute(tag, "title");
				if (title) out.push(`**${title}**`, "");
			}
			if (!selfClosing) depth += 1;
			continue;
		}
		if (close) {
			const [, name = ""] = close;
			if (name === "Steps") stepNumbers.pop();
			if (callouts[name]) callout = null;
			if (name === "Card") inCard = false;
			depth = Math.max(0, depth - 1);
			continue;
		}

		if (callout) {
			if (!callout.started && !trimmed) continue;
			out.push(callout.started ? (trimmed ? `> ${line}` : ">") : `> **${callout.label}:** ${line}`);
			callout.started = true;
			continue;
		}
		if (inCard) {
			if (trimmed) out.push(`  ${trimmed}`);
			continue;
		}
		out.push(line);
	}

	const absolute = (href: string) => {
		const resolved = resolveDocsHref(href, site);
		const path = resolved?.href ?? href;
		return path.startsWith("/") && !path.startsWith("//") ? `${origin}${path}` : path;
	};
	return `${out
		.join("\n")
		.replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${absolute(href)})`)
		.replace(/\n{3,}/g, "\n\n")
		.trim()}\n`;
}
