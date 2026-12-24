import type { Locale } from "@rezumi/utils/locale";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";

const mocks = vi.hoisted(() => ({
	env: { APP_URL: "https://rezumi.app", PORTFOLIO_MODE: "on" } as { APP_URL: string; PORTFOLIO_MODE?: string },
	serveStatic: vi.fn(() => vi.fn()),
}));

vi.mock("node:fs", () => ({
	existsSync: vi.fn(() => true),
}));

vi.mock("node:fs/promises", () => ({
	default: {
		readFile: vi.fn(),
	},
}));

vi.mock("@hono/node-server/serve-static", () => ({
	serveStatic: mocks.serveStatic,
}));

vi.mock("@rezumi/env/server", () => ({
	env: mocks.env,
}));

// Every language is complete today; Nepali stands in for a new one that isn't listed to search engines yet.
vi.mock("@rezumi/utils/locale", async (importOriginal) => {
	const actual = await importOriginal<typeof import("@rezumi/utils/locale")>();
	return {
		...actual,
		isIndexedLocale: (locale: Locale, path?: string) => locale !== "ne-NP" && actual.isIndexedLocale(locale, path),
	};
});

const { handleWebApp, isProfilePath, isPublicResumePath, listDocsIndex, listDocsPaths, readPageDates } =
	await import("./web");

const searchLink =
	'<https://context7.com/api/v2/ask?siteKey=ask_b3fd9335a63f1b21b1a814ac>; rel="search"; type="text/plain"; title="Search rezumi.app"';

describe("web app fallback classification", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(fs.readFile).mockResolvedValue("<html>app</html>");
	});

	it.each(["/", "/id", "/de/resume-templates", "/ats-checker", "/resume-templates", "/dashboard", "/index.html"])(
		"advertises Context7 Ask in server-rendered %s and its HEAD response",
		async (path) => {
			vi.mocked(fs.readFile).mockResolvedValue('<html><head></head><body><div id="app"></div></body></html>');
			const response = await handleWebApp(new Request(`https://rezumi.app${path}`));
			const html = await response.text();
			expect(html).toContain('<meta name="context7-site-verification" content="ask_b3fd9335a63f1b21b1a814ac"></head>');
			// In the header and the meta tag only: no hidden text goes into the page itself.
			expect(html).toContain('<body><div id="app"></div></body>');
			expect(response.headers.get("Link")).toBe(searchLink);
			const head = await handleWebApp(new Request(`https://rezumi.app${path}`, { method: "HEAD" }));
			expect(head.headers.get("Link")).toBe(searchLink);
			expect(await head.text()).toBe("");
		},
	);

	it("injects canonical metadata and structured data into tracking-parameter root requests only", async () => {
		vi.mocked(fs.readFile).mockResolvedValue(`
			<!doctype html>
			<html>
				<head>
					<title>Rezumi — Resume builder</title>
					<meta
						name="description"
						content="Rezumi is a resume builder that makes it easy to create, update, and share your resume."
					>
				</head>
				<body><div id="app"></div></body>
			</html>
		`);

		const response = await handleWebApp(new Request("http://server.internal/?utm_source=search"));
		const html = await response.text();

		expect(html).toContain('<link rel="canonical" href="https://rezumi.app/">');
		expect(html).toContain('<meta property="og:url" content="https://rezumi.app/">');
		expect(html).toContain('<script type="application/ld+json">');
		expect(html).toContain(
			'<meta property="og:description" content="Rezumi is a resume builder that makes it easy to create, update, and share your resume.">',
		);
		expect(html).toContain('"contactType":"support","email":"hi@rezumi.app"');
		expect(html).not.toContain("utm_source");

		const dashboardResponse = await handleWebApp(new Request("https://example.com/dashboard"));
		expect(await dashboardResponse.text()).not.toContain('rel="canonical"');
	});

	describe("addresses per language", () => {
		beforeEach(() => {
			vi.mocked(fs.readFile).mockImplementation((path) => {
				const locale = String(path).match(/dist-prerender\/home\/(.+)\.html$/)?.[1];
				return Promise.resolve(`<html><head></head><body><div id="app">${locale ?? "shell"}</div></body></html>`);
			});
		});

		const structuredData = (html: string) =>
			JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");

		it("serves a language's own address without any cookie, canonical to itself, with alternates", async () => {
			const response = await handleWebApp(new Request("https://example.com/id"));
			const html = await response.text();

			expect(response.status).toBe(200);
			expect(html).toContain('<div id="app">id-ID</div>');
			expect(html).toContain('<link rel="canonical" href="https://rezumi.app/id">');
			expect(html).toContain('<link rel="alternate" hreflang="en" href="https://rezumi.app/">');
			expect(html).toContain('<link rel="alternate" hreflang="id" href="https://rezumi.app/id">');
			expect(html).toContain('<link rel="alternate" hreflang="x-default" href="https://rezumi.app/">');
			expect(html).toContain('<meta property="og:locale" content="id_ID">');
			expect(html).toContain('<meta property="og:locale:alternate" content="en_US">');
			expect(html).toContain('<meta property="og:url" content="https://rezumi.app/id">');
			expect(html).not.toContain('name="robots"');
			// The address alone decides the language, so caches need not key on the cookie.
			expect(response.headers.get("Vary")).toBeNull();
			expect(response.headers.get("X-Robots-Tag")).toBeNull();
			expect(response.headers.get("Set-Cookie")).toBeNull();
		});

		describe("a template's own page", () => {
			beforeEach(() => {
				vi.mocked(fs.readFile).mockImplementation((path) => {
					const match = String(path).match(/dist-prerender\/resume-templates\/([a-z]+)\/(.+)\.html$/);
					const body = match ? `${match[1]} ${match[2]}` : "shell";
					return Promise.resolve(
						`<html><head><title>Kirana | Rezumi</title><meta name="description" content="Soft sidebar."></head><body><div id="app">${body}</div></body></html>`,
					);
				});
			});

			it("serves each language's prerendered page with its address, alternates and the template's own picture", async () => {
				const response = await handleWebApp(new Request("https://example.com/de/resume-templates/kirana"));
				const html = await response.text();

				expect(response.status).toBe(200);
				expect(html).toContain('<div id="app">kirana de-DE</div>');
				expect(html).toContain('<link rel="canonical" href="https://rezumi.app/de/resume-templates/kirana">');
				expect(html).toContain(
					'<link rel="alternate" hreflang="en" href="https://rezumi.app/resume-templates/kirana">',
				);
				expect(html).toContain('<meta property="og:image" content="https://rezumi.app/templates/jpg/de/kirana.jpg">');
				const data = structuredData(html);
				expect(data["@graph"][1]).toMatchObject({
					"@type": "CreativeWork",
					name: "Kirana resume template",
					description: "Soft sidebar.",
					url: "https://rezumi.app/de/resume-templates/kirana",
					inLanguage: "de",
				});
				expect(data["@graph"][2].itemListElement[0]).toMatchObject({
					item: "https://rezumi.app/de/resume-templates",
				});
			});

			it("serves the page in a language without its own samples, but keeps it out of search engines", async () => {
				const response = await handleWebApp(new Request("https://rezumi.app/ja/resume-templates/kirana"));
				const html = await response.text();
				expect(response.status).toBe(200);
				expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
				expect(html).toContain('<meta name="robots" content="noindex, follow">');
				expect(html).toContain('<link rel="canonical" href="https://rezumi.app/ja/resume-templates/kirana">');
				expect(html).not.toContain("hreflang=");

				const listed = await handleWebApp(new Request("https://rezumi.app/de/resume-templates/kirana"));
				expect(listed.headers.get("X-Robots-Tag")).toBeNull();
				expect((await listed.text()).match(/hreflang="/g)).toHaveLength(9);
				const gallery = await handleWebApp(new Request("https://rezumi.app/ja/resume-templates"));
				expect(gallery.headers.get("X-Robots-Tag")).toBeNull();
			});

			it("answers a name that isn't a template with the app shell, a 404 and noindex", async () => {
				for (const path of ["/resume-templates/nope", "/id/resume-templates/nope"]) {
					const response = await handleWebApp(new Request(`https://rezumi.app${path}`));
					expect(response.status).toBe(404);
					expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
					const head = await handleWebApp(new Request(`https://rezumi.app${path}`, { method: "HEAD" }));
					expect(head.status).toBe(404);
				}
			});

			it("moves a retired template's page to its successor's for good, in the same language", async () => {
				const response = await handleWebApp(new Request("https://rezumi.app/id/resume-templates/onyx?ref=x"));
				expect(response.status).toBe(301);
				expect(response.headers.get("Location")).toBe("/id/resume-templates/meridian?ref=x");
			});

			it("lists every template's page in the gallery's structured data", async () => {
				const html = await (await handleWebApp(new Request("https://rezumi.app/resume-templates"))).text();
				const items = structuredData(html).mainEntity.itemListElement;
				expect(items[0]).toMatchObject({ name: "Meridian", url: "https://rezumi.app/resume-templates/meridian" });
			});
		});

		it("prices the Indonesian page's structured data in Rupiah, in its own language and address", async () => {
			const indonesian = structuredData(await (await handleWebApp(new Request("https://rezumi.app/id"))).text());
			const app = indonesian["@graph"][2];
			expect(app).toMatchObject({ url: "https://rezumi.app/id", inLanguage: "id" });
			expect(app.offers).toEqual([
				expect.objectContaining({ name: "Free", price: "0", priceCurrency: "IDR" }),
				expect.objectContaining({ name: "Plus", price: "29000", priceCurrency: "IDR" }),
				expect.objectContaining({ name: "Pro AI", price: "59000", priceCurrency: "IDR" }),
			]);

			const english = structuredData(await (await handleWebApp(new Request("https://rezumi.app/"))).text());
			expect(english["@graph"][2]).toMatchObject({ url: "https://rezumi.app/", inLanguage: "en" });
			expect(english["@graph"][2].offers[1]).toMatchObject({ price: "4.99", priceCurrency: "USD" });
		});

		it.each([
			["/", "banner.jpg"],
			["/id", "id/banner.jpg"],
			["/pt-br", "pt-br/banner.jpg"],
			// Not a primary language: no picture of its own.
			["/ja", "banner.jpg"],
		])("shows the language's own picture when %s is shared", async (path, image) => {
			const html = await (await handleWebApp(new Request(`https://rezumi.app${path}`))).text();

			expect(html).toContain(`<meta property="og:image" content="https://rezumi.app/opengraph/${image}">`);
		});

		it.each([
			["/?locale=id-ID", "/id"],
			["/?locale=de-DE&utm_source=news", "/de?utm_source=news"],
			["/?locale=en-US", "/"],
			["/resume-templates?locale=pt-BR", "/pt-br/resume-templates"],
			["/ats-checker?locale=sr-SP", "/sr/ats-checker"],
			["/de?locale=id-ID", "/id"],
			["/de?locale=nonsense", "/de"],
			// Crawlers found these spelled in lower case; they name the same language.
			["/?locale=fi-fi", "/fi"],
			["/resume-templates?locale=PT-br", "/pt-br/resume-templates"],
			["/id/", "/id"],
			["/id/resume-templates/", "/id/resume-templates"],
		])("moves the old or untidy address %s to %s for good", async (from, to) => {
			const response = await handleWebApp(new Request(`https://example.com${from}`));

			expect(response.status).toBe(301);
			expect(response.headers.get("Location")).toBe(to);
		});

		it("sends a plain address opened with another saved language to that language's address", async () => {
			const response = await handleWebApp(
				new Request("https://example.com/resume-templates?ref=x", { headers: { cookie: "theme=dark; locale=de-DE" } }),
			);

			expect(response.status).toBe(302);
			expect(response.headers.get("Location")).toBe("/de/resume-templates?ref=x");
			expect(response.headers.get("Vary")).toBe("Cookie");
			expect(response.headers.get("Cache-Control")).toBe("no-store");
		});

		it("keeps the plain address English for everyone without another saved language, crawlers included", async () => {
			for (const cookie of [undefined, "locale=en-US", "locale=nonsense"]) {
				const response = await handleWebApp(
					new Request("https://example.com/", cookie ? { headers: { cookie } } : undefined),
				);
				expect(response.status).toBe(200);
				expect(await response.text()).toContain('<div id="app">en-US</div>');
				expect(response.headers.get("Vary")).toBe("Cookie");
			}
			// Only known locales name a file, so the parameter can't point anywhere else.
			const unknown = await handleWebApp(new Request("https://example.com/?locale=../../index"));
			expect(await unknown.text()).toContain('<div id="app">en-US</div>');
		});

		it("serves a language not yet listed to search engines, marked noindex and without alternates", async () => {
			const response = await handleWebApp(new Request("https://example.com/ne"));
			const html = await response.text();

			expect(html).toContain('<div id="app">ne-NP</div>');
			expect(html).toContain('<meta name="robots" content="noindex, follow">');
			expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
			expect(html).toContain('<link rel="canonical" href="https://rezumi.app/ne">');
			expect(html).not.toContain('hreflang="');
		});

		it.each(["/de/dashboard", "/de/docs", "/zu", "/en"])("doesn't take %s for a language's page", async (path) => {
			const response = await handleWebApp(new Request(`https://example.com${path}`));
			expect(response.status).toBe(404);
		});

		it("never takes a language's address for a username's page, and keeps usernames' pages theirs", () => {
			for (const path of ["/id", "/de", "/pt-br", "/en-gb", "/zh-tw"]) expect(isProfilePath(path)).toBe(false);
			for (const path of ["/id/resume-templates", "/pt-br/ats-checker", "/de/my-cv"])
				expect(isPublicResumePath(path)).toBe(false);
			expect(isProfilePath("/alice")).toBe(true);
			expect(isPublicResumePath("/alice/my-cv")).toBe(true);
			expect(isPublicResumePath("/guest-0123456789ab/cv")).toBe(true);
		});
	});

	it("has no portfolio page until portfolios are open to everyone", async () => {
		mocks.env.PORTFOLIO_MODE = "admins";
		try {
			for (const path of ["/portfolio", "/id/portfolio"]) {
				const response = await handleWebApp(new Request(`https://rezumi.app${path}`));
				expect(response.status).toBe(404);
				expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
			}
		} finally {
			mocks.env.PORTFOLIO_MODE = "on";
		}
	});

	it("describes the portfolio builder and its price in structured data", async () => {
		vi.mocked(fs.readFile).mockResolvedValue("<html><head></head><body></body></html>");
		const html = await (await handleWebApp(new Request("https://rezumi.app/portfolio"))).text();
		const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
		expect(data["@graph"][1]).toMatchObject({
			name: "Rezumi portfolio website builder",
			url: "https://rezumi.app/portfolio",
			isAccessibleForFree: true,
		});
		expect(data["@graph"][1].offers.length).toBeGreaterThan(1);
	});

	describe.each(["ats-checker", "portfolio", "resume-templates"])("the %s page", (path) => {
		const shell = `<html><head><title>Rezumi — Resume builder</title><meta name="description" content="Marketing copy."></head><body></body></html>`;

		it("serves an indexable shell rather than a 404", async () => {
			vi.mocked(fs.readFile).mockResolvedValue(shell);

			const response = await handleWebApp(new Request(`https://example.com/${path}`));

			expect(response.status).toBe(200);
			expect(response.headers.get("Content-Type")).toBe("text/html; charset=UTF-8");
			expect(response.headers.get("X-Robots-Tag")).toBeNull();
		});

		it("serves the prerendered page in the requested locale, with its own title on the social cards", async () => {
			vi.mocked(fs.readFile).mockImplementation((path) => {
				const match = String(path).match(/dist-prerender\/(?:ats-checker|portfolio|resume-templates)\/(.+)\.html$/);
				if (!match) return Promise.resolve(shell);
				return Promise.resolve(
					`<html><head><title>ATS-Prüfung &amp; mehr</title><meta name="description" content="Lesbar?"></head><body><div id="app">${match[1]}</div></body></html>`,
				);
			});

			const html = await (await handleWebApp(new Request(`https://example.com/de/${path}`))).text();

			expect(html).toContain('<div id="app">de-DE</div>');
			expect(html).toContain(`<link rel="canonical" href="https://rezumi.app/de/${path}">`);
			expect(html).toContain('<meta property="og:title" content="ATS-Prüfung &amp; mehr">');
			expect(html).toContain('<meta property="og:locale" content="de_DE">');
			expect(html).toContain(`<meta property="og:image" content="https://rezumi.app/opengraph/de/${path}.jpg">`);
			// The structured data describes the page in its own language too.
			expect(html).toContain('"description":"Lesbar?"');
		});
	});

	it.each(["/", "/dashboard"])("sets framing and CSP security headers on %s", async (pathname) => {
		const response = await handleWebApp(new Request(`https://example.com${pathname}`));

		expect(response.status).toBe(200);
		expect(response.headers.get("X-Frame-Options")).toBe("DENY");
		expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
		expect(response.headers.get("Content-Security-Policy")).toContain("frame-ancestors 'none'");
	});

	it("allows exactly the page's own inline scripts, by hash", async () => {
		const response = await handleWebApp(
			new Request("https://example.com/dashboard"),
			async () => '<html><script>boot()</script><script type="module" src="/app.js"></script></html>',
		);
		const scripts = response.headers.get("Content-Security-Policy")?.match(/script-src ([^;]*)/)?.[1];

		expect(scripts).toBe(
			`'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com 'sha256-${createHash("sha256").update("boot()").digest("base64")}'`,
		);
	});

	it("never lets the app itself frame video players: only portfolio pages allow them", async () => {
		const response = await handleWebApp(new Request("https://example.com/dashboard"), async () => "<html></html>");
		const policy = response.headers.get("Content-Security-Policy") ?? "";
		expect(policy).toContain("frame-src 'self' blob:");
		expect(policy).not.toContain("youtube");
		expect(policy).not.toContain("vimeo");
	});

	it("tags pages for the release purge and preloads their stylesheet and fonts for Early Hints", async () => {
		const response = await handleWebApp(
			new Request("https://example.com/"),
			async () =>
				'<html><head><link rel="icon" href="/favicon.ico"><link rel="stylesheet" crossorigin href="/assets/index-a.css"><link rel="preload" as="font" type="font/woff2" href="/assets/google-sans-b.woff2" crossorigin></head><body><div id="app"></div></body></html>',
		);

		expect(response.headers.get("Cache-Tag")).toBe("html");
		expect(response.headers.get("Link")).toBe(
			`${searchLink}, </assets/index-a.css>; rel=preload; as=style; crossorigin, </assets/google-sans-b.woff2>; rel=preload; as=font; crossorigin`,
		);
	});

	it.each(["/auth/login", "/dashboard", "/builder/resume-1", "/agent"])(
		"serves noindex shell for known app prefix %s",
		async (pathname) => {
			const response = await handleWebApp(new Request(`https://example.com${pathname}`));

			expect(response.status).toBe(200);
			expect(response.headers.get("Content-Type")).toBe("text/html; charset=UTF-8");
			expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
			expect(await response.text()).toBe("<html>app</html>");
		},
	);

	it.each(["/extension/removed", "/extension/removed/"])(
		"serves the page opened when the browser extension is removed (%s) as the shell, kept out of search",
		async (pathname) => {
			const response = await handleWebApp(new Request(`https://example.com${pathname}?locale=id-ID&v=1.0.0`));

			expect(response.status).toBe(200);
			expect(response.headers.get("Content-Type")).toBe("text/html; charset=UTF-8");
			expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
			expect(await response.text()).toBe("<html>app</html>");
		},
	);

	it.each(["/extension", "/extension/other", "/extension/removed/more"])(
		"does not answer other addresses under the extension segment (%s)",
		async (pathname) => {
			const response = await handleWebApp(new Request(`https://example.com${pathname}`));

			expect(response.status).toBe(404);
		},
	);

	it.each([
		["/pricing", "/#pricing"],
		["/pricing/", "/#pricing"],
		["/templates", "/resume-templates"],
		["/blog", "https://blog.rezumi.app/"],
	])("sends the short address %s to %s", async (path, target) => {
		const response = await handleWebApp(new Request(`https://rezumi.app${path}`));
		expect(response.status).toBe(301);
		expect(response.headers.get("Location")).toBe(target);
		expect(isProfilePath(path)).toBe(false);
	});

	it.each(["/templates/azurill", "/templates/azurill.pdf"])(
		"returns 404 for retired template preview %s",
		async (pathname) => {
			const response = await handleWebApp(new Request(`https://example.com${pathname}`));

			expect(response.status).toBe(404);
			expect(await response.text()).not.toContain("<html>app</html>");
			expect(fs.readFile).not.toHaveBeenCalled();
		},
	);
});

describe("public docs", () => {
	const page = (title: string, description: string) =>
		`<html lang="en-US" dir="ltr"><head><title>${title}</title><meta name="description" content="${description}"></head><body><div id="app"><article>${title}</article></div></body></html>`;

	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(fs.readFile).mockImplementation((path) => {
			const file = String(path);
			if (file.endsWith("dist-prerender/docs.html"))
				return Promise.resolve(page("Introduction | Rezumi Docs", "Start here."));
			if (file.endsWith("dist-prerender/docs/guides/editor-overview.html"))
				return Promise.resolve(page("Editor overview | Rezumi Docs", "Panels &amp; modes."));
			if (file.endsWith("dist-prerender/docs/pages.json"))
				return Promise.resolve('["/docs","/docs/guides/editor-overview","/elsewhere",3]');
			if (file.endsWith("dist-prerender/docs/llms.json"))
				return Promise.resolve(
					JSON.stringify([
						{ path: "/docs", markdown: "/docs/index.md", title: "Introduction", description: "Start.", group: "Start" },
						{ path: "/elsewhere", markdown: "/x.md", title: "Out", description: "", group: "Start" },
						{ path: "/docs/a", title: "No markdown" },
					]),
				);
			if (file.endsWith("dist/index.html")) return Promise.resolve("<html><head></head><body>app</body></html>");
			return Promise.reject(new Error(`ENOENT ${file}`));
		});
	});

	it("never takes /docs for a username's page", () => {
		expect(isProfilePath("/docs")).toBe(false);
		expect(isPublicResumePath("/docs/getting-started")).toBe(false);
	});

	it.each([
		["/docs", "https://rezumi.app/docs", "Introduction"],
		["/docs/guides/editor-overview", "https://rezumi.app/docs/guides/editor-overview", "Editor overview"],
		["/docs/guides/editor-overview/", "https://rezumi.app/docs/guides/editor-overview", "Editor overview"],
	])(
		"serves %s prerendered, indexable, with its canonical address and article data",
		async (path, canonical, headline) => {
			const response = await handleWebApp(new Request(`http://server.internal${path}`));
			const html = await response.text();

			expect(response.status).toBe(200);
			expect(response.headers.get("X-Robots-Tag")).toBeNull();
			expect(html).toContain(`<article>${headline} | Rezumi Docs</article>`);
			expect(html).toContain(`<link rel="canonical" href="${canonical}">`);
			expect(html).toContain('<meta property="og:type" content="article">');
			expect(html).not.toContain('hreflang="');
			const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
			expect(data["@graph"][1]).toMatchObject({ "@type": "TechArticle", headline, url: canonical, inLanguage: "en" });
		},
	);

	it.each([
		["/docs", "https://rezumi.app/docs/index.md"],
		["/docs/guides/editor-overview", "https://rezumi.app/docs/guides/editor-overview.md"],
	])("points %s at its Markdown copy for AI readers", async (path, markdown) => {
		const html = await (await handleWebApp(new Request(`https://rezumi.app${path}`))).text();
		expect(html).toContain(`<link rel="alternate" type="text/markdown" href="${markdown}">`);
	});

	it("answers HEAD for a missing docs page with the same 404 as GET", async () => {
		const missing = await handleWebApp(
			new Request("https://rezumi.app/docs/self-hosting/migration", { method: "HEAD" }),
		);
		expect(missing.status).toBe(404);
		const found = await handleWebApp(new Request("https://rezumi.app/docs/guides/editor-overview", { method: "HEAD" }));
		expect(found.status).toBe(200);
	});

	it("lists the docs pages with their Markdown copies for llms.txt, dropping anything outside the docs", async () => {
		expect(await listDocsIndex()).toEqual([
			{ path: "/docs", markdown: "/docs/index.md", title: "Introduction", description: "Start.", group: "Start" },
		]);
		vi.mocked(fs.readFile).mockRejectedValue(new Error("ENOENT"));
		expect(await listDocsIndex()).toEqual([]);
	});

	it("decodes the page's escaped description for the structured data", async () => {
		const html = await (await handleWebApp(new Request("https://rezumi.app/docs/guides/editor-overview"))).text();
		const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
		expect(data["@graph"][1].description).toBe("Panels & modes.");
		expect(data["@graph"][1]).not.toHaveProperty("dateModified");
	});

	it("says when a docs page last changed, from the dates the deploy recorded", async () => {
		const readFile = vi.mocked(fs.readFile).getMockImplementation();
		vi.mocked(fs.readFile).mockImplementation((path, options) =>
			String(path).endsWith("dist-prerender/seo/lastmod.json")
				? Promise.resolve('{"/docs/guides/editor-overview":"2026-12-10"}')
				: (readFile?.(path, options) ?? Promise.reject(new Error("ENOENT"))),
		);
		const html = await (await handleWebApp(new Request("https://rezumi.app/docs/guides/editor-overview"))).text();
		expect(html).toContain('"dateModified":"2026-12-10"');
	});

	it.each(["/docs/guides/missing", "/docs/Guides/Editor-Overview", "/docs/guides/%2e%2e%2fsecret"])(
		"answers %s with the app shell, a 404 and noindex, so the app can redirect or say so",
		async (path) => {
			const response = await handleWebApp(new Request(`https://rezumi.app${path}`));

			expect(response.status).toBe(404);
			expect(response.headers.get("X-Robots-Tag")).toBe("noindex, follow");
			expect(await response.text()).toContain("app</body>");
			for (const [file] of vi.mocked(fs.readFile).mock.calls) expect(String(file)).not.toContain("secret");
		},
	);

	it("lists the docs addresses for the sitemap, and none without a prerendered build", async () => {
		expect(await listDocsPaths()).toEqual(["/docs", "/docs/guides/editor-overview"]);
		vi.mocked(fs.readFile).mockRejectedValue(new Error("ENOENT"));
		expect(await listDocsPaths()).toEqual([]);
	});

	it("reads the pages' dates the deploy recorded, dropping malformed entries, and none without them", async () => {
		vi.mocked(fs.readFile).mockResolvedValueOnce(
			JSON.stringify({ "/": "2026-12-01", "/de": "2026-12-10", "/bad": "yesterday", nope: "2026-12-10" }),
		);
		expect(await readPageDates()).toEqual({ "/": "2026-12-01", "/de": "2026-12-10" });
		vi.mocked(fs.readFile).mockRejectedValueOnce(new Error("ENOENT"));
		expect(await readPageDates()).toEqual({});
	});
});

describe("Google Analytics", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(fs.readFile).mockResolvedValue("<html><head><title>Rezumi</title></head><body>app</body></html>");
	});

	it("tags the app's own pages and allows the tag in the policy", async () => {
		Object.assign(mocks.env, { GOOGLE_ANALYTICS_ID: "G-TEST1234" });
		const response = await handleWebApp(new Request("https://rezumi.app/dashboard"));
		const body = await response.text();
		const policy = response.headers.get("Content-Security-Policy") ?? "";

		expect(body).toContain('<script async src="https://www.googletagmanager.com/gtag/js?id=G-TEST1234"></script>');
		expect(body).toContain('gtag("config","G-TEST1234",{"send_page_view":false');
		expect(policy).toContain("https://www.googletagmanager.com");
		const inline = body.match(/<script>(window\.dataLayer[\s\S]*?)<\/script>/)?.[1] ?? "";
		expect(policy).toContain(`'sha256-${createHash("sha256").update(inline).digest("base64")}'`);
	});

	it("names the page's language on every event", async () => {
		Object.assign(mocks.env, { GOOGLE_ANALYTICS_ID: "G-TEST1234" });
		const body = await (await handleWebApp(new Request("https://rezumi.app/id/ats-checker"))).text();
		expect(body).toContain('"site_language":"id-ID"');
	});

	it("leaves other hosts and deployments without an ID untagged", async () => {
		Object.assign(mocks.env, { GOOGLE_ANALYTICS_ID: "G-TEST1234" });
		const custom = await handleWebApp(new Request("https://cv.example.com/"));
		expect(await custom.text()).not.toContain("googletagmanager");
		expect(custom.headers.get("Content-Security-Policy")).not.toContain("googletagmanager");

		Object.assign(mocks.env, { GOOGLE_ANALYTICS_ID: undefined });
		const untagged = await handleWebApp(new Request("https://rezumi.app/dashboard"));
		expect(await untagged.text()).not.toContain("googletagmanager");
	});
});
