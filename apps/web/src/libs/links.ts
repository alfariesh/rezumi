import type { Locale } from "@rezumi/utils/locale";
import { localeSlug } from "@rezumi/utils/locale";

/** The marketing blog (apps/blog), a site of its own. */
const BLOG_URL = "https://blog.rezumi.app";

/** The languages with articles of their own on the blog, besides English at its root. */
const BLOG_LOCALES: readonly Locale[] = ["id-ID"];

/** The blog's home in the reader's language, or in English when the blog has no articles in it. */
export function blogUrl(locale: string): string {
	const translated = BLOG_LOCALES.find((candidate) => candidate === locale);
	return translated ? `${BLOG_URL}/${localeSlug(translated)}` : BLOG_URL;
}
