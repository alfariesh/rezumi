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

/**
 * Where announcements go: the first try to IndexNow's own address, each retry to the next one. Any of them passes the
 * pages on to every other search engine, so one is enough. They differ in who they turn away: `api.indexnow.org` has
 * answered 429 to the blog's Worker, which shares its outgoing addresses with other sites, while taking the same pages
 * from elsewhere.
 */
export const INDEXNOW_ENDPOINTS = [
	"https://api.indexnow.org/indexnow",
	"https://yandex.com/indexnow",
	"https://www.bing.com/indexnow",
] as const;

/** Minutes to wait before each retry: five of them, the last about 41 hours after the article changed. */
export const INDEXNOW_RETRY_MINUTES = [15, 60, 4 * 60, 12 * 60, 24 * 60] as const;

/** The address for a try, counting from 0. */
export const indexNowEndpoint = (attempt: number) =>
	INDEXNOW_ENDPOINTS[attempt % INDEXNOW_ENDPOINTS.length] ?? INDEXNOW_ENDPOINTS[0];

/** The answers that mean the request itself is wrong (its format, key or addresses), so every search engine says no. */
export const isFinalRefusal = (status: number) => status === 400 || status === 403 || status === 422;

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
