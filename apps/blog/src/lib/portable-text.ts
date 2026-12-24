/**
 * Plain-text helpers over Portable Text, the format of a post's `content` field. Kept structural (no EmDash types) so
 * the functions stay pure and testable.
 */
type Span = { _type?: string; text?: unknown };
type Block = { _type?: string; _key?: string; style?: string; children?: unknown; markDefs?: unknown };

const WORDS_PER_MINUTE = 220;
/** Japanese has no spaces between words, so its characters are counted instead. */
const JAPANESE_CHARACTERS_PER_MINUTE = 500;
const JAPANESE_CHARACTER = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/gu;

function isTextBlock(block: unknown): block is Block & { children: Span[] } {
	return (
		typeof block === "object" &&
		block !== null &&
		(block as Block)._type === "block" &&
		Array.isArray((block as Block).children)
	);
}

/** The text of one block, its spans joined. */
export function blockText(block: unknown): string {
	if (!isTextBlock(block)) return "";
	return block.children.map((span) => (typeof span.text === "string" ? span.text : "")).join("");
}

/** The text of a whole body, block by block. */
export function plainText(blocks: readonly unknown[] | null | undefined): string {
	return (blocks ?? []).map(blockText).filter(Boolean).join("\n");
}

/** Minutes to read a body at an unhurried pace; never less than one. */
export function readingMinutes(blocks: readonly unknown[] | null | undefined): number {
	const text = plainText(blocks);
	const japanese = text.match(JAPANESE_CHARACTER)?.length ?? 0;
	// A Japanese sentence would otherwise add one "word" per run between punctuation or spaces.
	const words = text.replaceAll(JAPANESE_CHARACTER, " ").match(/[\p{L}\p{N}]\S*/gu)?.length ?? 0;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE + japanese / JAPANESE_CHARACTERS_PER_MINUTE));
}

/** The app's homepage in any language, at its portfolio section: where articles pointed before `/portfolio` existed. */
const PORTFOLIO_SECTION = /^(https:\/\/rezumi\.app(?:\/[a-z]{2}(?:-[a-z]{2})?)?)\/?#portfolio$/;

/** A body whose links to the homepage's portfolio section lead to the portfolio builder's own page instead. */
export function linkPortfolioPage<T>(blocks: readonly T[]): T[] {
	return blocks.map((block) => {
		if (!isTextBlock(block) || !Array.isArray(block.markDefs)) return block;
		const markDefs = block.markDefs.map((def: { href?: unknown }) =>
			typeof def.href === "string" ? { ...def, href: def.href.replace(PORTFOLIO_SECTION, "$1/portfolio") } : def,
		);
		return { ...block, markDefs };
	});
}

export type HeadingAnchor = { id: string; text: string; level: 2 | 3 };

/** A URL fragment for a heading: lowercase words joined by hyphens, Latin accents dropped, other scripts kept. */
export function slugifyHeading(text: string): string {
	return text
		.normalize("NFKD")
		.replaceAll(/[̀-ͯ]/g, "")
		.normalize("NFC")
		.toLowerCase()
		.replaceAll("đ", "d")
		.replaceAll(/[^\p{L}\p{N}ー]+/gu, "-")
		.replaceAll(/^-+|-+$/g, "");
}

/**
 * The body's level 2 and 3 headings with unique anchors, and a copy of the body whose heading blocks carry their
 * anchor (`anchor`), which the PostHeading component renders as the heading's id. The table of contents links to
 * the same ids, so both come from this one pass.
 */
export function anchorHeadings<T>(blocks: readonly T[]): { headings: HeadingAnchor[]; blocks: T[] } {
	const taken = new Set<string>();
	const headings: HeadingAnchor[] = [];
	const anchored = blocks.map((block) => {
		const style = isTextBlock(block) ? block.style : undefined;
		if (style !== "h2" && style !== "h3") return block;
		const text = blockText(block).trim();
		const base = slugifyHeading(text) || "section";
		let id = base;
		for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
		taken.add(id);
		headings.push({ id, text, level: style === "h2" ? 2 : 3 });
		return { ...block, anchor: id };
	});
	return { headings, blocks: anchored };
}
