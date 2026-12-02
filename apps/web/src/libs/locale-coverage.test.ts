import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vite-plus/test";
import { formatter } from "@lingui/format-po";
import { defaultLocale, indexedLocales } from "@rezumi/utils/locale";

/**
 * Where the public pages' words come from: the marketing pages, sign-up and sign-in, onboarding, the language pickers and
 * the page titles. A language listed to search engines (`indexedLocales`) must have every one of them, so Google never
 * sees one of its pages half in English. (multibahasa-seo plan, 02-teknis.md §5)
 */
const publicSources = [
	"src/features/homepage/",
	"src/features/templates/",
	"src/features/ats-checker/",
	"src/features/auth/",
	"src/features/onboarding/",
	"src/features/locale/",
	"src/features/locale-suggest/",
	"src/routes/_home/",
	"src/routes/auth/",
	"src/routes/onboarding",
	"src/libs/seo.ts",
];

const isPublic = (origin: [string, number?]) => publicSources.some((source) => origin[0].startsWith(source));

async function readCatalog(locale: string) {
	const content = await readFile(new URL(`../../locales/${locale}.po`, import.meta.url), "utf8");
	return formatter({}).parse(content, { locale, sourceLocale: defaultLocale, filename: `${locale}.po` });
}

describe("translations of the public pages", () => {
	it.each(indexedLocales.filter((locale) => locale !== defaultLocale))(
		"%s has every public string, so it may be listed to search engines",
		async (locale) => {
			const catalog = await readCatalog(locale);
			const missing = Object.values(catalog)
				.filter((message) => !message.obsolete && !message.translation && (message.origin ?? []).some(isPublic))
				.map((message) => message.message);

			expect(missing).toEqual([]);
		},
	);
});
