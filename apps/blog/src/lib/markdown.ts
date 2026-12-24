/**
 * Plain Markdown copies of the blog for AI assistants and crawlers that read text rather than pages: every article at
 * `/<slug>.md` (linked from the article as `text/markdown`) and an index at `/llms.txt` (https://llmstxt.org). The app
 * does the same for its docs. Kept structural over Portable Text, like src/lib/portable-text.ts, so it stays pure.
 */

type MarkDef = { _key?: unknown; _type?: unknown; href?: unknown };
type Span = { _type?: unknown; text?: unknown; marks?: unknown };
type Block = {
	_type?: unknown;
	style?: unknown;
	listItem?: unknown;
	level?: unknown;
	children?: unknown;
	markDefs?: unknown;
	alt?: unknown;
	asset?: unknown;
	rows?: unknown;
};

const DECORATORS: Record<string, [string, string]> = {
	strong: ["**", "**"],
	em: ["_", "_"],
	code: ["`", "`"],
	"strike-through": ["~~", "~~"],
};

/** Markdown's own characters in running text, escaped so they read as text. */
function escape(text: string): string {
	return text.replace(/([\\`*_[\]<>])/g, "\\$1");
}

function renderSpans(block: Block): string {
	const children = Array.isArray(block.children) ? (block.children as Span[]) : [];
	const defs = Array.isArray(block.markDefs) ? (block.markDefs as MarkDef[]) : [];
	return children
		.map((span) => {
			if (typeof span.text !== "string" || span.text === "") return "";
			const marks = Array.isArray(span.marks) ? (span.marks as unknown[]).filter((m) => typeof m === "string") : [];
			let text = marks.includes("code") ? span.text : escape(span.text);
			for (const mark of marks as string[]) {
				const decorator = DECORATORS[mark];
				if (decorator) text = `${decorator[0]}${text}${decorator[1]}`;
			}
			const link = defs.find((def) => marks.includes(def._key as string) && typeof def.href === "string");
			return link ? `[${text}](${link.href as string})` : text;
		})
		.join("");
}

/** A `table` block as a Markdown table. Markdown needs a header row, so the first row is it. */
function renderTable(block: Block): string | null {
	const rows = (Array.isArray(block.rows) ? (block.rows as { cells?: unknown }[]) : [])
		.map((row) => (Array.isArray(row?.cells) ? (row.cells as { content?: unknown; markDefs?: unknown }[]) : []))
		.filter((cells) => cells.length > 0)
		.map((cells) =>
			cells.map((cell) =>
				renderSpans({ children: cell.content, markDefs: cell.markDefs })
					.replaceAll("|", "\\|")
					.replaceAll(/\s*\n\s*/g, " ")
					.trim(),
			),
		);
	const columns = Math.max(0, ...rows.map((cells) => cells.length));
	if (columns === 0) return null;
	const line = (cells: string[]) => `| ${Array.from({ length: columns }, (_, n) => cells[n] ?? "").join(" | ")} |`;
	const [header = [], ...body] = rows;
	return [line(header), line(Array.from({ length: columns }, () => "---")), ...body.map(line)].join("\n");
}

function renderBlock(block: Block, numbered: number): string | null {
	if (block._type === "table") return renderTable(block);
	if (block._type === "image") {
		const asset = block.asset as { url?: unknown } | undefined;
		const url = typeof asset?.url === "string" ? asset.url : null;
		return url ? `![${typeof block.alt === "string" ? escape(block.alt) : ""}](${url})` : null;
	}
	if (block._type !== "block") return null;
	const text = renderSpans(block).trim();
	if (!text) return null;
	if (typeof block.listItem === "string") {
		const level = typeof block.level === "number" ? Math.max(1, block.level) : 1;
		const marker = block.listItem === "number" ? `${numbered}.` : "-";
		return `${"  ".repeat(level - 1)}${marker} ${text}`;
	}
	const heading = typeof block.style === "string" ? /^h([1-6])$/.exec(block.style) : null;
	if (heading) return `${"#".repeat(Number(heading[1]))} ${text}`;
	if (block.style === "blockquote") return `> ${text}`;
	return text;
}

/** A Portable Text body as Markdown. Blocks it cannot express as text (embeds, custom blocks) are left out. */
export function portableTextToMarkdown(blocks: readonly unknown[] | null | undefined): string {
	const out: string[] = [];
	let previousWasList = false;
	let numbered = 0;
	for (const raw of blocks ?? []) {
		if (typeof raw !== "object" || raw === null) continue;
		const block = raw as Block;
		const isList = block._type === "block" && typeof block.listItem === "string";
		numbered = isList && block.listItem === "number" ? numbered + 1 : 0;
		const line = renderBlock(block, numbered);
		if (line === null) continue;
		// List items stay together; everything else is its own paragraph.
		out.push(isList && previousWasList ? `\n${line}` : `${out.length ? "\n\n" : ""}${line}`);
		previousWasList = isList;
	}
	return `${out.join("")}\n`;
}

export type ArticleMarkdown = {
	title: string;
	excerpt: string;
	url: string;
	locale: string;
	publishedAt: Date | null;
	updatedAt: Date | null;
	authors: readonly string[];
	body: readonly unknown[] | null | undefined;
};

const isoDate = (date: Date | null) => (date ? date.toISOString().slice(0, 10) : null);

/** One article as a Markdown document: title, summary, where it lives and when it changed, then the body. */
export function articleMarkdown(article: ArticleMarkdown): string {
	const facts = [
		`Source: ${article.url}`,
		`Language: ${article.locale}`,
		article.authors.length ? `Author: ${article.authors.join(", ")}` : null,
		isoDate(article.publishedAt) ? `Published: ${isoDate(article.publishedAt)}` : null,
		isoDate(article.updatedAt) ? `Updated: ${isoDate(article.updatedAt)}` : null,
	].filter(Boolean);
	return `# ${article.title}\n\n> ${article.excerpt}\n\n${facts.join("\n")}\n\n${portableTextToMarkdown(article.body)}`;
}

export type LlmsSection = {
	heading: string;
	links: readonly { title: string; url: string; description: string }[];
};

/** The `/llms.txt` index: the blog in a sentence, then every article by language, each linked to its Markdown copy. */
export function llmsTxt(options: { title: string; summary: string; about: string; sections: readonly LlmsSection[] }) {
	const sections = options.sections
		.filter((section) => section.links.length > 0)
		.map(
			(section) =>
				`## ${section.heading}\n\n${section.links.map((link) => `- [${link.title}](${link.url}): ${link.description}`).join("\n")}`,
		);
	return `# ${options.title}\n\n> ${options.summary}\n\n${options.about}\n\n${sections.join("\n\n")}\n`;
}
