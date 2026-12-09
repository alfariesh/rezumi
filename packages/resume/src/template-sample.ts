// A template's sample files on the server. Kept apart from `design-presets` (which pulls in the resume schemas) so
// the marketing homepage and other light pages can show samples without loading the schemas.
import type { Template } from "@rezumi/schema/templates";
import type { Locale } from "@rezumi/utils/locale";
import { localeSlug } from "@rezumi/utils/locale";

/**
 * The languages with samples of their own: a person from that country, in that language, for every template
 * (`tooling/templates/personas`). Add one here together with its people and files; the tooling tests check both.
 */
export const templateSampleLocales = [
	"en-US",
	"de-DE",
	"id-ID",
	"ms-MY",
	"es-ES",
	"fr-FR",
	"pt-BR",
	"en-GB",
] as const satisfies readonly Locale[];

export type TemplateSampleLocale = (typeof templateSampleLocales)[number];

/**
 * A template's sample PDF and its previews, as server paths (`pnpm --filter @rezumi/tooling templates:previews`). A
 * language with its own samples has them in a folder named like its address prefix (`id/`); English sits at the root,
 * and every other language shows it.
 */
export const templateSample = (id: Template, locale: string) => {
	const own = templateSampleLocales.find((sample) => sample === locale);
	const slug = own ? localeSlug(own) : "";
	const folder = slug && `${slug}/`;
	return {
		pdf: `/templates/pdf/${folder}${id}.pdf`,
		/** 600×848 JPEG: builder and letter cards. */
		image: `/templates/jpg/${folder}${id}.jpg`,
		/** 596×843 and 300×424 WebP: the gallery and the homepage. */
		thumbnail: `/templates/thumb/${folder}${id}.webp`,
		smallThumbnail: `/templates/thumb/${folder}${id}-small.webp`,
	};
};
