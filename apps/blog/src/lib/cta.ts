import type { Locale } from "../i18n/config";
import type { AppDestination } from "./app-links";

/** The calls to action an article can end with: the `cta` field of the posts collection (seed/seed.json). */
const CTA_KINDS = ["build-resume", "portfolio", "ats-checker", "templates"] as const;

export type CtaKind = (typeof CTA_KINDS)[number];

export const CTA_DESTINATIONS: Record<CtaKind, AppDestination> = {
	"build-resume": "register",
	portfolio: "create-portfolio",
	"ats-checker": "ats-checker",
	templates: "templates",
};

/** The article's call to action; `none` hides it, and an unknown or missing value falls back to building a resume. */
export function resolveCta(value: unknown): CtaKind | null {
	if (value === "none") return null;
	return CTA_KINDS.find((kind) => kind === value) ?? "build-resume";
}

/** The languages the panel's pictures exist in; readers of the others see the English sample. */
const PICTURE_LOCALES: readonly Locale[] = ["en", "id", "pt-br"];

/** The sample beside the call to action: a portfolio in the Lugas theme, or a resume in the Meridian template. */
export function ctaPicture(kind: CtaKind, locale: Locale): string {
	const language = PICTURE_LOCALES.includes(locale) ? locale : "en";
	return `/editorial/${kind === "portfolio" ? "lugas" : "meridian"}-${language}.webp`;
}
