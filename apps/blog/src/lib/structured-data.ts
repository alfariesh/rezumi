import type { PublicPageContext } from "emdash";
import { APP_URL, SITE_URL } from "./site";

/**
 * The blog's main structured data, replacing EmDash's default (`buildBlogPostingJsonLd` / `buildWebSiteJsonLd` in
 * emdash/src/page/jsonld.ts), which credits every byline as a `Person` and names "Rezumi Blog" as a publisher with no
 * logo. Here the publisher is Rezumi itself, the same Organization (same `@id`) the app describes on rezumi.app, so
 * search engines and AI assistants tie the articles to the product. A byline that is the team is credited as that
 * Organization; any other name stays a Person.
 */

const ORGANIZATION_ID = `${APP_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Mirrors `organization()` in apps/server/src/static/web.ts; the blog keeps its own copy so it builds on its own. */
export const organization = {
	"@type": "Organization",
	"@id": ORGANIZATION_ID,
	name: "Rezumi",
	url: `${APP_URL}/`,
	logo: { "@type": "ImageObject", url: `${APP_URL}/pwa-512x512.png`, width: 512, height: 512 },
	sameAs: [
		"https://github.com/alfariesh/rezumi",
		`${SITE_URL}/`,
		"https://chromewebstore.google.com/detail/rezumi/fiogmglhgeiaaeajahbpmmehgmojbjjo",
	],
} as const;

/** Bylines that mean the company rather than a person ("Rezumi Team", "Tim Rezumi"). */
export function isTeamByline(name: string): boolean {
	return /\brezumi\b/i.test(name);
}

function authors(names: string | null | undefined) {
	const list = (names ?? "")
		.split(",")
		.map((name) => name.trim())
		.filter(Boolean);
	if (list.length === 0) return { "@id": ORGANIZATION_ID };
	const credits = list.map((name) => (isTeamByline(name) ? { "@id": ORGANIZATION_ID } : { "@type": "Person", name }));
	return credits.length === 1 ? credits[0] : credits;
}

type Page = Pick<
	PublicPageContext,
	"pageType" | "canonical" | "title" | "pageTitle" | "description" | "image" | "locale" | "seo" | "articleMeta"
>;

/** The page's `@graph`: an article (BlogPosting) on article pages, the blog (WebSite) everywhere else. */
export function blogStructuredData(page: Page, siteName: string): Record<string, unknown> {
	const website = {
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		name: siteName,
		url: `${SITE_URL}/`,
		publisher: { "@id": ORGANIZATION_ID },
		...(page.locale ? { inLanguage: page.locale } : {}),
	};

	if (page.pageType !== "article" || !page.canonical) {
		return { "@context": "https://schema.org", "@graph": [organization, website] };
	}

	const image = page.seo?.ogImage || page.image;
	const description = page.seo?.ogDescription || page.description;
	const published = page.articleMeta?.publishedTime;
	const modified = page.articleMeta?.modifiedTime || published;
	const article = {
		"@type": "BlogPosting",
		"@id": `${page.canonical}#article`,
		headline: page.seo?.ogTitle ?? page.pageTitle ?? page.title,
		...(description ? { description } : {}),
		...(image ? { image } : {}),
		url: page.canonical,
		mainEntityOfPage: page.canonical,
		...(page.locale ? { inLanguage: page.locale } : {}),
		...(published ? { datePublished: published } : {}),
		...(modified ? { dateModified: modified } : {}),
		author: authors(page.articleMeta?.author),
		publisher: { "@id": ORGANIZATION_ID },
		isPartOf: { "@id": WEBSITE_ID },
	};
	return { "@context": "https://schema.org", "@graph": [organization, website, article] };
}
