// A portfolio theme's sample files on the server: the gallery picture and the whole sample page. Kept apart from the
// page renderer so the marketing homepage can show samples without loading it.
import type { PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import type { Locale } from "@rezumi/utils/locale";
import { localeSlug } from "@rezumi/utils/locale";

/**
 * The languages with theme samples of their own: a person from that country, in that language, for every theme
 * (`tooling/portfolio/personas`). Add one here together with its people and files; the tooling tests check both.
 */
export const portfolioSampleLocales = [
	"en-US",
	"en-GB",
	"id-ID",
	"ms-MY",
	"es-ES",
	"pt-BR",
	"de-DE",
	"fr-FR",
] as const satisfies readonly Locale[];

export type PortfolioSampleLocale = (typeof portfolioSampleLocales)[number];

/** The sample folder for a page language: its address prefix (`id/`) when it has samples, else the English root. */
function sampleFolder(locale: string) {
	const own = portfolioSampleLocales.find((sample) => sample === locale);
	const slug = own ? localeSlug(own) : "";
	return slug && `${slug}/`;
}

/**
 * A theme's gallery picture (`pnpm --filter @rezumi/tooling portfolio:previews`): the top of its sample page with a
 * fictional persona, as a 600w thumbnail and a 1200w picture. Web and the mobile app both show it.
 */
export function portfolioThemePicture(theme: PortfolioTheme, locale: string) {
	const file = `${sampleFolder(locale)}${theme}.webp`;
	return { thumb: `/portfolio-themes/thumb/${file}?v=4`, full: `/portfolio-themes/webp/${file}?v=4` };
}

/**
 * A theme's whole sample page (`pnpm --filter @rezumi/tooling portfolio:samples`): the same persona as its picture, as
 * a still document without script, for a sandboxed preview frame.
 */
export const portfolioThemeSample = (theme: PortfolioTheme, locale: string) =>
	`/portfolio-themes/sample/${sampleFolder(locale)}${theme}.html?v=7`;
