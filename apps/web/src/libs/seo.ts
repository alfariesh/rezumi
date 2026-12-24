import { t } from "@lingui/core/macro";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";

/**
 * The server writes every page's canonical link, hreflang alternates, social cards and site-wide structured data into
 * the HTML it sends (apps/server/src/static/web.ts), so crawlers that never run JavaScript see them. Routes only set
 * what changes as the visitor navigates: the title, the description and, where needed, `noindex`.
 */

const appName = "Rezumi";

export const createNoindexFollowMeta = () => ({ name: "robots", content: "noindex, follow" });

const jsonLdEscapes: Record<string, string> = {
	"<": "\\u003C",
	">": "\\u003E",
	"&": "\\u0026",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029",
};

/** JSON for an inline `application/ld+json` script, escaped so no string in it can close the script early. */
export const serializeJsonLd = (data: Record<string, unknown>) =>
	JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (character) => jsonLdEscapes[character] ?? character);

/*
 * In the primary languages these titles and descriptions are written around what people search for in that country, not
 * translated word for word (multibahasa-seo plan, 02-teknis.md §13); seo.test.ts keeps the search words and the lengths.
 * The shared-link pictures show the titles too: rerun `pnpm --filter @rezumi/tooling opengraph:banners` after a change.
 */

/** The homepage's title and description in the active locale. The prerendered page and the route share them. */
export const getHomepageMeta = () => ({
	title: `${t`Resume builder with ATS check and AI tailoring`} | ${appName}`,
	description: t`Build an ATS-friendly resume, tailor it to every job and track each application. Start free, or unlock every template, Word export and AI.`,
});

/** The ATS checker's title and description in the active locale. The prerendered page and the route share them. */
export const getAtsCheckerMeta = () => ({
	title: `${t`Free ATS resume checker`} | ${appName}`,
	// Keep under ~120 characters so Google's mobile SERP snippet is not truncated at 3 lines.
	description: t`Check whether software can read your resume PDF. Runs entirely in your browser, so your file is never uploaded.`,
});

export const getTemplatesMeta = () => ({
	title: `${t`Resume templates with PDF examples`} | ${appName}`,
	description: t`Preview every resume template and download sample PDFs. Free gives you 8 templates; Plus and Pro AI unlock them all, with Word and ODT.`,
});

/** The portfolio builder's title and description in the active locale. The prerendered page and the route share them. */
export const getPortfolioMeta = () => {
	const themeCount = portfolioThemeLineup.length;
	return {
		title: `${t`Free portfolio website builder`} | ${appName}`,
		description: t`Make a free portfolio website from your resume. Add your projects, choose from ${themeCount} themes and share one link. No code, no card needed.`,
	};
};

/**
 * A template's own page: "<Name> resume template", and the template's description (translated, one per template) as the
 * page's description. The prerendered page and the route share them.
 */
export const getTemplatePageMeta = (name: string, description: string) => ({
	title: `${t`${name} resume template`} | ${appName}`,
	description,
});

/** A docs page's title and description. The docs are written in English, so neither is translated. */
export const getDocsMeta = (page: { title: string; description: string }) => ({
	title: `${page.title} | ${appName} Docs`,
	description: page.description,
});
