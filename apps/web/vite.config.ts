import type { Plugin, ProxyOptions } from "vite-plus";
import { readFileSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { lingui } from "@lingui/vite-plugin";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import { docsPlugins, loadDocsSite } from "./src/features/docs/build";
import { docsMarkdownPath, mdxToMarkdown } from "./src/features/docs/markdown";
import { docsPath } from "./src/features/docs/paths";
import { publicResumeProxyPattern } from "./src/libs/dev-server-proxy";
import { pageFingerprint } from "./src/libs/page-fingerprint";

const rootPackageJsonPath = new URL("../../package.json", import.meta.url);
const rootPackageJson = JSON.parse(readFileSync(rootPackageJsonPath, "utf-8")) as { version: string | undefined };
const appVersion = JSON.stringify(rootPackageJson.version ?? "0.0.0");
const workspaceRoot = fileURLToPath(new URL("../..", import.meta.url));

const webRoot = fileURLToPath(new URL(".", import.meta.url));
const prerenderBundleDir = `${webRoot}node_modules/.prerender`;
// Outside dist/, so the static server and the CDN never serve these pages at their own addresses.
const prerenderOutDir = `${webRoot}dist-prerender`;

const escapeHtml = (value: string) =>
	value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/**
 * Writes dist-prerender/<page>/<locale>.html: the built index.html with the page rendered into #app, in that locale's
 * language, direction, title and description. The server sends them for "/" and "/ats-checker"
 * (apps/server/src/static/web.ts). The docs, written in English, render once, each at its address: docs.html for
 * /docs, docs/<slug>.html for /docs/<slug>, and docs/pages.json, the addresses, for the sitemap. seo/content.json
 * fingerprints the content of each address listed to search engines (src/libs/page-fingerprint.ts), so a deploy can
 * tell which pages changed (tooling/seo/page-dates.ts).
 */
async function prerenderPages() {
	type PrerenderModule = typeof import("./src/features/homepage/prerender");
	type DocsPrerenderModule = typeof import("./src/features/docs/prerender");
	const { locales, prerenderedPages, renderPage }: PrerenderModule = await import(
		pathToFileURL(`${prerenderBundleDir}/prerender.js`).href
	);
	const { docsSlugs, renderDocsPage }: DocsPrerenderModule = await import(
		pathToFileURL(`${prerenderBundleDir}/docs-prerender.js`).href
	);
	// Production's switches live in wrangler.jsonc and every change to them deploys a new build, so the first response can
	// match what the live route shows.
	const production = await readFile(`${webRoot}../../wrangler.jsonc`, "utf8");
	const billingEnabled = /"BILLING_MODE":\s*"on"/.test(production);
	const portfolioEnabled = /"PORTFOLIO_MODE":\s*"on"/.test(production);
	const shell = await readFile(`${webRoot}dist/index.html`, "utf8");

	// The page is readable before any script runs, so the app's JavaScript starts after the first contentful paint: the
	// stylesheet, fonts and images get the bandwidth first, and lab tools stop counting the scripts toward that paint.
	// The module preloads move into the same moment, so the entry's imports still download in parallel.
	const entry = /<script type="module"[^>]*\ssrc="([^"]+)"[^>]*><\/script>\s*/.exec(shell);
	if (!entry?.[1]) throw new Error("Missing the app's entry script in index.html");
	const modulePreloads = [...shell.matchAll(/<link rel="modulepreload"[^>]*\shref="([^"]+)"[^>]*>\s*/g)];
	const loadApp = `<script data-cfasync="false">(() => {
	let started = false;
	const start = () => {
		if (started) return;
		started = true;
		for (const href of ${JSON.stringify(modulePreloads.map(([, href]) => href))})
			document.head.append(Object.assign(document.createElement("link"), { rel: "modulepreload", href, crossOrigin: "" }));
		import(${JSON.stringify(entry[1])});
	};
	try {
		new PerformanceObserver((list) => {
			if (list.getEntriesByName("first-contentful-paint").length) setTimeout(start);
		}).observe({ type: "paint", buffered: true });
	} catch {
		start();
	}
	// A browser that reports no paint, or a tab opened in the background, starts anyway.
	setTimeout(start, 3000);
})();</script>`;
	// The interface font, named only inside the stylesheet, would start downloading after it: the page would paint in the
	// system font first, and again, in other sizes, once React renders it. Every page shows Latin text.
	const interfaceFont = (await readdir(`${webRoot}dist/assets`)).find((file) =>
		/^google-sans-latin-wght-normal-[\w-]+\.woff2$/.test(file),
	);
	if (!interfaceFont) throw new Error("Missing the interface font (Google Sans, Latin) in dist/assets");
	const fontPreload = `<link rel="preload" as="font" type="font/woff2" href="/assets/${interfaceFont}" crossorigin>`;
	const pageShell = modulePreloads
		.reduce((html, [tag]) => html.replace(tag, ""), shell.replace(entry[0], ""))
		.replace("</title>", () => `</title>${fontPreload}`)
		.replace("</body>", () => `${loadApp}</body>`);

	type RenderedPage = { locale: string; dir: string; title: string; description: string; html: string };
	const fillShell = (page: RenderedPage) =>
		pageShell
			.replace(/<html lang="[^"]*">/, () => `<html lang="${page.locale}" dir="${page.dir}">`)
			.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`)
			.replace(
				/<meta\s+name="description"[^>]*>/,
				() => `<meta name="description" content="${escapeHtml(page.description)}">`,
			)
			.replace('<div id="app"></div>', () => `<div id="app">${page.html}</div>`);

	await rm(prerenderOutDir, { recursive: true, force: true });

	const fingerprints: Record<string, string> = {};
	for (const name of prerenderedPages) {
		await mkdir(`${prerenderOutDir}/${name}`, { recursive: true });

		for (const locale of locales) {
			const page = await renderPage(name, locale, { billingEnabled, portfolioEnabled });
			await writeFile(`${prerenderOutDir}/${name}/${locale}.html`, fillShell({ ...page, locale }));
			if (page.indexed) fingerprints[page.path] = pageFingerprint(page);
		}
	}

	const docsPaths: string[] = [];
	for (const slug of docsSlugs) {
		const page = await renderDocsPage(slug);
		const file = `${prerenderOutDir}/${page.path.slice(1)}.html`;
		await mkdir(dirname(file), { recursive: true });
		await writeFile(file, fillShell({ ...page, dir: "ltr" }));
		docsPaths.push(page.path);
		fingerprints[page.path] = pageFingerprint(page);
	}
	await writeFile(`${prerenderOutDir}/docs/pages.json`, JSON.stringify(docsPaths));
	await writeDocsMarkdown(docsSlugs);
	await mkdir(`${prerenderOutDir}/seo`, { recursive: true });
	await writeFile(`${prerenderOutDir}/seo/content.json`, JSON.stringify(fingerprints));
}

/**
 * The docs as Markdown for AI assistants (features/docs/markdown.ts): `dist/docs/<slug>.md` beside each page, every page
 * in `dist/llms-full.txt`, and `dist-prerender/docs/llms.json` (address, title, description, group of each page), which
 * the server lists in `/llms.txt`. Links point at the hosted app, the address the docs are written for.
 */
async function writeDocsMarkdown(slugs: readonly string[]) {
	const origin = "https://rezumi.app";
	const site = loadDocsSite(`${workspaceRoot}docs`);
	const pages: { path: string; markdown: string; title: string; description: string; group: string }[] = [];
	const full: string[] = [];
	for (const slug of slugs) {
		const meta = site.pages[slug];
		if (!meta) continue;
		const markdown = mdxToMarkdown(await readFile(`${site.root}/${slug}.mdx`, "utf8"), meta, site, origin);
		const file = `${webRoot}dist${docsMarkdownPath(slug)}`;
		await mkdir(dirname(file), { recursive: true });
		await writeFile(file, markdown);
		pages.push({
			path: docsPath(slug),
			markdown: docsMarkdownPath(slug),
			title: meta.title,
			description: meta.description,
			group: meta.group,
		});
		full.push(`<page url="${origin}${docsPath(slug)}">\n\n${markdown}\n</page>`);
	}
	await writeFile(`${prerenderOutDir}/docs/llms.json`, JSON.stringify(pages));
	await writeFile(
		`${webRoot}dist/llms-full.txt`,
		`# Rezumi documentation\n\n> Every page of the Rezumi docs (${origin}/docs) as Markdown, in reading order. The short index is ${origin}/llms.txt.\n\n${full.join("\n\n")}\n`,
	);
}

// Each Phosphor icon module carries all six weights, and every page loads the ~165 icons of the Icon registry
// (packages/ui/src/components/icon.tsx). The app renders only regular (the default, also set by IconContext) and
// fill, so the other four are cut from the source. A new weight must be added to `keptWeights`.
const keptWeights = new Set(["regular", "fill"]);
const phosphorWeightsPlugin = (): Plugin => ({
	name: "phosphor-weights",
	transform: {
		filter: { id: /@phosphor-icons[\\/]react[\\/]dist[\\/]defs[\\/]/ },
		handler(code, id) {
			// Entries look like `\n  [\n    "bold",\n    …\n  ]`; their content is indented deeper.
			const kept = new Set<string>();
			const result = code.replaceAll(/\n {2}\[\n {4}"(\w+)",[\s\S]*?\n {2}\],?/g, (entry, weight: string) => {
				if (!keptWeights.has(weight)) return "";
				kept.add(weight);
				return entry;
			});
			if (kept.size !== keptWeights.size || result.length === code.length)
				throw new Error(`Unexpected Phosphor icon format in ${id}; update phosphorWeightsPlugin`);
			return { code: result, map: null };
		},
	},
});

// TanStack Router loads `route.tsx?tsr-split=…`. The native parser infers syntax from the filename,
// and the query hides `.tsx`, so JSX is parsed as JS.
const linguiPlugin = () =>
	lingui({ macroTransform: { parser: { syntax: "typescript", tsx: true, decorators: true } } });

const serverPaths = [
	"/api",
	"/mcp",
	"/uploads",
	"/.well-known",
	"/schema.json",
	"/openapi.json",
	"/cards",
	// A resume's web page, `/<username>` (the primary resume) or `/<username>/<slug>`, is rendered by the server: any
	// one- or two-segment address outside the app's own sections, without a file extension.
	publicResumeProxyPattern,
] as const;

// Local development only: DEV_COUNTRY=ID makes every proxied request look like it comes from Indonesia (Cloudflare's
// CF-IPCountry header), so the plan page offers QRIS as it does there.
const devCountry = process.env.DEV_COUNTRY?.trim().toUpperCase();

const serverProxy = serverPaths.reduce(
	(acc, path) => {
		acc[path] = {
			target: `http://localhost:${process.env.SERVER_PORT ?? "3001"}`,
			changeOrigin: true,
			...(devCountry && { headers: { "cf-ipcountry": devCountry } }),
		};
		return acc;
	},
	{} as Record<string, ProxyOptions>,
);

export default defineConfig({
	envDir: workspaceRoot,

	resolve: {
		tsconfigPaths: true,
	},

	define: {
		__APP_VERSION__: appVersion,
	},

	// `vp build` builds the app, then the marketing pages' server entry, then prerenders the pages with it.
	builder: {
		buildApp: async (builder) => {
			const { client, ssr } = builder.environments;
			if (!client || !ssr) throw new Error("Missing client or SSR build environment");
			await builder.build(client);
			await builder.build(ssr);
			await prerenderPages();
		},
	},

	environments: {
		ssr: {
			build: {
				outDir: prerenderBundleDir,
				emptyOutDir: true,
				rolldownOptions: {
					input: {
						prerender: "src/features/homepage/prerender.tsx",
						"docs-prerender": "src/features/docs/prerender.tsx",
					},
				},
			},
		},
	},

	build: {
		chunkSizeWarningLimit: 10 * 1024, // 10 MB
		rolldownOptions: {
			external: ["bcryptjs", "sharp", "@aws-sdk/client-s3", "ioredis", "linkedom"],
			// Every page loads the libraries the entry imports statically, so they ship as two files instead of ~80:
			// React, the router, Query and Lingui, which rarely change and stay cached across deploys, and the rest.
			// Libraries only lazy routes import split by the import graph. App modules stay split to keep their
			// execution order.
			output: {
				codeSplitting: {
					groups: [
						{
							name: "framework",
							test: /[\\/]node_modules[\\/](?:react|react-dom|scheduler|use-sync-external-store|@tanstack[\\/](?:history|store|react-store|router-core|react-router|query-core|react-query)|@lingui[\\/](?:core|react))[\\/]/,
							tags: ["$initial"],
							priority: 1,
						},
						{ name: "vendor", test: /[\\/]node_modules[\\/]/, tags: ["$initial"] },
					],
				},
			},
		},
	},

	// The PDF worker renders templates with translated section titles, so it needs the catalogs and macros too.
	worker: {
		format: "es",
		plugins: () => [linguiPlugin()],
	},

	server: {
		host: true,
		strictPort: true,
		port: Number.parseInt(process.env.PORT ?? "3000", 10),
		proxy: serverProxy,
	},

	plugins: [
		// The public docs (/docs): the repository's docs/ folder, compiled from MDX.
		...docsPlugins(`${workspaceRoot}docs`),
		phosphorWeightsPlugin(),
		{
			name: "cloudflare-rocket-loader-bootstrap",
			transformIndexHtml: {
				order: "post",
				handler: (html) =>
					html.replace(
						/<script\b(?=[^>]*\btype="module")(?=[^>]*\bsrc="\/assets\/[^"]+")(?![^>]*\bdata-cfasync=)[^>]*>/,
						(script) => script.replace('src="', 'data-cfasync="false" src="'),
					),
			},
		},
		devtools(),
		tailwindcss(),
		tanstackRouter({
			target: "react",
			semicolons: true,
			quoteStyle: "double",
			autoCodeSplitting: true,
		}),
		viteReact(),
		linguiPlugin(),
		// Keep @babel/core on 7: under Babel 8, React Compiler 1.0 skips every function with a destructuring default
		// (guarded by src/react-compiler.test.ts).
		babel({ presets: [reactCompilerPreset()] }),
	],
});
