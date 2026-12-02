import { primaryLocales } from "@rezumi/utils/locale";
import { catalogLocales, pseudoLocale, sourceLocale } from "./po";

/** Tier 1 (multibahasa-seo plan, K2): looked after fully, translated with the better model. */
export const tierOneLocales: readonly string[] = primaryLocales.filter((locale) => locale !== sourceLocale);

export const tierOf = (locale: string): 1 | 2 => (tierOneLocales.includes(locale) ? 1 : 2);

/** Every translatable locale: all catalogs but the English source and the pseudo-locale. */
export async function translatableLocales(directory?: string) {
	return (await catalogLocales(directory)).filter((locale) => locale !== sourceLocale && locale !== pseudoLocale);
}
