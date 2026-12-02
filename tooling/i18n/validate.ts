import { parse, type Token } from "@messageformat/parser";

/**
 * Checks on one translated message before it's written to a catalog (multibahasa-seo plan, 02-teknis.md §5). Each
 * returns problems in plain words; an empty list means the translation may be written.
 */

const pluralTypes = new Set(["plural", "selectordinal"]);

type Shape = {
	/** Every ICU argument name: `{0}`, `{name}`, and the argument of each plural or select. */
	args: string[];
	/** Lingui's rich-text tags, `<0>`, `</0>`, `<1/>`, in order of appearance. */
	tags: string[];
	selects: { arg: string; keys: string[] }[];
	plurals: { arg: string; type: string; keys: string[] }[];
	octothorpes: number;
};

function walk(tokens: Token[], shape: Shape) {
	for (const token of tokens) {
		if (token.type === "content") {
			shape.tags.push(...(token.value.match(/<\/?\d+\s*\/?>/g) ?? []).map((tag) => tag.replace(/\s/g, "")));
		} else if (token.type === "argument" || token.type === "function") {
			shape.args.push(token.arg);
		} else if (token.type === "octothorpe") {
			shape.octothorpes++;
		} else if (token.type === "plural" || token.type === "select" || token.type === "selectordinal") {
			shape.args.push(token.arg);
			const keys = token.cases.map((item) => item.key);
			if (pluralTypes.has(token.type)) shape.plurals.push({ arg: token.arg, type: token.type, keys });
			else shape.selects.push({ arg: token.arg, keys });
			for (const item of token.cases) walk(item.tokens, shape);
		}
	}
}

/** The placeholders, tags and plural/select structure of an ICU message, or the parse error. */
export function messageShape(message: string): Shape | { error: string } {
	try {
		const shape: Shape = { args: [], tags: [], selects: [], plurals: [], octothorpes: 0 };
		walk(parse(message, { strict: false }), shape);
		return shape;
	} catch (error) {
		return { error: error instanceof Error ? error.message : String(error) };
	}
}

const sorted = (values: string[]) => [...values].sort();
const sameSet = (a: string[], b: string[]) => {
	const left = [...new Set(a)].sort();
	const right = [...new Set(b)].sort();
	return left.length === right.length && left.every((value, index) => value === right[index]);
};

const pluralCategoryCache = new Map<string, Set<string>>();

/** CLDR plural categories of a locale (`one`, `few`, `many`, `other`, ...), cardinal or ordinal. */
export function pluralCategories(locale: string, type = "plural") {
	const key = `${locale}:${type}`;
	let categories = pluralCategoryCache.get(key);
	if (!categories) {
		const rules = new Intl.PluralRules(locale, { type: type === "selectordinal" ? "ordinal" : "cardinal" });
		categories = new Set(rules.resolvedOptions().pluralCategories);
		pluralCategoryCache.set(key, categories);
	}
	return categories;
}

/**
 * Problems with placeholders, tags and ICU syntax: the checks that also apply to translations made by people.
 * `strictPlurals` also asks for every plural case the language has (a missing one falls back to "other").
 */
export function structureProblems(source: string, translation: string, locale: string, strictPlurals = false) {
	const sourceShape = messageShape(source);
	if ("error" in sourceShape) return [];
	const shape = messageShape(translation);
	if ("error" in shape) return [`ICU syntax: ${shape.error}`];

	const problems: string[] = [];
	if (!sameSet(sourceShape.args, shape.args))
		problems.push(
			`placeholders {${sorted([...new Set(shape.args)]).join("}, {")}} ≠ {${sorted([...new Set(sourceShape.args)]).join("}, {")}}`,
		);
	if (sorted(sourceShape.tags).join() !== sorted(shape.tags).join())
		problems.push(`tags ${shape.tags.join("") || "(none)"} ≠ ${sourceShape.tags.join("")}`);

	for (const select of sourceShape.selects) {
		const match = shape.selects.find((item) => item.arg === select.arg);
		if (!match || !sameSet(match.keys, select.keys))
			problems.push(`select {${select.arg}} must keep the cases ${select.keys.join(", ")}`);
	}
	for (const plural of sourceShape.plurals) {
		const match = shape.plurals.find((item) => item.arg === plural.arg && item.type === plural.type);
		if (!match) {
			problems.push(`plural {${plural.arg}} is missing`);
			continue;
		}
		// A category the language doesn't use ("one" in Indonesian) is never picked, so it's harmless; an unknown key isn't.
		const known = new Set(["zero", "one", "two", "few", "many", "other"]);
		const wrong = match.keys.filter((key) => !key.startsWith("=") && !known.has(key));
		if (wrong.length) problems.push(`plural {${plural.arg}}: unknown case ${wrong.join(", ")}`);
		const missing = [...pluralCategories(locale, plural.type)].filter((key) => !match.keys.includes(key));
		if (missing.length && missing.some((key) => key !== "other") && strictPlurals)
			problems.push(`plural {${plural.arg}} needs the ${locale} cases ${missing.join(", ")}`);
		if (!match.keys.includes("other")) problems.push(`plural {${plural.arg}} needs an "other" case`);
		const exact = plural.keys.filter((key) => key.startsWith("="));
		const lost = exact.filter((key) => !match.keys.includes(key));
		if (lost.length) problems.push(`plural {${plural.arg}} lost ${lost.join(", ")}`);
	}
	if (sourceShape.octothorpes > 0 && shape.octothorpes === 0) problems.push("the plural count # is missing");
	return problems;
}

/** Writing systems a translation must use, by language. Latin-script languages aren't listed. */
const scripts: Record<string, RegExp> = {
	ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
	zh: /\p{Script=Han}/u,
	ko: /\p{Script=Hangul}/u,
	ar: /\p{Script=Arabic}/u,
	fa: /\p{Script=Arabic}/u,
	he: /\p{Script=Hebrew}/u,
	ru: /\p{Script=Cyrillic}/u,
	uk: /\p{Script=Cyrillic}/u,
	bg: /\p{Script=Cyrillic}/u,
	sr: /\p{Script=Cyrillic}/u,
	el: /\p{Script=Greek}/u,
	hi: /\p{Script=Devanagari}/u,
	mr: /\p{Script=Devanagari}/u,
	ne: /\p{Script=Devanagari}/u,
	bn: /\p{Script=Bengali}/u,
	ta: /\p{Script=Tamil}/u,
	te: /\p{Script=Telugu}/u,
	kn: /\p{Script=Kannada}/u,
	ml: /\p{Script=Malayalam}/u,
	or: /\p{Script=Oriya}/u,
	th: /\p{Script=Thai}/u,
	km: /\p{Script=Khmer}/u,
	am: /\p{Script=Ethiopic}/u,
};

export const languageOf = (locale: string) => locale.split("-")[0] ?? locale;

/** The words of a message a translator writes: ICU arguments, tags and the glossary's kept terms removed. */
export function translatableText(message: string, keep: readonly string[] = []) {
	const parts: string[] = [];
	const collect = (tokens: Token[]) => {
		for (const token of tokens) {
			if (token.type === "content") parts.push(token.value);
			else if (token.type === "plural" || token.type === "select" || token.type === "selectordinal")
				for (const item of token.cases) collect(item.tokens);
		}
	};
	try {
		collect(parse(message, { strict: false }));
	} catch {
		parts.push(message);
	}
	let text = parts.join(" ").replace(/<\/?\d+\s*\/?>/g, " ");
	for (const term of [...keep].sort((a, b) => b.length - a.length)) text = text.split(term).join(" ");
	return text.replace(/https?:\/\/\S+/g, " ");
}

export type ValidateOptions = {
	locale: string;
	/** Terms never translated (brands, file formats): a message made only of these may stay English. */
	keep?: readonly string[];
	/** How much longer than English this language usually runs (median of its existing translations). */
	lengthRatio?: number;
};

const words = (text: string) => text.match(/\p{L}+/gu) ?? [];

/** Every check of §5 for a machine translation: structure, untranslated English, length and writing system. */
export function validateTranslation(source: string, translation: string, options: ValidateOptions) {
	const { locale, keep = [], lengthRatio = 1 } = options;
	if (!translation.trim()) return ["empty"];
	const problems = structureProblems(source, translation, locale, true);
	const language = languageOf(locale);
	const sourceWords = words(translatableText(source, keep));

	// English variants keep most of the source; short labels ("Status", "Design") are often the same word elsewhere.
	if (language !== "en" && translation.trim() === source.trim() && sourceWords.length > 3)
		problems.push("left in English");

	const limit = Math.max(2.5, 2.5 * lengthRatio);
	if (source.length >= 10 && translation.length > source.length * limit)
		problems.push(
			`${(translation.length / source.length).toFixed(1)}× longer than English (limit ${limit.toFixed(1)}×)`,
		);

	const script = scripts[language];
	if (script && sourceWords.length > 0 && !script.test(translatableText(translation, keep)))
		problems.push(`not written in the ${locale} script`);
	return problems;
}
