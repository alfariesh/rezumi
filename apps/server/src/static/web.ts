import type { Locale } from "@rezumi/utils/locale";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { serveStatic } from "@hono/node-server/serve-static";
import { env } from "@rezumi/env/server";
import { jsonLdScript, socialMetaTags } from "@rezumi/pdf/web-page-document";
import { templateSample } from "@rezumi/resume/template-sample";
import { currencyForLocale, FREE_PORTFOLIO_THEMES, PLANS, toMajorUnits } from "@rezumi/schema/billing";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";
import { formerTemplateSuccessor, templateLineup, templateSchema, templateSummaries } from "@rezumi/schema/templates";
import { isAppSectionPath, RESERVED_PROFILE_SEGMENTS, RESERVED_SEGMENTS } from "@rezumi/utils/app-paths";
import {
	defaultLocale,
	getLocaleAlternates,
	hreflangFor,
	indexedLocales,
	indexedLocalesFor,
	isIndexedLocale,
	isLocale,
	isLocalizedPagePath,
	localeSchema,
	localeSlug,
	localizedPath,
	localizedUrl,
	primaryLocales,
	splitLocalePath,
} from "@rezumi/utils/locale";
import { escapeHtml } from "@rezumi/utils/string";
import { CONTEXT7_ASK_URL } from "./seo";

function resolveWebDistPath() {
	const candidates = [
		// Source layout: apps/server/src/static/web.ts -> apps/web/dist
		fileURLToPath(new URL("../../../web/dist", import.meta.url)),
		// Bundled layout: apps/server/dist/index.mjs -> apps/web/dist
		fileURLToPath(new URL("../../web/dist", import.meta.url)),
	];
	const [fallback] = candidates;
	if (!fallback) throw new Error("Could not resolve web dist path");

	return candidates.find((candidate) => existsSync(candidate)) ?? fallback;
}

const staticRoot = resolveWebDistPath();
const indexHtmlPath = `${staticRoot}/index.html`;
// The marketing pages prerendered per locale by the web build (apps/web/vite.config.ts), as <page>/<locale>.html, kept
// beside dist/ so they're never served at an address of their own.
const prerenderRoot = `${staticRoot}-prerender`;
/**
 * Marketing pages the SPA owns that search engines should index.
 *
 * Without an entry here the fallback below returns 404 for the path in production — the dev Vite
 * server serves the shell for anything, so this failure only ever shows up once deployed.
 */
const indexableAppPaths = new Set(["/ats-checker", "/portfolio", "/resume-templates"]);
/**
 * Public pages the SPA owns that must stay out of search results: the page the browser opens when the Rezumi extension is
 * removed (`chrome.runtime.setUninstallURL`). Served like an app page: the shell, `noindex, follow`.
 */
const noindexPublicPaths = new Set(["/extension/removed"]);
const reservedPublicResumeSegments = new Set<string>(RESERVED_SEGMENTS);

function isAssetPath(pathname: string): boolean {
	return pathname.split("/").pop()?.includes(".") ?? false;
}

function getPathSegments(pathname: string) {
	return pathname.split("/").filter(Boolean);
}

export function isPublicResumePath(pathname: string): boolean {
	const segments = getPathSegments(pathname);
	const [firstSegment] = segments;

	return segments.length === 2 && firstSegment !== undefined && !reservedPublicResumeSegments.has(firstSegment);
}

// Single-segment addresses the app or the server answer themselves, so they can never be a username's page.
const reservedProfileSegments = RESERVED_PROFILE_SEGMENTS;

/** `/<username>`: an account's primary resume. */
export function isProfilePath(pathname: string): boolean {
	const segments = getPathSegments(pathname);
	const [segment] = segments;
	return segments.length === 1 && segment !== undefined && !reservedProfileSegments.has(segment);
}

const GTAG_SCRIPT_URL = "https://www.googletagmanager.com/gtag/js";

/**
 * Scripts run only from the app's own files and the inline scripts of the page served, allowed by hash; `wasm-unsafe-eval`
 * lets the PDF engine (Forme, WebAssembly) start. Pictures, avatars and fonts can live on any https host (a resume's
 * picture URL, a sign-in provider's avatar) and the PDF engine fetches them, so images, fonts and connections stay open
 * to https. Recordings, previews and workers use blob: URLs. Cloudflare Web Analytics, when turned on for the zone, injects
 * its real-user metrics beacon from static.cloudflareinsights.com. A page carrying the Google Analytics tag (see
 * `analyticsTag`) may also load gtag.js from www.googletagmanager.com; its hits go out over https, already allowed.
 */
export function contentSecurityPolicy(html = "") {
	const inlineScripts = html.matchAll(
		/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g,
	);
	const hashes = [...inlineScripts].map(
		([, body]) =>
			`'sha256-${createHash("sha256")
				.update(body ?? "")
				.digest("base64")}'`,
	);
	return [
		"default-src 'self'",
		[
			"script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com",
			...(html.includes(GTAG_SCRIPT_URL) ? ["https://www.googletagmanager.com"] : []),
			...hashes,
		].join(" "),
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob: https:",
		"font-src 'self' data: https:",
		"connect-src 'self' data: blob: https:",
		"media-src 'self' data: blob:",
		"worker-src 'self' blob:",
		"frame-src 'self' blob:",
		"frame-ancestors 'none'",
		"base-uri 'self'",
		// Print and template previews show a PDF from a blob: URL, which Chromium's viewer loads as a plugin.
		"object-src blob:",
	].join("; ");
}

export const BASE_SECURITY_HEADERS = {
	Link: `<${CONTEXT7_ASK_URL}>; rel="search"; type="text/plain"; title="Search rezumi.app"`,
	"X-Frame-Options": "DENY",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Content-Security-Policy": contentSecurityPolicy(),
};

/**
 * Preload links for the stylesheet and fonts a page's <head> loads. Cloudflare sends them ahead of the page as 103 Early
 * Hints, so they download while the origin is still answering.
 */
function preloadLinks(html: string) {
	const end = html.indexOf("</head>");
	const head = end === -1 ? html : html.slice(0, end);
	return [...head.matchAll(/<link\b[^>]*>/g)].flatMap(([tag]) => {
		const href = tag.match(/\bhref="(\/assets\/[^"]+)"/)?.[1];
		// The preload must share the tag's CORS mode, or the browser downloads the file twice.
		const cors = /\scrossorigin\b/.test(tag) ? "; crossorigin" : "";
		if (href && /\brel="stylesheet"/.test(tag)) return [`<${href}>; rel=preload; as=style${cors}`];
		if (href && /\brel="preload"/.test(tag) && /\bas="font"/.test(tag))
			return [`<${href}>; rel=preload; as=font${cors}`];
		return [];
	});
}

// The EEA, the UK and Switzerland: analytics there sends cookieless pings only, since the site asks no consent.
const CONSENT_REGIONS = [
	"AT",
	"BE",
	"BG",
	"HR",
	"CY",
	"CZ",
	"DK",
	"EE",
	"FI",
	"FR",
	"DE",
	"GR",
	"HU",
	"IE",
	"IT",
	"LV",
	"LT",
	"LU",
	"MT",
	"NL",
	"PL",
	"PT",
	"RO",
	"SK",
	"SI",
	"ES",
	"SE",
	"IS",
	"LI",
	"NO",
	"GB",
	"CH",
];

/**
 * The Google Analytics 4 tag for `id`. Advertising storage and signals stay off everywhere; analytics cookies are off in
 * the consent regions. Automatic page views are off: the app sends its own with the route's pattern for an address
 * (apps/web/src/libs/analytics.ts), so resume names and ids in titles and paths never reach Google. That needs three
 * settings in GA: turn off "page changes based on browser history events" and "Site search" (it sends the text of `?q=`
 * and `?query=`) in the stream's enhanced measurement, and "Ignore duplicate instances of on-page configuration" in the
 * Google tag's settings (while it is on, Google drops this `config`, `send_page_view: false` included, and sends its own
 * page views with the real address).
 */
function analyticsTag(id: string, locale?: Locale) {
	const consent = JSON.stringify({
		ad_storage: "denied",
		ad_user_data: "denied",
		ad_personalization: "denied",
		analytics_storage: "granted",
	});
	const regional = JSON.stringify({ analytics_storage: "denied", region: CONSENT_REGIONS });
	// The page's language rides on every event (`site_language`, a custom dimension in GA); the app sets it again once it
	// knows the language (apps/web/src/libs/analytics.ts).
	const config = JSON.stringify({
		send_page_view: false,
		allow_google_signals: false,
		...(locale ? { site_language: locale } : {}),
	});
	return `<script async src="${GTAG_SCRIPT_URL}?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("consent","default",${consent});gtag("consent","default",${regional});gtag("js",new Date());gtag("config","${id}",${config});</script>`;
}

/** Adds the analytics tag to a page's <head> when the deployment has a measurement ID. */
function withAnalytics(html: string, analytics: boolean, locale?: Locale) {
	const id = env.GOOGLE_ANALYTICS_ID;
	if (!analytics || !id) return html;
	return html.replace("<head>", () => `<head>${analyticsTag(id, locale)}`);
}

/**
 * An HTML page whose policy allows exactly the inline scripts of its template. Hashes come from the template before
 * any resume-derived markup goes in, so text that slipped past escaping could never allow itself.
 */
function htmlResponse(
	html: string,
	headers: Record<string, string>,
	template = html,
	status = 200,
	analytics = false,
	locale?: Locale,
) {
	const page = withAnalytics(html, analytics, locale);
	const tagged = withAnalytics(template, analytics, locale);
	const verification = new URL(CONTEXT7_ASK_URL).searchParams.get("siteKey") ?? "";
	// Context7 Ask is announced here, in the Link header and in /llms.txt, never in the page's text: hidden English
	// words before every page's heading, in all languages, are what search engines call hidden text.
	const body = page.replace(
		"</head>",
		() => `<meta name="context7-site-verification" content="${verification}"></head>`,
	);
	return new Response(body, {
		status,
		headers: {
			...headers,
			Link: [headers.Link, ...preloadLinks(tagged)].filter(Boolean).join(", "),
			// Pages name the current build's assets, so a release can purge this tag from Cloudflare's cache.
			"Cache-Tag": "html",
			"Content-Security-Policy": contentSecurityPolicy(tagged),
		},
	});
}

// The English copy, for a build without prerendered pages; a prerendered page carries its own locale's title and
// description, and the social cards reuse them.
const ROOT_TITLE = "Resume builder with ATS check and AI tailoring | Rezumi";
const ROOT_DESCRIPTION =
	"Build an ATS-friendly resume, tailor it to every job and track each application. Start free, or unlock every template, Word export and AI.";
const PORTFOLIO_TITLE = "Free portfolio website builder | Rezumi";
const PORTFOLIO_DESCRIPTION = `Make a free portfolio website from your resume. Add your projects, choose from ${portfolioThemeLineup.length} themes and share one link. No code, no card needed.`;
const ATS_CHECKER_TITLE = "Free ATS resume checker | Rezumi";
const ATS_CHECKER_DESCRIPTION =
	"Check whether software can read your resume PDF. Runs entirely in your browser, so your file is never uploaded.";
const TEMPLATES_TITLE = "Resume templates with PDF examples | Rezumi";
const TEMPLATES_DESCRIPTION =
	"Preview every resume template and download sample PDFs. Free gives you 8 templates; Plus and Pro AI unlock them all, with Word and ODT.";

type StructuredData = Record<string, unknown>;

/** Who makes Rezumi, referenced by id from every page's structured data. */
function organization(origin: string): StructuredData {
	return {
		"@type": "Organization",
		"@id": `${origin}/#organization`,
		name: "Rezumi",
		url: `${origin}/`,
		contactPoint: { "@type": "ContactPoint", contactType: "support", email: "hi@rezumi.app" },
		logo: { "@type": "ImageObject", url: `${origin}/pwa-512x512.png`, width: 512, height: 512 },
		// Rezumi's own places elsewhere, so search engines and AI assistants tie the name to this site and not to "resume".
		sameAs: [
			"https://github.com/alfariesh/rezumi",
			"https://blog.rezumi.app/",
			"https://chromewebstore.google.com/detail/rezumi/fiogmglhgeiaaeajahbpmmehgmojbjjo",
		],
	};
}

/** A page's address in a locale, for structured data. */
const pageUrlIn = (origin: string, path: string, locale: Locale) => `${origin}${localizedPath(path, locale)}`;

/**
 * The hosted plans as the page in `locale` sells them (features/homepage/plans.ts and @rezumi/schema/billing): monthly
 * card subscriptions in US dollars, before tax, or on the Indonesian pages 30-day QRIS passes in Rupiah, final price.
 */
function planOffers(locale: Locale): StructuredData[] {
	const currency = currencyForLocale(locale);
	const qris = currency === "idr";
	const price = (plan: "plus" | "pro-ai") => String(toMajorUnits(PLANS[plan].prices.month[currency], currency));
	const priceCurrency = currency.toUpperCase();
	return [
		{ "@type": "Offer", name: "Free", price: "0", priceCurrency },
		{
			"@type": "Offer",
			name: "Plus",
			price: price("plus"),
			priceCurrency,
			description: qris
				? "30-day pass paid by QRIS, final price"
				: "Monthly subscription, before tax; the first 7 days are free",
		},
		{
			"@type": "Offer",
			name: "Pro AI",
			price: price("pro-ai"),
			priceCurrency,
			description: qris ? "30-day pass paid by QRIS, final price" : "Monthly subscription, before tax",
		},
	];
}

function homepageStructuredData(origin: string, locale: Locale, description: string): StructuredData {
	const rootUrl = pageUrlIn(origin, "/", locale);
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "WebSite",
				"@id": `${origin}/#website`,
				name: "Rezumi",
				url: `${origin}/`,
				inLanguage: indexedLocales.map(hreflangFor),
				publisher: { "@id": `${origin}/#organization` },
			},
			{
				"@type": ["SoftwareApplication", "WebApplication"],
				name: "Rezumi",
				url: rootUrl,
				description,
				applicationCategory: "BusinessApplication",
				operatingSystem: "Web",
				isAccessibleForFree: true,
				inLanguage: hreflangFor(locale),
				offers: planOffers(locale),
				publisher: { "@id": `${origin}/#organization` },
				featureList: [
					"Resume editor with a live page preview",
					...(env.PORTFOLIO_MODE === "on"
						? [`Portfolio website builder with ${portfolioThemeLineup.length} themes and a page for each project`]
						: []),
					`${templateLineup.length} templates`,
					"PDF, Word (DOCX), Markdown and JSON export",
					"Import from PDF, LinkedIn and JSON Resume, or Word with an AI provider",
					"ATS readability checker",
					"Public or password-protected sharing links",
					"Cover letters and a job application tracker",
					"AI assistant with included credits or your own API key",
				],
			},
		],
	};
}

function atsCheckerStructuredData(origin: string, locale: Locale, description: string): StructuredData {
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "WebApplication",
				name: "ATS Checker",
				url: pageUrlIn(origin, "/ats-checker", locale),
				description,
				inLanguage: hreflangFor(locale),
				applicationCategory: "BusinessApplication",
				operatingSystem: "Web",
				isAccessibleForFree: true,
				offers: { "@type": "Offer", price: "0", priceCurrency: currencyForLocale(locale).toUpperCase() },
				isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "Rezumi", url: `${origin}/` },
				provider: { "@id": `${origin}/#organization` },
			},
		],
	};
}

/** The portfolio builder as an application of its own, so a search engine or assistant can name it and its price. */
function portfolioStructuredData(origin: string, locale: Locale, description: string): StructuredData {
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": ["SoftwareApplication", "WebApplication"],
				name: "Rezumi portfolio website builder",
				url: pageUrlIn(origin, "/portfolio", locale),
				description,
				inLanguage: hreflangFor(locale),
				applicationCategory: "DesignApplication",
				operatingSystem: "Web",
				isAccessibleForFree: true,
				offers: planOffers(locale),
				isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "Rezumi", url: `${origin}/` },
				publisher: { "@id": `${origin}/#organization` },
				featureList: [
					"Fills in experience, education and skills from a resume or profile",
					`${portfolioThemeLineup.length} themes, ${FREE_PORTFOLIO_THEMES.length} of them free`,
					"A page with its own address for each project",
					"Pictures, metrics, video, PDFs and embeds",
					"Contact form, password protection and a business card with a QR code",
					"Visitor statistics",
					"Your own domain with a paid plan",
				],
			},
		],
	};
}

type PageSeoOptions = {
	/** The page's plain address: the default locale's, and the base of every language's address. */
	pageUrl: string;
	locale: Locale;
	/** Already HTML-escaped, as the page's own <title> and description are. */
	title: string;
	description: string;
	imageUrl: string;
	structuredData: StructuredData;
};

const ogLocale = (locale: Locale) => locale.replace("-", "_");

/**
 * A page's canonical address (its own language's), hreflang alternates and social cards. A language the page isn't
 * listed in (`indexedLocalesFor`) is still served, but marked noindex and left out of the alternates.
 */
function createPageSeoMarkup(options: PageSeoOptions) {
	const url = escapeHtml(localizedUrl(options.pageUrl, options.locale));
	const { path } = splitLocalePath(new URL(options.pageUrl).pathname);
	const indexed = isIndexedLocale(options.locale, path);
	const alternates = indexed
		? getLocaleAlternates(options.pageUrl)
				.map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}">`)
				.join("")
		: "";
	const otherLocales = indexed
		? indexedLocalesFor(path)
				.filter((locale) => locale !== options.locale)
				.map((locale) => `<meta property="og:locale:alternate" content="${ogLocale(locale)}">`)
				.join("")
		: "";

	return `
		${indexed ? "" : '<meta name="robots" content="noindex, follow">'}
		<link rel="canonical" href="${url}">
		${alternates}
		<meta property="og:locale" content="${ogLocale(options.locale)}">
		${otherLocales}
		${socialMetaTags({ type: "website", title: options.title, description: options.description, url, image: options.imageUrl })}
		${jsonLdScript(options.structuredData)}
	`;
}

/** The title and description a page was built with, still HTML-escaped. */
function readPageMeta(html: string, fallback: { title: string; description: string }) {
	return {
		title: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? fallback.title,
		description: html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? fallback.description,
	};
}

const mediaFile = /\.(?:avif|gif|ico|jpe?g|mp3|png|svg|ttf|webp|woff2?)$/i;

export const serveWebDistStatic = env.CLOUDFLARE
	? undefined
	: serveStatic({
			root: staticRoot,
			// Serves pre-compressed brotli copies of the text files and WASM when present.
			precompressed: true,
			onFound: (_path, context) => {
				// Vite fingerprints everything under /assets, so a file there never changes.
				if (context.req.path.startsWith("/assets/")) {
					context.header("Cache-Control", "public, max-age=31536000, immutable");
				} else {
					// Other files keep their names when their content changes, so a release purges them from Cloudflare's
					// cache by this tag. Browsers keep pictures, fonts and sounds for 30 days, the shortest lifetime Lighthouse
					// doesn't count as waste; one replaced under the same name reaches every visitor within that month.
					context.header("Cache-Tag", "public");
					if (mediaFile.test(context.req.path)) context.header("Cache-Control", "public, max-age=2592000");
				}
				// `/index.html` is the app shell too; it must not be frameable either.
				if (context.req.path.endsWith(".html"))
					for (const [name, value] of Object.entries(BASE_SECURITY_HEADERS)) context.header(name, value);
			},
		});

function getFallbackResponseHeaders(pathname: string) {
	if (
		pathname === "/" ||
		indexableAppPaths.has(pathname) ||
		isLocalizedPagePath(pathname) ||
		isDocsPath(pathname) ||
		splitLocalePath(pathname).locale !== null
	) {
		return { "Content-Type": "text/html; charset=UTF-8", ...BASE_SECURITY_HEADERS };
	}
	if (isAppSectionPath(pathname) || noindexPublicPaths.has(pathname.replace(/(.)\/+$/, "$1"))) {
		return {
			"Content-Type": "text/html; charset=UTF-8",
			"X-Robots-Tag": "noindex, follow",
			...BASE_SECURITY_HEADERS,
		};
	}

	return null;
}

const LOCALE_COOKIE = /(?:^|;\s*)locale=([^;]*)/;

/** The visitor's saved language (the `locale` cookie the app and the language pickers set), when it's a real one. */
function savedLocale(request: Request): Locale | null {
	const saved = request.headers.get("cookie")?.match(LOCALE_COOKIE)?.[1] ?? "";
	return isLocale(saved) ? saved : null;
}

/** A `?locale=` value as the locale it names, whatever its case (`fi-fi` is `fi-FI`); null for anything else. */
function requestedLocale(value: string | null): Locale | null {
	if (value === null) return null;
	const lower = value.toLowerCase();
	return localeSchema.options.find((locale) => locale.toLowerCase() === lower) ?? null;
}

/** A redirect that keeps the request's query, as `Location` relative to the site. */
function redirect(url: URL, status: 301 | 302, headers: Record<string, string> = {}) {
	return new Response(null, {
		status,
		// The saved-language redirect depends on the cookie, so no cache may keep it; a moved address may be kept.
		headers: {
			Location: `${url.pathname}${url.search}`,
			...(status === 302 ? { "Cache-Control": "no-store" } : {}),
			...headers,
		},
	});
}

/**
 * Where a marketing page's address should go instead, if anywhere. Each language has its own address (`/de`,
 * `/de/resume-templates`), so:
 * - the old `?locale=xx-XX` addresses move there for good (301), keeping any other parameter;
 * - a plain address opened with another language saved moves to that language's address (302): the plain address
 *   itself stays English for everyone without the cookie, crawlers included;
 * - `/de/` drops its trailing slash.
 */
function marketingRedirect(request: Request): Response | null {
	const url = new URL(request.url);
	const { locale: pathLocale, path } = splitLocalePath(url.pathname);
	if (!isLocalizedPagePath(path)) return null;

	const raw = url.searchParams.get("locale");
	const requested = requestedLocale(raw);
	if (raw !== null && (requested || pathLocale)) {
		const target = new URL(localizedUrl(url.href, requested ?? pathLocale ?? defaultLocale));
		return redirect(target, 301);
	}

	if (pathLocale) {
		const canonical = localizedPath(path, pathLocale);
		return url.pathname === canonical ? null : redirect(new URL(canonical + url.search, url), 301);
	}

	const saved = savedLocale(request);
	if (saved && saved !== defaultLocale) {
		return redirect(new URL(localizedPath(path, saved) + url.search, url), 302, { Vary: "Cookie" });
	}
	return null;
}

/**
 * Addresses that hold no page but that people and AI assistants guess, with where each one's content is. All are
 * reserved names (`RESERVED_SEGMENTS`), so none can become someone's profile.
 */
const SHORT_ADDRESSES: Record<string, string> = {
	"/pricing": "/#pricing",
	"/templates": "/resume-templates",
	"/blog": "https://blog.rezumi.app/",
};

/** Swaps the page's <title> and description. Function replacers keep `$&`, `$'` etc. in user text literal. */
const withMeta = (html: string, meta: { title: string; description: string }) =>
	html
		.replace(/<title>[^<]*<\/title>/, () => `<title>${meta.title}</title>`)
		.replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${meta.description}">`);

/** The indexable pages the web build prerenders, by path. */
/**
 * The picture a shared link to a marketing page shows: the primary languages have their own (drawn by
 * tooling/opengraph/banners.ts), the others show the English one.
 */
const shareImagePath = (file: string, locale: Locale) => {
	const slug = primaryLocales.includes(locale) ? localeSlug(locale) : "";
	return `/opengraph/${slug ? `${slug}/` : ""}${file}`;
};

type PrerenderedPage = {
	name: string;
	meta: { title: string; description: string };
	/**
	 * The shared-link picture: a banner's file name, which {@link shareImagePath} finds in the language's own folder, or
	 * the picture's path in that language.
	 */
	image: string | ((locale: Locale) => string);
	/** `description` is the page's own, in its language. */
	structuredData: (origin: string, locale: Locale, description: string) => StructuredData;
};

const prerenderedPages: Record<string, PrerenderedPage> = {
	"/": {
		name: "home",
		meta: { title: ROOT_TITLE, description: ROOT_DESCRIPTION },
		image: "banner.jpg",
		structuredData: homepageStructuredData,
	},
	"/portfolio": {
		name: "portfolio",
		meta: { title: PORTFOLIO_TITLE, description: PORTFOLIO_DESCRIPTION },
		image: "portfolio.jpg",
		structuredData: portfolioStructuredData,
	},
	"/ats-checker": {
		name: "ats-checker",
		meta: { title: ATS_CHECKER_TITLE, description: ATS_CHECKER_DESCRIPTION },
		image: "ats-checker.jpg",
		structuredData: atsCheckerStructuredData,
	},
	"/resume-templates": {
		name: "resume-templates",
		meta: { title: TEMPLATES_TITLE, description: TEMPLATES_DESCRIPTION },
		image: "resume-templates.jpg",
		structuredData: (origin, locale, description) => ({
			"@context": "https://schema.org",
			"@type": "CollectionPage",
			name: "Resume templates",
			url: pageUrlIn(origin, "/resume-templates", locale),
			description,
			inLanguage: hreflangFor(locale),
			mainEntity: {
				"@type": "ItemList",
				itemListElement: templateLineup.map((template, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: templateName(template),
					url: pageUrlIn(origin, `/resume-templates/${template}`, locale),
				})),
			},
		}),
	},
};

/** A template's display name: its id, capitalized (`meridian` → Meridian), as the apps show it. */
const templateName = (template: string) => template.charAt(0).toUpperCase() + template.slice(1);

/** A template page's address (`/resume-templates/meridian`), or null for any other page. */
const templatePageId = (pagePath: string) => /^\/resume-templates\/([a-z]+)$/.exec(pagePath)?.[1] ?? null;

/**
 * A template's own page (`/resume-templates/<id>`, prerendered as `resume-templates/<id>/<locale>.html`): its English
 * title and summary for a build without the prerendered file, the template's sample picture for shared links, and
 * structured data naming the template and the way back to the gallery.
 */
function templatePage(template: (typeof templateLineup)[number]): PrerenderedPage {
	const name = templateName(template);
	return {
		name: `resume-templates/${template}`,
		meta: { title: `${name} resume template | Rezumi`, description: templateSummaries[template] },
		image: (locale) => templateSample(template, locale).image,
		structuredData: (origin, locale, description) => {
			const url = pageUrlIn(origin, `/resume-templates/${template}`, locale);
			return {
				"@context": "https://schema.org",
				"@graph": [
					organization(origin),
					{
						"@type": "CreativeWork",
						"@id": `${url}#template`,
						name: `${name} resume template`,
						description,
						url,
						image: `${origin}${templateSample(template, locale).image}`,
						inLanguage: hreflangFor(locale),
						isPartOf: { "@type": "CollectionPage", url: pageUrlIn(origin, "/resume-templates", locale) },
						publisher: { "@id": `${origin}/#organization` },
					},
					{
						"@type": "BreadcrumbList",
						itemListElement: [
							{
								"@type": "ListItem",
								position: 1,
								name: "Resume templates",
								item: pageUrlIn(origin, "/resume-templates", locale),
							},
							{ "@type": "ListItem", position: 2, name, item: url },
						],
					},
				],
			};
		},
	};
}

/** The prerendered page an address shows, if any: a marketing page or a template's own page. */
function prerenderedPageFor(pagePath: string): PrerenderedPage | undefined {
	const fixed = prerenderedPages[pagePath];
	if (fixed) return fixed;
	const parsed = templateSchema.safeParse(templatePageId(pagePath));
	return parsed.success ? templatePage(parsed.data) : undefined;
}

export type ReadWebFile = (path: string) => Promise<string>;

const readWebDistFile: ReadWebFile = (path) => fs.readFile(path, "utf-8");

/** `/docs` and every address under it: the public documentation the web build prerenders (features/docs). */
const isDocsPath = (pathname: string) => pathname === "/docs" || pathname.startsWith("/docs/");

/**
 * The prerendered file for a docs address: `docs.html` for /docs, `docs/<slug>.html` for /docs/<slug>. Only slugs of
 * lowercase letters, digits and hyphens are looked up, so no address reaches a file outside the docs.
 */
function docsPageFile(pathname: string) {
	const path = pathname.replace(/\/+$/, "");
	if (path === "/docs") return `${prerenderRoot}/docs.html`;
	const slug = path.slice("/docs/".length);
	return /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(slug) ? `${prerenderRoot}/docs/${slug}.html` : null;
}

/** The addresses of the docs pages, for the sitemap; none for a build without prerendered pages. */
export async function listDocsPaths(readFile: ReadWebFile = readWebDistFile): Promise<string[]> {
	try {
		const paths: unknown = JSON.parse(await readFile(`${prerenderRoot}/docs/pages.json`));
		return Array.isArray(paths)
			? paths.filter((path): path is string => typeof path === "string" && isDocsPath(path))
			: [];
	} catch {
		return [];
	}
}

/** A docs page as `/llms.txt` lists it: its address, its Markdown copy, title, description and sidebar group. */
export type DocsIndexEntry = { path: string; markdown: string; title: string; description: string; group: string };

/** The docs pages with their Markdown copies, as the web build listed them; none for a build without them. */
export async function listDocsIndex(readFile: ReadWebFile = readWebDistFile): Promise<DocsIndexEntry[]> {
	try {
		const pages: unknown = JSON.parse(await readFile(`${prerenderRoot}/docs/llms.json`));
		if (!Array.isArray(pages)) return [];
		return pages.filter(
			(page): page is DocsIndexEntry =>
				!!page &&
				typeof page === "object" &&
				["path", "markdown", "title", "description", "group"].every(
					(key) => typeof (page as Record<string, unknown>)[key] === "string",
				) &&
				isDocsPath((page as DocsIndexEntry).path) &&
				isDocsPath((page as DocsIndexEntry).markdown),
		);
	} catch {
		return [];
	}
}

/**
 * When each prerendered page's content last changed, by path, as `YYYY-MM-DD`: written by the deploy beside the pages
 * (tooling/seo/page-dates.ts). Empty for a build that didn't record dates (local and CI builds).
 */
export async function readPageDates(readFile: ReadWebFile = readWebDistFile): Promise<Record<string, string>> {
	try {
		const dates: unknown = JSON.parse(await readFile(`${prerenderRoot}/seo/lastmod.json`));
		if (!dates || typeof dates !== "object") return {};
		return Object.fromEntries(
			Object.entries(dates).filter(
				(entry): entry is [string, string] =>
					entry[0].startsWith("/") && typeof entry[1] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(entry[1]),
			),
		);
	} catch {
		return {};
	}
}

/** A page's escaped title or description as text again, for structured data, where entities are not decoded. */
const unescapeHtml = (text: string) =>
	text
		.replaceAll("&lt;", "<")
		.replaceAll("&gt;", ">")
		.replaceAll("&quot;", '"')
		.replaceAll("&#39;", "'")
		.replaceAll("&amp;", "&");

function docsStructuredData(
	origin: string,
	url: string,
	meta: { title: string; description: string },
	dateModified: string | undefined,
): StructuredData {
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "TechArticle",
				headline: unescapeHtml(meta.title.replace(/ \| Rezumi Docs$/, "")),
				description: unescapeHtml(meta.description),
				url,
				inLanguage: "en",
				...(dateModified ? { dateModified } : {}),
				isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "Rezumi", url: `${origin}/` },
				publisher: { "@id": `${origin}/#organization` },
			},
		],
	};
}

/** A docs page's Markdown copy (`/docs/guides/x.md`; `/docs/index.md` for /docs), written by the web build. */
const docsMarkdownUrl = (url: string) => (url.endsWith("/docs") ? `${url}/index.md` : `${url}.md`);

/**
 * A docs page: its prerendered HTML with the canonical address, social cards and structured data. An address with no
 * page (an old one that moved, or a typo) gets the app shell with a 404 status: the app redirects or says so.
 */
async function handleDocsPage(
	pathname: string,
	html: string,
	headers: Record<string, string>,
	readFile: ReadWebFile,
	analytics: boolean,
) {
	const file = docsPageFile(pathname);
	const page = file ? await readFile(file).catch(() => null) : null;
	if (!page) {
		return htmlResponse(html, { ...headers, "X-Robots-Tag": "noindex, follow" }, html, 404, analytics);
	}

	const origin = new URL(env.APP_URL).origin;
	const url = new URL(pathname.replace(/(.)\/+$/, "$1"), env.APP_URL).toString();
	const meta = readPageMeta(page, { title: "Rezumi Docs", description: "" });
	const dateModified = (await readPageDates(readFile))[new URL(url).pathname];
	const markup = `
		<link rel="canonical" href="${escapeHtml(url)}">
		<link rel="alternate" type="text/markdown" href="${escapeHtml(docsMarkdownUrl(url))}">
		<meta property="og:locale" content="en_US">
		${socialMetaTags({ type: "article", title: meta.title, description: meta.description, url: escapeHtml(url), image: `${origin}/opengraph/banner.jpg` })}
		${jsonLdScript(docsStructuredData(origin, url, meta, dateModified))}
	`;
	return htmlResponse(
		page.replace("</head>", () => `${markup}</head>`),
		headers,
		page,
		200,
		analytics,
	);
}

export async function handleWebApp(request: Request, readFile: ReadWebFile = readWebDistFile) {
	const requestUrl = new URL(request.url);
	const requestedPath = requestUrl.pathname;
	// Only the app's own address carries analytics, never a custom domain or alias showing someone's page.
	const analytics = requestUrl.host === new URL(env.APP_URL).host;
	const pathname = requestedPath === "/index.html" ? "/" : requestedPath;

	if (!isAppSectionPath(pathname) && isAssetPath(pathname)) {
		return new Response("Not Found", { status: 404 });
	}

	const shortAddress = SHORT_ADDRESSES[pathname.replace(/(.)\/+$/, "$1")];
	if (shortAddress) return new Response(null, { status: 301, headers: { Location: shortAddress } });

	const headers = getFallbackResponseHeaders(pathname);
	if (!headers)
		return new Response("Not Found", {
			status: 404,
			headers: { "Content-Type": "text/plain; charset=UTF-8", "X-Robots-Tag": "noindex, nofollow" },
		});

	const moved = marketingRedirect(request);
	if (moved) return moved;

	// A template page for a template that isn't in the lineup: a retired one moves to its successor's page for good, any
	// other name is a 404 (the app shell says so).
	const { locale: addressLocale, path: addressPath } = splitLocalePath(pathname);
	const templateId = templatePageId(addressPath);
	const missingTemplate = templateId !== null && !templateSchema.safeParse(templateId).success;
	// The portfolio builder has no page until portfolios are open to everyone.
	const closedPortfolio = addressPath === "/portfolio" && env.PORTFOLIO_MODE !== "on";
	if (missingTemplate || closedPortfolio) {
		const successor = missingTemplate ? formerTemplateSuccessor(templateId) : undefined;
		if (successor) {
			const target = new URL(
				localizedPath(`/resume-templates/${successor}`, addressLocale ?? defaultLocale),
				request.url,
			);
			target.search = requestUrl.search;
			return redirect(target, 301);
		}
		const missingHeaders = { ...headers, "X-Robots-Tag": "noindex, follow" };
		if (request.method === "HEAD") return new Response(null, { status: 404, headers: missingHeaders });
		const shell = await readFile(indexHtmlPath);
		return htmlResponse(shell, missingHeaders, shell, 404, analytics);
	}

	// Hono drops HEAD bodies itself; returning early skips reading the shell and a public resume's DB lookup. A docs
	// address answers HEAD as GET would, so a removed page says 404 to link checkers too.
	if (request.method === "HEAD" && !isDocsPath(pathname)) return new Response(null, { status: 200, headers });

	const html = await readFile(indexHtmlPath);

	if (isDocsPath(pathname)) return handleDocsPage(pathname, html, headers, readFile, analytics);

	const { locale: pathLocale, path: pagePath } = splitLocalePath(pathname);
	const prerendered = prerenderedPageFor(pagePath);
	if (prerendered) {
		const locale = pathLocale ?? defaultLocale;
		const origin = new URL(env.APP_URL).origin;
		// Without a prerendered page (a build that skipped it), the app shell titled for the page renders it in the browser.
		const page = await readFile(`${prerenderRoot}/${prerendered.name}/${locale}.html`).catch(() =>
			withMeta(html, prerendered.meta),
		);
		const meta = readPageMeta(page, prerendered.meta);
		const markup = createPageSeoMarkup({
			pageUrl: new URL(pagePath, env.APP_URL).toString(),
			locale,
			...meta,
			imageUrl: `${origin}${typeof prerendered.image === "string" ? shareImagePath(prerendered.image, locale) : prerendered.image(locale)}`,
			structuredData: prerendered.structuredData(origin, locale, unescapeHtml(meta.description)),
		});

		// A language's own address always shows that language. The plain address answers a saved language with a redirect
		// (above), so caches key it on the cookie. The app's script removes the robots meta tag, so a language the page
		// isn't listed in says noindex in a header too.
		const pageHeaders: Record<string, string> = pathLocale
			? isIndexedLocale(locale, pagePath)
				? headers
				: { ...headers, "X-Robots-Tag": "noindex, follow" }
			: { ...headers, Vary: "Cookie" };
		return htmlResponse(
			page.replace("</head>", () => `${markup}</head>`),
			pageHeaders,
			page,
			200,
			analytics,
			locale,
		);
	}

	return htmlResponse(html, headers, html, 200, analytics);
}
