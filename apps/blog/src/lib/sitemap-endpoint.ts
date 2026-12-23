import type { Locale } from "../i18n/config";
import type { SitemapPage } from "./sitemap";
import type { APIContext, APIRoute } from "astro";
import { getEmDashCollection, getRequestContext, getTaxonomyTermsWithCacheHint } from "emdash";
import { locales } from "../i18n/config";
import { flattenTerms } from "./loaders";
import { absoluteUrl, categoryPath, homePath, SITEMAP_PATHS } from "./paths";
import { newestDate, renderSitemap, renderSitemapIndex } from "./sitemap";

/** An editor's session reads drafts: that copy is theirs alone, kept by no cache (as in feed-endpoint.ts). */
function readsDrafts() {
	const request = getRequestContext();
	return Boolean(request?.editMode || request?.preview);
}

function xmlResponse(body: string) {
	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": readsDrafts() ? "private, no-store" : "public, max-age=3600",
		},
	});
}

function unavailable(context: APIContext) {
	context.cache?.set(false);
	return new Response("The sitemap is unavailable right now.", { status: 503 });
}

/** The newest article of a language, by publication or by last edit; null when it has none. */
async function newestArticle(
	context: APIContext,
	locale: Locale,
	field: "published_at" | "updated_at",
	category?: string,
): Promise<Date | null> {
	const posts = await getEmDashCollection("posts", {
		locale,
		orderBy: { [field]: "desc" },
		limit: 1,
		...(category ? { where: { category } } : {}),
	});
	if (posts.error) throw posts.error;
	context.cache?.set(readsDrafts() ? false : posts.cacheHint);
	const data = posts.entries[0]?.data;
	if (!data?.publishedAt) return null;
	return field === "updated_at" ? data.updatedAt : data.publishedAt;
}

/**
 * The home and topic pages search engines may index: like the pages themselves (`localesWithPosts` in loaders.ts), a
 * language, or a topic in a language, is listed once it has an article.
 */
async function loadPages(context: APIContext): Promise<SitemapPage[]> {
	const home: SitemapPage = {};
	const topics = new Map<string, SitemapPage>();
	for (const locale of locales) {
		const published = await newestArticle(context, locale, "published_at");
		if (!published) continue;
		home[locale] = { url: absoluteUrl(homePath(locale)), lastModified: published };

		const terms = await getTaxonomyTermsWithCacheHint("category", { locale, includeCounts: false });
		if (!readsDrafts()) context.cache?.set(terms.cacheHint);
		for (const term of flattenTerms(terms.data)) {
			const lastModified = await newestArticle(context, locale, "published_at", term.slug);
			if (!lastModified) continue;
			const key = term.translationGroup ?? term.id;
			topics.set(key, {
				...topics.get(key),
				[locale]: { url: absoluteUrl(categoryPath(locale, term.slug)), lastModified },
			});
		}
	}
	return [home, ...topics.values()];
}

/** `/sitemap.xml`: EmDash's own index lists only its collections, so the blog's adds the home and topic pages. */
export const sitemapIndexEndpoint: APIRoute = async (context) => {
	try {
		const [pages, edits] = await Promise.all([
			loadPages(context),
			Promise.all(locales.map((locale) => newestArticle(context, locale, "updated_at"))),
		]);
		const newestEdit = edits.reduce((latest, date) => (!latest || (date && date > latest) ? date : latest), null);
		// Before the first article both sitemaps would be empty, and search engines report an empty one as an error.
		const sitemaps = newestEdit
			? [
					{ url: absoluteUrl(SITEMAP_PATHS.posts), lastModified: newestEdit },
					{ url: absoluteUrl(SITEMAP_PATHS.topics), lastModified: newestDate(pages) },
				]
			: [];
		return xmlResponse(renderSitemapIndex(sitemaps));
	} catch {
		return unavailable(context);
	}
};

/** `/sitemap-topics.xml`: the home and topic pages. */
export const topicSitemapEndpoint: APIRoute = async (context) => {
	try {
		return xmlResponse(renderSitemap(await loadPages(context)));
	} catch {
		return unavailable(context);
	}
};
