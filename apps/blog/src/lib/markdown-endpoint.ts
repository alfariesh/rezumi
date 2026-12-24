import type { Locale } from "../i18n/config";
import type { APIContext, APIRoute } from "astro";
import { decodeSlug, getEmDashCollection, getEmDashEntry, getRequestContext, getSiteSettings } from "emdash";
import { isLocale, locales } from "../i18n/config";
import { translate } from "../i18n/messages";
import { bylineNames, entrySlug } from "./entries";
import { articleMarkdown, llmsTxt } from "./markdown";
import { absoluteUrl, postMarkdownPath, postPath } from "./paths";
import { linkPortfolioPage } from "./portable-text";
import { APP_URL } from "./site";

const LLMS_LIMIT = 100;

/** An editor's session reads drafts: that copy is theirs alone, kept by no cache (as in feed-endpoint.ts). */
function readsDrafts() {
	const request = getRequestContext();
	return Boolean(request?.editMode || request?.preview);
}

function markdownResponse(context: APIContext, body: string, drafts: boolean) {
	return new Response(body, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			"Cache-Control": drafts ? "private, no-store" : "public, max-age=900",
			// A copy of an HTML page: search engines should index the page, not this.
			"X-Robots-Tag": "noindex",
			...(context.url.pathname.endsWith(".md")
				? { Link: `<${absoluteUrl(context.url.pathname.slice(0, -3))}>; rel="canonical"` }
				: {}),
		},
	});
}

/** An article's Markdown copy, served at `/<slug>.md` and `/<locale>/<slug>.md`. */
export function articleMarkdownEndpoint(locale: Locale): APIRoute {
	return async (context) => {
		const slug = decodeSlug(context.params.slug);
		if (!slug) return new Response("Not found", { status: 404 });
		const result = await getEmDashEntry("posts", slug, { locale });
		if (result.error) {
			context.cache?.set(false);
			return new Response("The article is unavailable right now.", { status: 503 });
		}
		const post = result.entry;
		if (!post) return new Response("Not found", { status: 404 });
		// Not translated yet: point to the language the article exists in, as the HTML page does.
		if (result.fallbackLocale && result.fallbackLocale !== locale && isLocale(result.fallbackLocale)) {
			context.cache?.set(false);
			return context.redirect(postMarkdownPath(result.fallbackLocale, slug), 302);
		}
		const drafts = readsDrafts() || result.isPreview;
		context.cache?.set(drafts ? false : result.cacheHint);

		const body = articleMarkdown({
			title: post.data.title,
			excerpt: post.data.excerpt,
			url: absoluteUrl(postPath(locale, entrySlug(post))),
			locale,
			publishedAt: post.data.publishedAt ?? null,
			updatedAt: post.data.updatedAt ?? null,
			authors: bylineNames(post),
			body: linkPortfolioPage(post.data.content ?? []),
		});
		return markdownResponse(context, body, drafts);
	};
}

/** `/llms.txt`: every published article in every language, linked to its Markdown copy. */
export const llmsEndpoint: APIRoute = async (context) => {
	const [settings, lists] = await Promise.all([
		getSiteSettings(),
		Promise.all(
			locales.map(async (locale) => {
				const posts = await getEmDashCollection("posts", {
					locale,
					orderBy: { published_at: "desc" },
					limit: LLMS_LIMIT,
				});
				return [locale, posts] as const;
			}),
		),
	]);
	if (lists.some(([, posts]) => posts.error)) {
		context.cache?.set(false);
		return new Response("The index is unavailable right now.", { status: 503 });
	}
	const drafts = readsDrafts();
	if (drafts) context.cache?.set(false);
	else for (const [, posts] of lists) context.cache?.set(posts.cacheHint);

	const body = llmsTxt({
		title: settings.title ?? "Rezumi Blog",
		summary: translate("en", "meta.homeDescription"),
		about:
			`The blog of Rezumi (${APP_URL}), a free, open-source resume builder with an ATS checker, cover letters, ` +
			`a job application tracker and portfolio pages. Each article below links to a Markdown copy; the HTML page ` +
			`is the same address without \`.md\`. Product documentation: ${APP_URL}/llms.txt`,
		sections: lists.map(([locale, posts]) => ({
			heading: translate("en", `language.${locale}`),
			links: posts.entries.flatMap((entry) =>
				entry.data.publishedAt
					? [
							{
								title: entry.data.title,
								url: absoluteUrl(postMarkdownPath(locale, entrySlug(entry))),
								description: entry.data.excerpt,
							},
						]
					: [],
			),
		})),
	});
	return new Response(body, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": drafts ? "private, no-store" : "public, max-age=900",
		},
	});
};
