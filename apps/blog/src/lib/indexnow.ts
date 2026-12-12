import type { Locale } from "../i18n/config";
import { defaultLocale, isLocale } from "../i18n/config";
import { absoluteUrl, feedPath, homePath, postPath } from "./paths";
import { SITE_URL } from "./site";

/**
 * IndexNow tells Bing (and through it Copilot and other assistants that search with Bing), Yandex, Seznam and Naver
 * that a page changed, so they recrawl it now instead of on their next visit. The blog sends the article, its
 * language's home and feed whenever an article is published or unpublished. The key is public by design: search
 * engines read it back from `/<key>.txt` (apps/blog/public) to check the request comes from the site. It is the same
 * key as the app's (tooling/seo/indexnow.ts); IndexNow checks it per host.
 */
export const INDEXNOW_KEY = "a3d5cb3ad4e725d124750090a43281b5";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/** The pages a published or unpublished article changes, or none when the record is not a routable article. */
export function changedUrls(content: Record<string, unknown>): string[] {
	const slug = typeof content.slug === "string" ? content.slug : null;
	if (!slug) return [];
	const locale: Locale = isLocale(content.locale) ? content.locale : defaultLocale;
	return [postPath(locale, slug), homePath(locale), feedPath(locale)].map((path) => absoluteUrl(path));
}

export function indexNowBody(urls: readonly string[]) {
	const host = new URL(SITE_URL).host;
	return { host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList: [...urls] };
}
