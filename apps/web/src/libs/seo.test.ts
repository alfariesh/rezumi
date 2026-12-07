import type { Locale } from "@rezumi/utils/locale";
import { access, readFile } from "node:fs/promises";
import { afterAll, describe, expect, it } from "vite-plus/test";
import { i18n } from "@lingui/core";
import { formatter } from "@lingui/format-po";
import { defaultLocale, indexedLocales, localeSlug, primaryLocales } from "@rezumi/utils/locale";
import { getAtsCheckerMeta, getHomepageMeta, getTemplatesMeta } from "./seo";

async function activate(locale: Locale) {
	const content = await readFile(new URL(`../../locales/${locale}.po`, import.meta.url), "utf8");
	const catalog = await formatter({}).parse(content, { locale, sourceLocale: defaultLocale, filename: `${locale}.po` });
	const messages = Object.entries(catalog)
		.filter(([, message]) => message.origin?.some(([file]) => file === "src/libs/seo.ts"))
		.map(([id, message]) => [id, message.translation || message.message || ""]);
	i18n.loadAndActivate({ locale, messages: Object.fromEntries(messages) });
}

afterAll(() => i18n.loadAndActivate({ locale: defaultLocale, messages: {} }));

/**
 * What people in each market search for, from Google Ads volumes (multibahasa-seo plan, 02-teknis.md §13). A later
 * translation pass must not lose them: homepage, template gallery, ATS checker.
 */
const searchWords: Partial<Record<Locale, [RegExp, RegExp, RegExp]>> = {
	"en-GB": [/free CV maker/i, /free CV templates/i, /ATS CV checker/i],
	"id-ID": [/buat CV ATS/i, /template CV gratis/i, /cek CV ATS gratis/i],
	"ms-MY": [/buat resume/i, /template resume/i, /ATS resume checker/i],
	"es-ES": [/hacer currículum/i, /plantillas de currículum/i, /ATS checker/i],
	"pt-BR": [/fazer currículo/i, /modelos de currículo/i, /currículo ATS/i],
	"de-DE": [/Lebenslauf kostenlos erstellen/i, /Lebenslauf-Vorlagen/i, /ATS-Check/i],
	"fr-FR": [/CV en ligne gratuit/i, /modèles de CV gratuits/i, /test ATS/i],
};

describe("search titles and descriptions", () => {
	it.each(indexedLocales)("%s fits what Google shows", async (locale) => {
		await activate(locale);
		for (const meta of [getHomepageMeta(), getTemplatesMeta(), getAtsCheckerMeta()]) {
			expect(meta.title.length, meta.title).toBeLessThanOrEqual(60);
			expect(meta.description.length, meta.description).toBeLessThanOrEqual(155);
		}
	});

	it.each(primaryLocales.filter((locale) => locale !== defaultLocale))(
		"%s says what its market searches for",
		async (locale) => {
			await activate(locale);
			const titles = [getHomepageMeta().title, getTemplatesMeta().title, getAtsCheckerMeta().title];
			const words = searchWords[locale];
			expect(words).toBeDefined();
			words?.forEach((word, index) => expect(titles[index]).toMatch(word));
		},
	);
});

describe("shared-link pictures", () => {
	// The server sends a primary language to its own picture (apps/server/src/static/web.ts).
	it.each(primaryLocales)("%s has one per page", async (locale) => {
		const folder = new URL(`../../public/opengraph/${localeSlug(locale) && `${localeSlug(locale)}/`}`, import.meta.url);
		for (const file of ["banner.jpg", "resume-templates.jpg", "ats-checker.jpg"])
			await expect(access(new URL(file, folder))).resolves.toBeUndefined();
	});
});
