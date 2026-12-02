import type { Locale } from "@rezumi/utils/locale";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { formatter } from "@lingui/format-po";
import { defaultLocale, indexedLocales, nativeLocaleName } from "@rezumi/utils/locale";

/** The language banner's source messages, declared for extraction in apps/web's `locale-suggest/source-text.ts`. */
export const bannerSourceMessages = {
	label: "Language options",
	question: "See this page in {language}?",
	action: "Switch to {language}",
	actionShort: "Switch",
	close: "Close",
} as const;

export type BannerMessages = Record<keyof typeof bannerSourceMessages, string>;

/**
 * The banner's words in each language listed to search engines, with {language} filled in with that language's own
 * name. A language with any of them untranslated is left out, so the banner never offers a language in English.
 */
export async function generateBannerCatalog(catalogDirectory: string, locales: readonly Locale[] = indexedLocales) {
	const result: Partial<Record<Locale, BannerMessages>> = {};
	for (const locale of locales.filter((locale) => locale !== defaultLocale)) {
		const filename = join(catalogDirectory, `${locale}.po`);
		const catalog = await formatter().parse(await readFile(filename, "utf8"), {
			locale,
			sourceLocale: defaultLocale,
			filename,
		});
		const messages = Object.values(catalog).filter((message) => !message.obsolete && !message.context);
		const entries = Object.entries(bannerSourceMessages).map(([key, source]) => {
			const translation = messages.find((message) => message.message === source)?.translation?.trim();
			return [key, translation?.replaceAll("{language}", nativeLocaleName(locale))] as const;
		});
		if (entries.every(([, value]) => value)) result[locale] = Object.fromEntries(entries) as BannerMessages;
	}
	return result;
}
