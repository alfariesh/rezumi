/**
 * Renders a persona's portfolio to an HTML file exactly as the server renders the public page (`apps/server/src/
 * static/portfolio-page.ts`), with the persona's pictures, logos and PDFs copied next to it under `img/`. Shared by
 * `preview.ts`, `previews.ts` and `matrix.ts`. A work's own page (Phase 13 B2) lands beside its home page as
 * `<home>.work-<slug>.html` (`workPageFile`), and the pages link to each other by those names, as the server's
 * `/<username>` and `/<username>/work/<slug>` do.
 */
import type { PersonaId, PersonaLang, PersonaVariant } from "./persona";
import type { PortfolioDataInput } from "@rezumi/schema/portfolio/data";
import type {
	PortfolioFontPairId,
	PortfolioHeroEffect,
	PortfolioScheme,
	PortfolioTheme,
} from "@rezumi/schema/portfolio/themes";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { portfolioIconNames, renderPortfolioPage } from "@rezumi/portfolio";
import { renderPortfolioDocument } from "@rezumi/portfolio/document";
import { PREVIEW_STILL_CSS } from "@rezumi/portfolio/effects";
import { portfolioMessages, portfolioViewMessages } from "@rezumi/portfolio/messages";
import { buildPortfolioView, portfolioPageLocale } from "@rezumi/portfolio/view";
import { parseWritablePortfolioData } from "@rezumi/schema/portfolio/data";
import { buildPersona } from "./persona";

export type PageOptions = {
	persona: PersonaId;
	lang?: PersonaLang;
	variant?: PersonaVariant;
	/** Another theme than the persona's own. */
	theme?: PortfolioTheme;
	scheme?: PortfolioScheme;
	/** A custom accent, `#rrggbb`. */
	accent?: string;
	/** One of the font pairs instead of the theme's own. */
	fonts?: PortfolioFontPairId;
	effect?: PortfolioHeroEffect;
	/** Section variants, such as `{ work: "grid-2" }`. */
	variants?: Record<string, string>;
	/** Other design choices as stored: `{ radius: 16, navigation: "dock", menu: "drawer", tone: "warm" }`. */
	design?: Record<string, string | number>;
	/** Draw this work's own page (by its slug) instead of the home page, at `workPageFile(name, slug)`. */
	work?: string;
	/** The intro's background instead of the persona's own (plain); `image` uses the first work's cover. */
	background?: "soft-gradient" | "pattern" | "image";
	/**
	 * A still sample for a gallery's preview: the page without its script, the intro effect at its end, pictures from
	 * `assetBase` (an absolute path, where the `img/` folder is published).
	 */
	sample?: { assetBase: string; imageDir: string; assetVersion: string };
};

/** The file a work's own page is written to, beside its home page `home`: `<home>.work-<slug>.html`. */
function workPageFile(home: string, slug: string): string {
	return `${home.replace(/\.html$/, "")}.work-${slug}.html`;
}

export type RenderedPage = {
	file: string;
	/** The first listed work's slug, whose own page `work` draws; null when the page lists no work. */
	firstWork: string | null;
	workSlugs: string[];
	theme: PortfolioTheme;
	scheme: PortfolioScheme;
	/** The intro effect the page plays (the theme's own when it doesn't support the one asked for). */
	effect: PortfolioHeroEffect;
	bytes: number;
	scriptBytes: number;
};

type HeroEffectInput = NonNullable<NonNullable<PortfolioDataInput["hero"]>["effect"]>;

/** The pictures of a theme's own that its pages load, in the web app's `portfolio-themes` folder. */
const THEME_ART: Partial<Record<PortfolioTheme, readonly string[]>> = {
	irama: ["irama.webp", "irama-detail.webp"],
	taman: ["taman.webp", "taman-detail.webp"],
	semilir: ["semilir.webp", "semilir-night.webp", "semilir-dusk.webp", "semilir-grass.webp"],
	kilat: ["kilat.webp", "kilat-dawn.webp", "kilat-alley.webp"],
};

let glyphs: Promise<Readonly<Record<string, string>>> | null = null;
const copied = new Set<string>();

async function copyOnce(path: string, read: () => Promise<Buffer>) {
	if (copied.has(path)) return;
	await writeFile(path, await read());
	copied.add(path);
}

/** Writes `<dir>/<name>` and the files it uses to `<dir>/img/`. */
export async function writePersonaPage(dir: string, name: string, options: PageOptions): Promise<RenderedPage> {
	const persona = buildPersona(options.persona, {
		...(options.lang ? { lang: options.lang } : {}),
		...(options.variant ? { variant: options.variant } : {}),
		...(options.theme ? { theme: options.theme } : {}),
		...(options.scheme ? { scheme: options.scheme } : {}),
	});
	const photo = persona.photo;
	const imageDir = join(options.sample?.imageDir ?? dir, "img");
	const assetBase = options.sample?.assetBase ?? "img/";
	const assetUrl = (name: string) =>
		`${assetBase}${name}${options.sample && name.endsWith(".webp") ? `?v=${options.sample.assetVersion}` : ""}`;
	await mkdir(imageDir, { recursive: true });
	for (const file of [...persona.files, photo]) await copyOnce(join(imageDir, file.name), file.read);

	if (!options.sample && options.theme) {
		for (const art of THEME_ART[options.theme] ?? []) {
			await copyOnce(join(imageDir, art), () =>
				readFile(join(import.meta.dirname, "../../apps/web/public/portfolio-themes", art)),
			);
		}
	}
	const resume = persona.resume;
	resume.picture.url = assetUrl(photo.name);
	let data = persona.portfolio;
	data = {
		...data,
		...(options.effect
			? { hero: { ...data.hero, effect: { ...data.hero?.effect, id: options.effect } as HeroEffectInput } }
			: {}),
		design: {
			...data.design,
			...(options.scheme ? { scheme: options.scheme } : {}),
			...(options.accent ? { accent: { source: "custom", color: options.accent } } : {}),
			...(options.fonts ? { fonts: { source: "pair", id: options.fonts } } : {}),
			...options.design,
			variants: { ...(data.design?.variants as Record<string, string> | undefined), ...options.variants },
		},
	};

	if (options.background) {
		const cover = data.works?.items?.[0]?.cover;
		data = {
			...data,
			hero: {
				...data.hero,
				background: { kind: options.background, ...(options.background === "image" && cover ? { image: cover } : {}) },
			},
		};
	}

	const names = new Map(persona.files.map((file) => [file.key, file.name]));
	const parsed = parseWritablePortfolioData(data);
	const messages = portfolioMessages(portfolioPageLocale(parsed, resume));
	const view = buildPortfolioView({
		portfolio: { data: parsed },
		resume: { data: resume },
		owner: persona.owner,
		entitlements: { hidePortfolioCredit: false },
		messages: portfolioViewMessages(messages),
		fileUrl: (key) => assetUrl(names.get(key) ?? "missing.png"),
		links: {
			resume: "#cv",
			resumePdf: "#pdf",
			home: name,
			work: (slug) => workPageFile(name, slug),
			// There is no server to download the card from; the button shows, pointing at Contact.
			vcard: "#contact",
		},
	});
	const work = options.work ? view.works.find((item) => item.slug === options.work) : undefined;
	if (options.work && !work)
		throw new Error(
			`${persona.id} has no listed work "${options.work}": ${view.works.map((item) => item.slug).join(", ")}.`,
		);
	const pageKind = work ? ({ kind: "work", workId: work.id } as const) : ({ kind: "home" } as const);
	const iconNames = portfolioIconNames(view, pageKind);
	if (iconNames.length && !glyphs)
		glyphs = import("@rezumi/pdf/icon-glyphs").then(({ loadIconGlyphs }) => loadIconGlyphs("standard"));
	const shapes = iconNames.length && glyphs ? await glyphs : {};
	const page = renderPortfolioPage({
		view,
		messages,
		icons: Object.fromEntries(iconNames.flatMap((icon) => (shapes[icon] ? [[icon, shapes[icon]]] : []))),
		year: 2026,
		themeArtBase: options.sample ? "/portfolio-themes/" : assetBase,
		creditUrl: "https://rezumi.app",
		page: pageKind,
	});
	const rendered = renderPortfolioDocument({
		page,
		inert: Boolean(options.sample),
		head: {
			title: work ? `${work.title} — ${view.basics.name}` : view.seo.title,
			description: (work?.summary || view.seo.description).slice(0, 160),
			canonicalUrl: `https://rezumi.app/${persona.owner.username}${work ? `/work/${work.slug}` : ""}`,
			indexable: false,
			type: work ? "article" : "profile",
		},
	});
	const document = options.sample ? rendered.replace("</head>", `${PREVIEW_STILL_CSS}</head>`) : rendered;
	const file = join(dir, work ? workPageFile(name, work.slug) : name);
	await writeFile(file, document);
	const first = view.works[0];
	return {
		file,
		firstWork: first ? first.slug : null,
		workSlugs: view.works.map((item) => item.slug),
		theme: view.theme,
		scheme: view.design.scheme,
		effect: view.design.effect.id,
		bytes: document.length,
		scriptBytes: page.script.length,
	};
}
