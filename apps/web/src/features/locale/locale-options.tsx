import type { Locale } from "@rezumi/utils/locale";
import { i18n } from "@lingui/core";
import { nativeLocaleName, primaryLocales, publishedLocales } from "@rezumi/utils/locale";
import { FlagIcon } from "@/components/flag-icon";
import { localeMap } from "@/libs/locale";

export { nativeLocaleName };

/** The country a locale's region names. Serbian's "SP" is not an ISO code: Serbia is "RS". */
const localeFlagCode = (locale: string) => {
	const region = locale.split("-")[1] ?? "";
	return region === "SP" ? "RS" : region;
};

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
