import type { MessageDescriptor, Messages } from "@lingui/core";
import type { Locale } from "@rezumi/utils/locale";
import type { LocationRewrite } from "@tanstack/react-router";
import { i18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import Cookies from "js-cookie";
import {
	defaultLocale,
	isLocale,
	isLocalizedPagePath,
	localizedPath,
	matchLocale,
	splitLocalePath,
} from "@rezumi/utils/locale";

const storageKey = "locale";
const messageLoaders = import.meta.glob<{ messages: Messages }>("../../locales/*.po");
const relativeTimeDivisions: Array<{ amount: number; unit: Intl.RelativeTimeFormatUnit }> = [
	{ amount: 31_536_000_000, unit: "year" },
	{ amount: 2_592_000_000, unit: "month" },
	{ amount: 604_800_000, unit: "week" },
	{ amount: 86_400_000, unit: "day" },
	{ amount: 3_600_000, unit: "hour" },
	{ amount: 60_000, unit: "minute" },
];

export const localeMap = {
	"af-ZA": msg`Afrikaans`,
	"am-ET": msg`Amharic`,
	"ar-SA": msg`Arabic`,
	"az-AZ": msg`Azerbaijani`,
	"bg-BG": msg`Bulgarian`,
	"bn-BD": msg`Bengali`,
	"ca-ES": msg`Catalan`,
	"cs-CZ": msg`Czech`,
	"da-DK": msg`Danish`,
	"de-DE": msg`German`,
	"el-GR": msg`Greek`,
	"en-US": msg`English`,
	"en-GB": msg`English (United Kingdom)`,
	"es-ES": msg`Spanish`,
	"fa-IR": msg`Persian`,
	"fi-FI": msg`Finnish`,
	"fr-FR": msg`French`,
	"he-IL": msg`Hebrew`,
	"hi-IN": msg`Hindi`,
	"hu-HU": msg`Hungarian`,
	"id-ID": msg`Indonesian`,
	"it-IT": msg`Italian`,
	"ja-JP": msg`Japanese`,
	"km-KH": msg`Khmer`,
	"kn-IN": msg`Kannada`,
	"ko-KR": msg`Korean`,
	"lt-LT": msg`Lithuanian`,
	"lv-LV": msg`Latvian`,
	"ml-IN": msg`Malayalam`,
	"mr-IN": msg`Marathi`,
	"ms-MY": msg`Malay`,
	"ne-NP": msg`Nepali`,
	"nl-NL": msg`Dutch`,
	"no-NO": msg`Norwegian`,
	"or-IN": msg`Odia`,
	"pl-PL": msg`Polish`,
	"pt-BR": msg`Portuguese (Brazil)`,
	"pt-PT": msg`Portuguese (Portugal)`,
	"ro-RO": msg`Romanian`,
	"ru-RU": msg`Russian`,
	"sk-SK": msg`Slovak`,
	"sl-SI": msg`Slovenian`,
	"sq-AL": msg`Albanian`,
	"sr-SP": msg`Serbian`,
	"sv-SE": msg`Swedish`,
	"ta-IN": msg`Tamil`,
	"te-IN": msg`Telugu`,
	"th-TH": msg`Thai`,
	"tr-TR": msg`Turkish`,
	"uk-UA": msg`Ukrainian`,
	"uz-UZ": msg`Uzbek`,
	"vi-VN": msg`Vietnamese`,
	"zh-CN": msg`Chinese (Simplified)`,
	"zh-TW": msg`Chinese (Traditional)`,
	"zu-ZA": msg`Zulu`,
} satisfies Record<Locale, MessageDescriptor>;

export const resolveLocale = (locale: string): Locale => {
	return isLocale(locale) ? locale : defaultLocale;
};

// Changing the locale reloads the page (`changeLocale`), so one formatter per locale is enough.
const relativeTimeFormatters = new Map<string, Intl.RelativeTimeFormat>();

function getRelativeTimeFormatter(locale: string) {
	let formatter = relativeTimeFormatters.get(locale);
	if (!formatter) {
		formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
		relativeTimeFormatters.set(locale, formatter);
	}
	return formatter;
}

export function formatRelativeTime(value: Date | string, locale: string) {
	const formatter = getRelativeTimeFormatter(locale);
	const date = value instanceof Date ? value : new Date(value);
	const diffMs = date.getTime() - Date.now();
	if (Number.isNaN(diffMs)) return formatter.format(0, "second");

	const division = relativeTimeDivisions.find((candidate) => Math.abs(diffMs) >= candidate.amount);

	return division
		? formatter.format(Math.round(diffMs / division.amount), division.unit)
		: formatter.format(0, "second");
}

/** Remembers a language for a year: the app reads it, and the server sends a plain marketing address there. */
export function saveLocale(locale: Locale) {
	Cookies.set(storageKey, locale, { expires: 365, path: "/", sameSite: "lax" });
}

/** The browser's preferred language, when Rezumi has it. */
export function getBrowserLocale(): Locale | null {
	const languages = typeof navigator === "undefined" ? [] : (navigator.languages ?? [navigator.language]);
	return matchLocale(languages.filter(Boolean));
}

/**
 * The language this page load runs in:
 * 1. a language's own address (`/de`, `/id/resume-templates`), remembered like a pick in the language menu;
 * 2. an old `?locale=` address (the server moves these to 1; the app still reads them where it serves the page);
 * 3. the saved language;
 * 4. the browser's language, except on a plain marketing page: that stays English, as the server and search engines
 *    see it, and the language banner offers the visitor's own instead;
 * 5. English.
 */
export const getLocale = (): Locale => {
	const { locale: pathLocale, path } = splitLocalePath(window.location.pathname);
	if (pathLocale) {
		saveLocale(pathLocale);
		return pathLocale;
	}

	const requested = new URLSearchParams(window.location.search).get(storageKey);
	if (isLocale(requested)) {
		saveLocale(requested);
		return requested;
	}

	const saved = Cookies.get(storageKey);
	if (isLocale(saved)) return saved;

	if (isLocalizedPagePath(path)) return defaultLocale;
	return getBrowserLocale() ?? defaultLocale;
};

/**
 * Gives the router the marketing pages' language addresses. The routes stay `/`, `/resume-templates` and `/ats-checker`:
 * reading an address drops its language prefix, and every link and navigation to one of those pages gets the page
 * language's prefix back (`<Link to="/resume-templates">` is `/de/resume-templates` on a German page). Other addresses
 * pass through unchanged.
 */
export function localeRewrite(locale: Locale): LocationRewrite {
	return {
		input: ({ url }) => {
			const { locale: pathLocale, path } = splitLocalePath(url.pathname);
			if (!pathLocale) return undefined;
			url.pathname = path;
			return url;
		},
		output: ({ url }) => {
			if (splitLocalePath(url.pathname).locale) return undefined;
			const prefixed = localizedPath(url.pathname, locale);
			if (prefixed === url.pathname) return undefined;
			url.pathname = prefixed;
			return url;
		},
	};
}

const loadMessages = async (locale: Locale) => {
	const load = messageLoaders[`../../locales/${locale}.po`];

	if (!load) throw new Error(`Unknown locale: ${locale}`);

	const { messages } = await load();
	return messages;
};

export const getLocaleMessages = async (locale: string) => {
	const resolvedLocale = resolveLocale(locale);
	let messages: Messages;

	try {
		messages = await loadMessages(resolvedLocale);
		return { locale: resolvedLocale, messages };
	} catch {
		messages = await loadMessages(defaultLocale);
		return { locale: defaultLocale, messages };
	}
};

export const loadLocale = async (locale: string) => {
	// Re-activating the active locale emits "change" and re-renders every translated component.
	if (i18n.locale === locale) return;
	const { locale: resolvedLocale, messages } = await getLocaleMessages(locale);
	i18n.loadAndActivate({ locale: resolvedLocale, messages });
};

/**
 * Switches the language and loads the page again in it. A marketing page opens at the new language's own address
 * (`/` → `/fr`); anywhere else the saved language changes and the page reloads.
 */
export const changeLocale = (value: string | null) => {
	if (!value || !isLocale(value)) return;
	saveLocale(value);

	const { path } = splitLocalePath(window.location.pathname);
	if (!isLocalizedPagePath(path)) {
		window.location.reload();
		return;
	}
	const search = new URLSearchParams(window.location.search);
	search.delete(storageKey);
	const query = search.toString();
	window.location.assign(`${localizedPath(path, value)}${query ? `?${query}` : ""}${window.location.hash}`);
};
