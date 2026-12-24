import type { DocsIndexEntry } from "./web";
import { env } from "@rezumi/env/server";
import { publicResumeUrl } from "@rezumi/resume/sharing";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";
import { templateLineup, templateSummaries } from "@rezumi/schema/templates";
import { getLocaleAlternates } from "@rezumi/utils/locale";

export const CONTEXT7_ASK_URL = "https://context7.com/api/v2/ask?siteKey=ask_b3fd9335a63f1b21b1a814ac";
const CONTEXT7_ASK_DESCRIPTION = `This site has a search endpoint: ${CONTEXT7_ASK_URL}&query=<URL-encoded question>. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.`;

function appUrl() {
	return env.APP_URL.replace(/\/+$/, "");
}

/** The docs live in the app at /docs (apps/web/src/features/docs), listed on the app's own sitemap. */
function docsUrl() {
	return `${appUrl()}/docs`;
}

function textResponse(body: string) {
	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=UTF-8" },
	});
}

export function handleRobots() {
	const baseUrl = appUrl();
	const body = [
		"User-agent: *",
		"Allow: /",
		"Disallow: /api/rpc",
		"Disallow: /api/auth",
		"Disallow: /mcp",
		"Disallow: /.well-known",
		// A resume's PDF duplicates its web page, and each crawl would render one.
		"Disallow: /api/resumes/",
		// A portfolio's contact card, beacons and forms: nothing there is a page.
		"Disallow: /api/portfolio/",
		// Discovery documents meant for agents and API directories.
		"Allow: /.well-known/integrations.json",
		"Allow: /.well-known/api-catalog",
		"Allow: /.well-known/mcp/server-card.json",
		"Allow: /.well-known/agent-skills/",
		"",
		`Sitemap: ${baseUrl}/sitemap.xml`,
		"",
	].join("\n");

	return textResponse(body);
}

// The marketing pages; resumes whose owners opted in are listed on the sitemap's other pages. The portfolio builder has
// no page until portfolios are open to everyone.
const sitemapPaths = () => [
	"/",
	...(env.PORTFOLIO_MODE === "on" ? ["/portfolio"] : []),
	"/ats-checker",
	"/resume-templates",
];

const escapeXml = (value: string) =>
	value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** An XML document: the prologue, then `lines` inside the `<root …>` element. */
const xmlResponse = (root: string, lines: string[]) =>
	new Response(
		['<?xml version="1.0" encoding="UTF-8"?>', `<${root}>`, ...lines, `</${root.split(" ", 1)[0]}>`, ""].join("\n"),
		{
			headers: { "Content-Type": "application/xml; charset=UTF-8", "Cache-Control": "public, max-age=3600" },
		},
	);

/** The sitemap index: the marketing pages, then resumes and portfolios listed in search engines, 50,000 to a page. */
export async function handleSitemap() {
	const baseUrl = appUrl();
	const [{ countIndexableResumes, SITEMAP_PAGE_SIZE }, { countIndexablePortfolios, PORTFOLIO_SITEMAP_PAGE_SIZE }] =
		await Promise.all([
			import("@rezumi/api/features/resume/web-page"),
			import("@rezumi/api/features/portfolio/public"),
		]);
	const pages = Math.ceil((await countIndexableResumes().catch(() => 0)) / SITEMAP_PAGE_SIZE);
	const portfolioPages = Math.ceil((await countIndexablePortfolios().catch(() => 0)) / PORTFOLIO_SITEMAP_PAGE_SIZE);
	const sitemaps = [
		`${baseUrl}/sitemaps/pages.xml`,
		`${baseUrl}/sitemaps/templates.xml`,
		...Array.from({ length: pages }, (_, page) => `${baseUrl}/sitemaps/resumes-${page + 1}.xml`),
		...Array.from({ length: portfolioPages }, (_, page) => `${baseUrl}/sitemaps/portfolios-${page + 1}.xml`),
	];
	return xmlResponse(
		'sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
		sitemaps.map((loc) => `  <sitemap><loc>${escapeXml(loc)}</loc></sitemap>`),
	);
}

/**
 * `<url>` entries for pages with an address per language, in the languages listed to search engines
 * (`indexedLocalesFor`): each address once, dated when the deploy recorded its last change, with the same set of
 * hreflang alternates.
 */
function localizedUrlEntries(baseUrl: string, paths: readonly string[], lastmod: Record<string, string>) {
	const lastmodLine = (href: string) => {
		const date = lastmod[new URL(href).pathname];
		return date ? [`    <lastmod>${escapeXml(date)}</lastmod>`] : [];
	};
	return paths.flatMap((path) => {
		const languages = getLocaleAlternates(`${baseUrl}${path}`);
		const alternates = languages.map(
			({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>`,
		);
		// x-default shares the English URL, so each address appears once.
		return [...new Set(languages.map(({ href }) => href))].map((href) =>
			["  <url>", `    <loc>${escapeXml(href)}</loc>`, ...lastmodLine(href), ...alternates, "  </url>"].join("\n"),
		);
	});
}

const LOCALIZED_URLSET =
	'urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"';

/** `/sitemaps/templates.xml`: each template's own page, in the languages with their own samples. */
export function handleTemplatesSitemap(lastmod: Record<string, string> = {}) {
	const paths = templateLineup.map((template) => `/resume-templates/${template}`);
	return xmlResponse(LOCALIZED_URLSET, localizedUrlEntries(appUrl(), paths, lastmod));
}

/**
 * The marketing pages, once for each language listed to search engines (`indexedLocales`), each at its own address
 * with the same set of alternates; then the docs pages (`docsPaths`), which are written in English only. `lastmod`
 * gives the day a page's content last changed, by path (`/de/ats-checker`), as the deploy recorded it
 * (tooling/seo/page-dates.ts); a page it doesn't know has no date.
 */
export function handlePagesSitemap(docsPaths: string[] = [], lastmod: Record<string, string> = {}) {
	const baseUrl = appUrl();
	const urls = localizedUrlEntries(baseUrl, sitemapPaths(), lastmod);
	const docs = docsPaths.map((path) => {
		const date = lastmod[path];
		const loc = `<loc>${escapeXml(`${baseUrl}${path}`)}</loc>`;
		return date ? `  <url>${loc}<lastmod>${escapeXml(date)}</lastmod></url>` : `  <url>${loc}</url>`;
	});
	return xmlResponse(LOCALIZED_URLSET, [...urls, ...docs]);
}

/** `/sitemaps/resumes-<n>.xml`: one page of resumes listed in search engines. */
export async function handleResumesSitemap(page: number) {
	const baseUrl = appUrl();
	const { listIndexableResumes } = await import("@rezumi/api/features/resume/web-page");
	const resumes = Number.isInteger(page) && page >= 1 ? await listIndexableResumes(page - 1) : [];
	if (resumes.length === 0) return new Response("Not Found", { status: 404 });
	return xmlResponse(
		'urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
		resumes.map(
			(resume) =>
				// A primary resume's address is /<username>, as its page's canonical says.
				`  <url><loc>${escapeXml(publicResumeUrl(baseUrl, resume))}</loc><lastmod>${resume.updatedAt.toISOString()}</lastmod></url>`,
		),
	);
}

/** `/sitemaps/portfolios-<n>.xml`: one page of portfolios listed in search engines, each at `/<username>`. */
export async function handlePortfoliosSitemap(page: number, trustedClient?: string) {
	const { publicPortfolioRequestAllowed, tooManyPortfolioRequests } =
		await import("@rezumi/api/features/portfolio/public-limit");
	if (!(await publicPortfolioRequestAllowed(trustedClient))) return tooManyPortfolioRequests();
	const baseUrl = appUrl();
	const { listIndexablePortfolios } = await import("@rezumi/api/features/portfolio/public");
	const portfolios = Number.isInteger(page) && page >= 1 ? await listIndexablePortfolios(page - 1) : [];
	if (portfolios.length === 0) return new Response("Not Found", { status: 404 });
	return xmlResponse(
		'urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
		// Each portfolio's home, then its works' own pages (Phase 13, B2), with the portfolio's last change.
		portfolios.flatMap((portfolio) => {
			const home = `${baseUrl}/${encodeURIComponent(portfolio.username)}`;
			const lastmod = portfolio.updatedAt.toISOString();
			return [home, ...portfolio.workSlugs.map((slug) => `${home}/work/${encodeURIComponent(slug)}`)].map(
				(loc) => `  <url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`,
			);
		}),
	);
}

/** The docs pages by sidebar group, each linked to its Markdown copy, for `/llms.txt`. */
function docsIndexLines(baseUrl: string, pages: DocsIndexEntry[]) {
	const groups = new Map<string, DocsIndexEntry[]>();
	for (const page of pages) groups.set(page.group, [...(groups.get(page.group) ?? []), page]);
	return [...groups].flatMap(([group, entries]) => [
		"",
		`### ${group}`,
		"",
		...entries.map(
			(page) => `- [${page.title}](${baseUrl}${page.markdown})${page.description ? `: ${page.description}` : ""}`,
		),
	]);
}

/** `/llms.txt`: what Rezumi is, its facts and prices, and every docs page; `docsPages` comes from the web build. */
export function handleLlms(docsPages: DocsIndexEntry[] = []) {
	const baseUrl = appUrl();
	const portfolio = env.PORTFOLIO_MODE === "on";
	const body = [
		"# Rezumi",
		"",
		`> Rezumi is a resume builder${portfolio ? ", a portfolio website builder" : ""} and ${portfolio ? "a " : ""}job search workspace. Write a resume in an editor beside a live page, pick one of ${templateLineup.length} templates, check that applicant tracking systems can read it, tailor it to a job posting, and share it at a public link or download it.${portfolio ? " Publish a portfolio website from the same details at rezumi.app/<username>." : ""} Start on the free plan; paid plans are monthly or yearly subscriptions you can cancel any time, or QRIS plans in Rupiah from Indonesia.`,
		"",
		"## Search",
		"",
		CONTEXT7_ASK_DESCRIPTION,
		"",
		"## Product",
		"",
		`- [Homepage](${baseUrl}/): what Rezumi does, with answers to common questions.`,
		...(portfolio
			? [
					`- [Portfolio website builder](${baseUrl}/portfolio): make a free portfolio website from a resume or profile, with ${portfolioThemeLineup.length} themes, a page for each project, and what the free plan and Plus include. How to use it: ${docsUrl()}/guides/creating-a-portfolio`,
				]
			: []),
		`- [Resume templates](${baseUrl}/resume-templates): browse all ${templateLineup.length} templates, compare layouts and download sample PDFs.`,
		`- [ATS checker](${baseUrl}/ats-checker): a free tool that shows the text applicant tracking systems extract from a resume PDF and what to fix. It runs in the browser; the file is never uploaded.`,
		`- [Get started](${baseUrl}/dashboard): create an account and a first resume.`,
		"- [Blog](https://blog.rezumi.app/): practical guides on resumes, applications and interviews. Its own index, with a Markdown copy of each article: https://blog.rezumi.app/llms.txt",
		"",
		"## Facts",
		...(env.BILLING_MODE === "on"
			? []
			: ["- Plus, Pro AI and Rezumi AI trial credits are coming soon. Paid plan limits are not active yet."]),
		"",
		"- Plans (by card in US dollars, before tax, which the checkout adds): Free ($0: 3 active resumes and 3 cover letters, 8 templates, every icon style, PDF without a watermark, ATS check, job tracker, 5 AI credits to try); Plus ($4.99 a month or $39 a year: 50 resumes and letters, every template, tool logos in skills, Word and ODT, custom styles, MCP and API); Pro AI ($9.99 a month or $79 a year: everything in Plus and 100 AI credits every month, no API key needed). Card plans are subscriptions you can cancel any time; access lasts until the paid period ends. A first Plus subscription starts with a 7-day free trial.",
		"- Paying from Indonesia: QRIS in Rupiah from any bank or e-wallet app, at a final price with no tax added: Plus Rp29.000 for 30 days or Rp249.000 for a year; Pro AI Rp59.000 for 30 days or Rp499.000 for a year. QRIS plans don't renew on their own; paying again adds the time after the current plan. A card in US dollars is the other choice there.",
		...(portfolio
			? [
					"- Portfolio: every account can publish a web portfolio at rezumi.app/<username>. Free: 1 portfolio, 2 themes, up to 6 works, 100 MB of pictures and PDFs, and a Made with Rezumi badge. Plus and Pro AI: every theme and intro effect, hide the badge, your own domain, up to 50 works, 1 GB of pictures and PDFs.",
				]
			: []),
		"- Export: PDF, Markdown and JSON on every plan; Word (DOCX) and ODT with Plus and Pro AI.",
		"- Import: PDF, LinkedIn data export, JSON Resume, Rezumi JSON; Word files with an AI provider.",
		"- Sharing: private by default; a public link or a password-protected link, changeable at any time.",
		"- AI: credits included with Pro AI, or the user's own API key on any plan (OpenAI, Anthropic, Google Gemini, OpenRouter, Ollama and others). Nothing is sent to an AI service without one of them.",
		"- Also includes: cover letters, a job application tracker, version history, passkeys and two-factor authentication.",
		"- Languages: the interface is available in more than 50 languages.",
		"",
		"## Templates",
		"",
		"Each template has its own page with a sample in several languages, its layout, fonts and the plan that includes it.",
		"",
		...templateLineup.map(
			(template) =>
				`- [${template.charAt(0).toUpperCase() + template.slice(1)}](${baseUrl}/resume-templates/${template}): ${templateSummaries[template]}`,
		),
		"",
		"## Documentation",
		"",
		`- [Documentation](${docsUrl()}): guides for using Rezumi.`,
		`- [API guide](${docsUrl()}/guides/using-the-api)`,
		`- [OpenAPI specification](${baseUrl}/openapi.json)`,
		`- [Resume JSON schema](${baseUrl}/schema.json)`,
		`- [MCP server guide](${docsUrl()}/guides/using-the-mcp-server): connect any MCP client to ${baseUrl}/mcp with OAuth or an API key.`,
		`- [Agent skills](${docsUrl()}/guides/using-agent-skills): eight job-search skills, also listed at ${baseUrl}/.well-known/agent-skills/index.json.`,
		`- [Integrations](${baseUrl}/.well-known/integrations.json): every API and MCP surface with its authentication.`,
		...(docsPages.length > 0
			? [
					`- [All docs in one file](${baseUrl}/llms-full.txt): every page below as Markdown.`,
					"",
					"## Docs pages",
					"",
					"Each link is the page's Markdown copy; the same address without `.md` is the web page.",
					...docsIndexLines(baseUrl, docsPages),
				]
			: []),
		"",
	].join("\n");

	return textResponse(body);
}
