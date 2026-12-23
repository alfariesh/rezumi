import type { Locale } from "../i18n/config";
import { defaultLocale } from "../i18n/config";
import { escapeXml } from "./rss";

/** A page in the languages it has articles in, each with its address and the date of its newest article. */
export type SitemapPage = Partial<Record<Locale, { url: string; lastModified: Date }>>;

const versions = (page: SitemapPage) =>
	(Object.keys(page) as Locale[]).flatMap((locale) => {
		const version = page[locale];
		return version ? [{ locale, ...version }] : [];
	});

/** The newest date among the pages, or null when there are none. */
export function newestDate(pages: readonly SitemapPage[]): Date | null {
	return pages
		.flatMap(versions)
		.reduce<Date | null>(
			(latest, { lastModified }) => (!latest || lastModified > latest ? lastModified : latest),
			null,
		);
}

/** A sitemap index, as `/sitemap.xml`. */
export function renderSitemapIndex(sitemaps: readonly { url: string; lastModified: Date | null }[]): string {
	const entries = sitemaps.map(
		({ url, lastModified }) => `	<sitemap>
		<loc>${escapeXml(url)}</loc>${lastModified ? `\n\t\t<lastmod>${lastModified.toISOString()}</lastmod>` : ""}
	</sitemap>`,
	);
	return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</sitemapindex>
`;
}

/** One `<url>` per language of every page, each linked to its other languages as EmDash's article sitemap does. */
export function renderSitemap(pages: readonly SitemapPage[]): string {
	const entries = pages.flatMap((page) => {
		const all = versions(page);
		const fallback = page[defaultLocale] ?? all[0];
		const alternates = [
			...all.map(({ locale, url }) => ({ hreflang: locale as string, url })),
			...(fallback ? [{ hreflang: "x-default", url: fallback.url }] : []),
		].map(
			({ hreflang, url }) =>
				`\n\t\t<xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(url)}" />`,
		);
		return all.map(
			({ url, lastModified }) => `	<url>
		<loc>${escapeXml(url)}</loc>
		<lastmod>${lastModified.toISOString()}</lastmod>${alternates.join("")}
	</url>`,
		);
	});
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}
