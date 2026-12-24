import z from "zod";

// ponytail: z.enum([...]) over 56 z.literal calls; same parse behavior, same inferred union type
export const localeSchema = z.enum([
	"af-ZA",
	"am-ET",
	"ar-SA",
	"az-AZ",
	"bg-BG",
	"bn-BD",
	"ca-ES",
	"cs-CZ",
	"da-DK",
	"de-DE",
	"el-GR",
	"en-US",
	"en-GB",
	"es-ES",
	"fa-IR",
	"fi-FI",
	"fr-FR",
	"he-IL",
	"hi-IN",
	"hu-HU",
	"id-ID",
	"it-IT",
	"ja-JP",
	"km-KH",
	"kn-IN",
	"ko-KR",
	"lt-LT",
	"lv-LV",
	"ml-IN",
	"mr-IN",
	"ms-MY",
	"ne-NP",
	"nl-NL",
	"no-NO",
	"or-IN",
	"pl-PL",
	"pt-BR",
	"pt-PT",
	"ro-RO",
	"ru-RU",
	"sk-SK",
	"sl-SI",
	"sq-AL",
	"sr-SP",
	"sv-SE",
	"ta-IN",
	"te-IN",
	"th-TH",
	"tr-TR",
	"uk-UA",
	"uz-UZ",
	"vi-VN",
	"zh-CN",
	"zh-TW",
	"zu-ZA",
]);

export type Locale = z.infer<typeof localeSchema>;

export const defaultLocale: Locale = "en-US";

export function isLocale(value: unknown): value is Locale {
	return localeSchema.safeParse(value).success;
}

// Lingui's pseudo-locale (lingui.config.ts): accented, stretched English for testing layouts, not a translation.
export const pseudoLocale: Locale = "zu-ZA";

/** The languages a page is published in: every locale but the pseudo-locale. */
export const publishedLocales: Locale[] = localeSchema.options.filter((locale) => locale !== pseudoLocale);

/**
 * The languages Rezumi looks after fully (multibahasa-seo plan, K2): reviewed translations, market keywords, sample
 * people and template samples. Language pickers list them first, in this order.
 */
export const primaryLocales: readonly Locale[] = [
	"en-US",
	"en-GB",
	"id-ID",
	"ms-MY",
	"es-ES",
	"pt-BR",
	"de-DE",
	"fr-FR",
];

/**
 * The languages listed to search engines (hreflang and the sitemap): only those whose public pages are fully
 * translated, so a crawler never sees a page half in English. Today that's all of them; filter a new language out here
 * until it's translated, and it keeps its own address, marked noindex.
 * apps/web/src/libs/locale-coverage.test.ts fails when one of these has an empty public string.
 */
export const indexedLocales: readonly Locale[] = [...publishedLocales];

/**
 * The languages one marketing page is listed in. A template's own page is listed only in the primary languages, the
 * ones with a sample resume of their own (`templateSampleLocales`): in any other it would wrap the English sample in
 * translated labels, 36 near-identical pages per language, which search engines treat as scaled content. Those pages
 * still open for visitors, marked noindex.
 */
export function indexedLocalesFor(path = "/"): readonly Locale[] {
	return TEMPLATE_PAGE.test(withoutTrailingSlash(path))
		? indexedLocales.filter((locale) => primaryLocales.includes(locale))
		: indexedLocales;
}

/** Whether a marketing page (its plain path, without a language prefix) is listed to search engines in a locale. */
export function isIndexedLocale(locale: Locale, path = "/") {
	return indexedLocalesFor(path).includes(locale);
}

const languageOf = (locale: Locale) => locale.split("-")[0] ?? locale;

/** Whether another published locale shares this one's language (English, Portuguese, Chinese). */
const sharesLanguage = (locale: Locale) =>
	publishedLocales.some((other) => other !== locale && languageOf(other) === languageOf(locale));

/**
 * A locale's address prefix: the language alone ("de-DE" → "de", "sr-SP" → "sr"), with the region where two locales
 * share a language ("pt-BR" → "pt-br", "en-GB" → "en-gb"). The default locale has none: its pages keep the plain address.
 */
export function localeSlug(locale: Locale): string {
	if (locale === defaultLocale) return "";
	return sharesLanguage(locale) ? locale.toLowerCase() : languageOf(locale);
}

const localesBySlug = new Map(
	publishedLocales.filter((locale) => locale !== defaultLocale).map((locale) => [localeSlug(locale), locale]),
);

/** Every locale's address prefix. None can be a username: `@rezumi/utils/app-paths` reserves them all. */
export const localeSlugs: readonly string[] = [...localesBySlug.keys()];

/** The locale an address prefix names, or null ("" and the pseudo-locale name none). */
export function localeFromSlug(slug: string): Locale | null {
	return localesBySlug.get(slug) ?? null;
}

/** The hreflang value for a locale: "en" for the default, the language alone unless two locales share it. */
export function hreflangFor(locale: Locale): string {
	if (locale === defaultLocale) return languageOf(locale);
	return sharesLanguage(locale) ? locale : languageOf(locale);
}

/**
 * The first of a browser's languages (`navigator.languages`) Rezumi has, from `candidates`: the exact locale ("pt-PT"),
 * else the language, preferring a primary locale ("pt" → "pt-BR", "en-AU" → "en-US"). The pseudo-locale never matches.
 */
export function matchLocale(languages: readonly string[], candidates: readonly Locale[] = publishedLocales) {
	const usable = candidates.filter((locale) => locale !== pseudoLocale);
	const ordered = [...usable].sort((a, b) => rank(a) - rank(b) || usable.indexOf(a) - usable.indexOf(b));
	for (const language of languages) {
		const tag = language.trim().toLowerCase();
		if (!tag) continue;
		const exact = usable.find((locale) => locale.toLowerCase() === tag);
		if (exact) return exact;
		const base = tag.split("-")[0];
		const sameLanguage = ordered.find((locale) => languageOf(locale) === base);
		if (sameLanguage) return sameLanguage;
	}
	return null;
}

const rank = (locale: Locale) => {
	const index = primaryLocales.indexOf(locale);
	return index === -1 ? primaryLocales.length : index;
};

/** The public marketing pages that have an address in every language (`/de`, `/de/resume-templates`). */
export const localizedPagePaths = ["/", "/portfolio", "/resume-templates", "/ats-checker"] as const;

/**
 * A template's own page (`/resume-templates/meridian`), which has an address in every language too. Only the shape is
 * checked here; the app and the server answer an unknown template with a 404.
 */
const TEMPLATE_PAGE = /^\/resume-templates\/[a-z]+$/;

const withoutTrailingSlash = (path: string) => path.replace(/(.)\/+$/, "$1");

export function isLocalizedPagePath(path: string) {
	const plain = withoutTrailingSlash(path);
	return (localizedPagePaths as readonly string[]).includes(plain) || TEMPLATE_PAGE.test(plain);
}

/** A marketing page's path in a locale: "/" → "/de", "/ats-checker" → "/de/ats-checker". Other paths are unchanged. */
export function localizedPath(path: string, locale: Locale) {
	const plain = withoutTrailingSlash(path);
	if (!isLocalizedPagePath(plain)) return path;
	const slug = localeSlug(locale);
	if (!slug) return plain;
	return plain === "/" ? `/${slug}` : `/${slug}${plain}`;
}

/**
 * Reads an address's language prefix: "/de/ats-checker" → German, "/ats-checker". Only a known prefix before a
 * marketing page counts, so `/<username>/<slug>` never reads as a language.
 */
export function splitLocalePath(pathname: string): { locale: Locale | null; path: string } {
	const match = /^\/([a-z]{2}(?:-[a-z]{2})?)(\/.*)?$/.exec(pathname);
	const locale = match?.[1] ? localeFromSlug(match[1]) : null;
	const rest = withoutTrailingSlash(match?.[2] ?? "/");
	if (!locale || !isLocalizedPagePath(rest)) return { locale: null, path: pathname };
	return { locale, path: rest };
}

/**
 * A marketing page's address in a locale, with its language prefix; the default locale's address is the plain one. A
 * leftover `?locale=` (the old way to pick a language) is dropped.
 */
export function localizedUrl(pageUrl: string, locale: Locale = defaultLocale) {
	const url = new URL(pageUrl);
	url.searchParams.delete("locale");
	url.pathname = localizedPath(splitLocalePath(url.pathname).path, locale);
	return url.href;
}

/** hreflang alternates for a page: every locale it's listed in at its own address, plus x-default at the plain one. */
export function getLocaleAlternates(pageUrl: string) {
	const { path } = splitLocalePath(new URL(pageUrl).pathname);
	const alternates = indexedLocalesFor(path).map((locale) => ({
		hreflang: hreflangFor(locale),
		href: localizedUrl(pageUrl, locale),
	}));
	return [...alternates, { hreflang: "x-default", href: localizedUrl(pageUrl) }];
}

// A writing system that needs a dedicated fallback font in the PDF renderer,
// because react-pdf (unlike a browser) has no automatic system-font fallback:
// a glyph only renders if a registered font contains it. We pick the matching
// Noto font per script so e.g. Hangul → Noto KR, Arabic → Noto Arabic, instead
// of falling back to a Latin/Han-only font and producing tofu. "emoji" is
// content-detected only (never locale-derived) and resolves to Noto Emoji so
// pictographs and regional indicators render instead of mojibake (#3321).
// "symbols" is content-detected too and resolves to Noto Sans Symbols 2 for
// text symbols such as ★ that neither Latin fonts nor Noto Emoji cover (#3581).
export type Script =
	| "hangul"
	| "kana"
	| "han-traditional"
	| "han-simplified"
	| "arabic"
	| "hebrew"
	| "thai"
	| "emoji"
	| "arrows"
	| "symbols";

// The CJK subset of `Script`. CJK needs extra per-character line breaking that
// must NOT be applied to Arabic (cursive, joined letters) or Thai (combining
// marks), so callers gate line-breaking on this rather than on `Script`.
const cjkScripts: readonly Script[] = ["hangul", "kana", "han-traditional", "han-simplified"];

export function isCjkScript(script: Script): boolean {
	return cjkScripts.includes(script);
}

// The script a locale primarily uses, used to order the fallback stack so the
// dominant language renders with its native font. Persian (fa-IR) uses the
// Arabic script.
export function getLocaleScript(locale?: Locale): Script | null {
	switch (locale) {
		case "ko-KR":
			return "hangul";
		case "ja-JP":
			return "kana";
		case "zh-TW":
			return "han-traditional";
		case "zh-CN":
			return "han-simplified";
		case "ar-SA":
		case "fa-IR":
			return "arabic";
		case "he-IL":
			return "hebrew";
		case "th-TH":
			return "thai";
		default:
			return null;
	}
}

const RTL_LANGUAGES = new Set([
	"ar", // Arabic
	"ckb", // Kurdish (Sorani)
	"dv", // Dhivehi
	"fa", // Persian
	"he", // Hebrew
	"ps", // Pashto
	"sd", // Sindhi
	"ug", // Uyghur
	"ur", // Urdu
	"yi", // Yiddish
]);

export function isRTL(locale: string): boolean {
	const language = locale.split("-")[0]?.toLowerCase() ?? "";
	return RTL_LANGUAGES.has(language);
}

/** "a, b and c" in the locale's words. Hermes may ship without Intl.ListFormat; a comma list reads fine there. */
export function formatList(locale: string, items: readonly string[]): string {
	return typeof Intl.ListFormat === "function"
		? new Intl.ListFormat(locale, { type: "conjunction" }).format(items)
		: items.join(", ");
}

// How speakers name their own language where Intl says it differently ("Indonesia", "American English").
const nativeNames: Partial<Record<Locale, string>> = {
	"en-US": "English",
	"en-GB": "English (UK)",
	"id-ID": "Bahasa Indonesia",
	"ms-MY": "Bahasa Melayu",
};

/**
 * A language's name in itself ("Deutsch", "日本語", "Português (Brasil)"), so a visitor finds their own. The region shows
 * only where two locales share a language (English, Portuguese, Chinese).
 */
export function nativeLocaleName(locale: Locale) {
	const custom = nativeNames[locale];
	if (custom) return custom;
	const language = languageOf(locale);
	const shared = publishedLocales.filter((other) => languageOf(other) === language).length > 1;
	try {
		return new Intl.DisplayNames([locale], { type: "language" }).of(shared ? locale : language) ?? locale;
	} catch {
		return locale;
	}
}
