import type { Locale } from "@rezumi/utils/locale";
import { i18n } from "@lingui/core";
import { primaryLocales, publishedLocales } from "@rezumi/utils/locale";
import { FlagIcon } from "@/components/flag-icon";
import { localeMap } from "@/libs/locale";

/** The country a locale's region names. Serbian's "SP" is not an ISO code: Serbia is "RS". */
const localeFlagCode = (locale: string) => {
	const region = locale.split("-")[1] ?? "";
	return region === "SP" ? "RS" : region;
};

const languageOf = (locale: Locale) => locale.split("-")[0] ?? locale;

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

const collator = new Intl.Collator("en");

/** The primary languages in their order, then every other one by its own name (multibahasa-seo plan, K2). */
export function sortedLocales(): Locale[] {
	const others = publishedLocales
		.filter((locale) => !primaryLocales.includes(locale))
		.sort((a, b) => collator.compare(nativeLocaleName(a), nativeLocaleName(b)));
	return [...primaryLocales, ...others];
}

export const getLocaleOptions = () => {
	const lastPrimary = primaryLocales.at(-1);
	return sortedLocales().map((value) => {
		const nativeName = nativeLocaleName(value);
		const name = i18n.t(localeMap[value]);

		return {
			value,
			icon: <FlagIcon code={localeFlagCode(value)} />,
			label: (
				<span className="flex min-w-0 items-baseline gap-x-2" lang={value}>
					<span className="truncate">{nativeName}</span>
					{name !== nativeName && (
						<span className="truncate text-xs text-muted" lang={i18n.locale}>
							{name}
						</span>
					)}
				</span>
			),
			// Shown in the collapsed trigger (a ReactNode label would otherwise fall back to the ISO code).
			textValue: nativeName,
			// Match against the native name, the name in the current language, the ISO code and the English name, so
			// the list stays searchable whatever the active language.
			keywords: [nativeName, name, value.toLowerCase(), localeMap[value].message].filter((keyword): keyword is string =>
				Boolean(keyword),
			),
			separatorAfter: value === lastPrimary,
		};
	});
};
