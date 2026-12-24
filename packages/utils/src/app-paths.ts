import { localeSlugs } from "@rezumi/utils/locale";

/** The signed-in app's sections. On the alias domain (`APP_ALIAS_URL`) they move to `APP_URL`, where sign-in lives. */
export const APP_SECTIONS = ["auth", "dashboard", "builder", "agent", "onboarding"] as const;

/** First path segments the app owns besides its sections: never a username, so never a resume's web page. */
export const RESERVED_SEGMENTS = [
	...APP_SECTIONS,
	"api",
	"mcp",
	".well-known",
	"uploads",
	"templates",
	"ats-checker",
	"resume-templates",
	// The portfolio builder's public page.
	"portfolio",
	"docs",
	// Short addresses people and assistants guess; the server sends them on (apps/server/src/static/web.ts).
	"pricing",
	"blog",
	// `/extension/removed`: where the browser sends someone who removes the Rezumi extension.
	"extension",
	// The marketing pages in another language: `/id`, `/de/resume-templates`, `/pt-br/ats-checker`.
	...localeSlugs,
];

/**
 * First path segments `/<username>` can never be, because the app or its server answers them itself
 * (`apps/server/src/http/app.ts`, `static/web.ts`): the segments above, a portfolio's share cards and sitemaps, and the
 * files at the site's root. No new account may take one as its username.
 */
export const RESERVED_PROFILE_SEGMENTS: ReadonlySet<string> = new Set<string>([
	...RESERVED_SEGMENTS,
	"cards",
	"sitemaps",
	"index.html",
	"robots.txt",
	"sitemap.xml",
	"llms.txt",
	// Written by the web build beside the app's files (the docs as one Markdown file).
	"llms-full.txt",
	"schema.json",
	"openapi.json",
	"_prerender",
	// Files at the root of `apps/web/public`, served before any username's page.
	"apple-touch-icon-180x180.png",
	"favicon.ico",
	"favicon.svg",
	"manifest.webmanifest",
	"maskable-icon-512x512.png",
	"pwa-64x64.png",
	"pwa-192x192.png",
	"pwa-512x512.png",
	"third-party-notices.txt",
	// IndexNow's key file, which search engines fetch to confirm the site's submissions (tooling/seo/indexnow.ts).
	"a3d5cb3ad4e725d124750090a43281b5.txt",
	// Cloudflare's response headers for the static files; never served, but a file at the root all the same.
	"_headers",
]);

/**
 * Reserved names that hold no page of the app, only a redirect on its own domain. On someone's custom domain they are
 * ordinary addresses, such as their old site's `/blog/hello`, and must not lead to Rezumi.
 */
export const FORWARDED_SEGMENTS: ReadonlySet<string> = new Set<string>(["pricing", "blog"]);

/** Whether `pathname` is in one of the signed-in app's sections. */
export const isAppSectionPath = (pathname: string) =>
	APP_SECTIONS.some((section) => pathname === `/${section}` || pathname.startsWith(`/${section}/`));
