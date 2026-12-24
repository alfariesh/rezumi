import type { PortfolioStandardSection } from "./sections";
import z from "zod";

/** Lugas and Prima are free; the creative themes belong to Plus. */
export const PORTFOLIO_THEMES = [
	"lugas",
	"prima",
	"kanvas",
	"mozaik",
	"paper",
	"brutal",
	"sintaks",
	"warta",
	"sisi",
	"aurora",
	"rancang",
	"galeri",
	"balok",
	"kristal",
	"kontur",
	"tenun",
	"sablon",
	"irama",
	"taman",
	"semilir",
	"kilat",
] as const;
export type PortfolioTheme = (typeof PORTFOLIO_THEMES)[number];
export const portfolioThemeSchema = z
	.enum(PORTFOLIO_THEMES)
	.describe(
		"The portfolio theme: lugas, prima (free), kanvas, mozaik, paper, brutal, sintaks, warta, sisi, aurora, rancang, galeri, balok, kristal, kontur, tenun, sablon, irama, taman, semilir or kilat (Plus).",
	);
export const defaultPortfolioTheme: PortfolioTheme = "lugas";

export const PORTFOLIO_SCHEMES = ["light", "dark", "auto"] as const;
export type PortfolioScheme = (typeof PORTFOLIO_SCHEMES)[number];

/**
 * How the page's navigation is drawn when the person picks one: `bar` sticks to the top across the page, `floating` is
 * a rounded island that follows the scroll, `dock` sits at the bottom of the screen like an app's. A portfolio without
 * a choice keeps the theme's own header.
 */
export const PORTFOLIO_NAVIGATIONS = ["bar", "floating", "dock"] as const;
export type PortfolioNavigation = (typeof PORTFOLIO_NAVIGATIONS)[number];

/** How the navigation's menu opens on a phone: the theme's drop-down, a drawer from the side, or a sheet from below. */
export const PORTFOLIO_MENUS = ["dropdown", "drawer", "sheet"] as const;
export type PortfolioMenu = (typeof PORTFOLIO_MENUS)[number];
export const defaultPortfolioMenu: PortfolioMenu = "dropdown";

/**
 * A tint for the page's neutral colours (background, cards, borders, grey text): pure greys, a warm or a cool cast, or
 * a trace of the accent. A portfolio without one keeps the theme's own neutrals.
 */
export const PORTFOLIO_TONES = ["neutral", "warm", "cool", "accent"] as const;
export type PortfolioTone = (typeof PORTFOLIO_TONES)[number];

/** Movement while scrolling: none, or sections that rise into view (only where the browser can do it without script). */
export const PORTFOLIO_MOTIONS = ["none", "reveal"] as const;
export type PortfolioMotion = (typeof PORTFOLIO_MOTIONS)[number];

/** The corner radius a person may set, in px, for cards and pictures; buttons and small parts follow from it. */
export const PORTFOLIO_RADIUS = { min: 0, max: 32, step: 2 } as const;

/** Intro text effects (in-house, not React Bits; `02-teknis.md` section 23). `none` is no effect. */
export const PORTFOLIO_HERO_EFFECTS = [
	"none",
	"fade-up",
	"shimmer",
	"gradient",
	"typewriter",
	"scramble",
	"vector-hover",
] as const;
export type PortfolioHeroEffect = (typeof PORTFOLIO_HERO_EFFECTS)[number];

/** How a metric widget is drawn: KPI card, big number, or before → after bars. */
export const PORTFOLIO_METRIC_VARIANTS = ["kpi", "big", "ba"] as const;
export type PortfolioMetricVariant = (typeof PORTFOLIO_METRIC_VARIANTS)[number];

/**
 * Every layout variant a section can take in some theme. A theme supports a subset (`PortfolioThemeInfo.variants`);
 * a stored value it doesn't support renders as the theme's default. The intro without a photo is automatic.
 */
export const PORTFOLIO_VARIANT_OPTIONS = {
	hero: ["photo-top", "photo-left", "photo-right", "big-name", "bento"],
	work: ["list", "grid-2", "grid-3", "featured-grid", "bento"],
	services: ["cards", "list"],
	testimonials: ["cards", "carousel"],
	clients: ["grayscale", "color"],
	experience: ["timeline", "compact"],
	education: ["timeline", "compact"],
	skills: ["chips", "groups"],
	metric: PORTFOLIO_METRIC_VARIANTS,
} as const satisfies Record<string, readonly string[]>;
export type PortfolioVariantKey = keyof typeof PORTFOLIO_VARIANT_OPTIONS;
export type PortfolioVariantValue<K extends PortfolioVariantKey = PortfolioVariantKey> =
	(typeof PORTFOLIO_VARIANT_OPTIONS)[K][number];
export const PORTFOLIO_VARIANT_KEYS = Object.keys(PORTFOLIO_VARIANT_OPTIONS) as PortfolioVariantKey[];

export function isPortfolioVariant(key: string, value: unknown): boolean {
	const options = (PORTFOLIO_VARIANT_OPTIONS as Record<string, readonly string[]>)[key];
	return Boolean(options && typeof value === "string" && options.includes(value));
}

/** The eight curated accents (`01-desain.md` section 6). */
export const PORTFOLIO_ACCENTS = {
	samudra: { label: "Samudra", color: "#1D4ED8" },
	toska: { label: "Toska", color: "#0F766E" },
	daun: { label: "Daun", color: "#15803D" },
	kunyit: { label: "Kunyit", color: "#EAB308" },
	jingga: { label: "Jingga", color: "#EA580C" },
	cabai: { label: "Cabai", color: "#DC2626" },
	anggrek: { label: "Anggrek", color: "#7C3AED" },
	grafit: { label: "Grafit", color: "#334155" },
} as const;
export type PortfolioAccentId = keyof typeof PORTFOLIO_ACCENTS;
export const PORTFOLIO_ACCENT_IDS = Object.keys(PORTFOLIO_ACCENTS) as PortfolioAccentId[];
/** Used when the accent follows a resume the portfolio doesn't have. */
export const fallbackPortfolioAccent: PortfolioAccentId = "samudra";

type FontPair = {
	label: string;
	heading: string;
	body: string;
	/** Width of the name's letters (Archivo at 72% in Kanvas). */
	nameStretch?: string;
	/** Whether the theme sets the name in capitals with this pair. */
	nameUppercase?: boolean;
};

/**
 * Curated heading + body pairs, all in `packages/fonts/src/webfontlist.json` and freely licensed. Themes offer five or
 * six each (`PortfolioThemeInfo.fontPairs`, the first being the theme's default). Monospace defaults to IBM Plex Mono.
 */
export const PORTFOLIO_FONT_PAIRS = {
	"space-inter": { label: "Space Grotesk + Inter", heading: "Space Grotesk", body: "Inter" },
	"google-sans": { label: "Google Sans", heading: "Google Sans", body: "Google Sans" },
	jakarta: { label: "Plus Jakarta Sans", heading: "Plus Jakarta Sans", body: "Plus Jakarta Sans" },
	"averia-figtree": { label: "Averia Serif Libre + Figtree", heading: "Averia Serif Libre", body: "Figtree" },
	"lora-figtree": { label: "Lora + Figtree", heading: "Lora", body: "Figtree" },
	manrope: { label: "Manrope", heading: "Manrope", body: "Manrope" },
	"dm-sans": { label: "DM Sans", heading: "DM Sans", body: "DM Sans" },
	"source-serif-sans": { label: "Source Serif 4 + Source Sans 3", heading: "Source Serif 4", body: "Source Sans 3" },
	atkinson: { label: "Atkinson Hyperlegible", heading: "Atkinson Hyperlegible", body: "Atkinson Hyperlegible" },
	"source-plex": { label: "Source Serif 4 + IBM Plex Sans", heading: "Source Serif 4", body: "IBM Plex Sans" },
	"caslon-public": { label: "Libre Caslon Text + Public Sans", heading: "Libre Caslon Text", body: "Public Sans" },
	"plex-serif-sans": { label: "IBM Plex Serif + IBM Plex Sans", heading: "IBM Plex Serif", body: "IBM Plex Sans" },
	"literata-work": { label: "Literata + Work Sans", heading: "Literata", body: "Work Sans" },
	archivo: { label: "Archivo", heading: "Archivo", body: "Archivo", nameStretch: "72%", nameUppercase: true },
	"bodoni-work": { label: "Bodoni Moda + Work Sans", heading: "Bodoni Moda", body: "Work Sans" },
	"syne-dm": { label: "Syne + DM Sans", heading: "Syne", body: "DM Sans" },
	instrument: { label: "Instrument Serif + Instrument Sans", heading: "Instrument Serif", body: "Instrument Sans" },
	"bricolage-dm": { label: "Bricolage Grotesque + DM Sans", heading: "Bricolage Grotesque", body: "DM Sans" },
	"bricolage-onest": { label: "Bricolage Grotesque + Onest", heading: "Bricolage Grotesque", body: "Onest" },
	"unbounded-albert": { label: "Unbounded + Albert Sans", heading: "Unbounded", body: "Albert Sans" },
	outfit: { label: "Outfit", heading: "Outfit", body: "Outfit" },
	"sora-dm": { label: "Sora + DM Sans", heading: "Sora", body: "DM Sans" },
	rethink: { label: "Rethink Sans", heading: "Rethink Sans", body: "Rethink Sans" },
	"redhat-albert": { label: "Red Hat Display + Albert Sans", heading: "Red Hat Display", body: "Albert Sans" },
	geist: { label: "Geist", heading: "Geist", body: "Geist" },
	"jetbrains-hanken": { label: "JetBrains Mono + Hanken Grotesk", heading: "JetBrains Mono", body: "Hanken Grotesk" },
	"newsreader-franklin": { label: "Newsreader + Libre Franklin", heading: "Newsreader", body: "Libre Franklin" },
	"spectral-public": { label: "Spectral + Public Sans", heading: "Spectral", body: "Public Sans" },
	inter: { label: "Inter", heading: "Inter", body: "Inter" },
	"fraunces-inter": { label: "Fraunces + Inter", heading: "Fraunces", body: "Inter" },
	mona: { label: "Mona Sans", heading: "Mona Sans", body: "Mona Sans" },
	"chakra-plex": { label: "Chakra Petch + IBM Plex Sans", heading: "Chakra Petch", body: "IBM Plex Sans" },
	barlow: { label: "Barlow Condensed + Barlow", heading: "Barlow Condensed", body: "Barlow" },
	"cormorant-jost": { label: "Cormorant Garamond + Jost", heading: "Cormorant Garamond", body: "Jost" },
	"playfair-karla": { label: "Playfair Display + Karla", heading: "Playfair Display", body: "Karla" },
	"sofia-instrument": {
		label: "Sofia Sans Extra Condensed + Instrument Sans",
		heading: "Sofia Sans Extra Condensed",
		body: "Instrument Sans",
	},
	rubik: { label: "Rubik", heading: "Rubik", body: "Rubik" },
	geologica: { label: "Geologica + Inter", heading: "Geologica", body: "Inter" },
	schibsted: { label: "Schibsted Grotesk", heading: "Schibsted Grotesk", body: "Schibsted Grotesk" },
} as const satisfies Record<string, FontPair>;
export type PortfolioFontPairId = keyof typeof PORTFOLIO_FONT_PAIRS;
export const PORTFOLIO_FONT_PAIR_IDS = Object.keys(PORTFOLIO_FONT_PAIRS) as PortfolioFontPairId[];
export const PORTFOLIO_MONO_FONT = "IBM Plex Mono";

type VariantSupport = { [K in PortfolioVariantKey]: readonly PortfolioVariantValue<K>[] };

export type PortfolioThemeInfo = {
	id: PortfolioTheme;
	name: string;
	/** Free themes are open to every plan; Plus themes need a paid plan where billing applies. */
	plan: "free" | "plus";
	defaultScheme: Exclude<PortfolioScheme, "auto">;
	/** The theme's own corner radius for cards, in px (`--pf-radius` in its rules), where the radius control starts. */
	radius: number;
	/** Used only when following a resume with no usable accent (including portfolios without a resume). */
	fallbackAccent?: string;
	/** A theme's own face for figures and dates; otherwise the shared IBM Plex Mono. */
	monoFont?: string;
	/** Supported effects; the first is the theme's default. */
	effects: readonly PortfolioHeroEffect[];
	/** Offered font pairs; the first is the theme's default. */
	fontPairs: readonly PortfolioFontPairId[];
	/** Supported variants per section; the first is the theme's default. */
	variants: VariantSupport;
	/** Section order until the user reorders. Free sections and the resume's custom sections go before contact. */
	sectionOrder: readonly PortfolioStandardSection[];
};

const allMetricVariants = (first: PortfolioMetricVariant) =>
	[first, ...PORTFOLIO_METRIC_VARIANTS.filter((variant) => variant !== first)] as const;

/** Theme metadata (`01-desain.md` sections 5 and 18). Phase 02 and 06 give the themes their CSS. */
export const PORTFOLIO_THEME_INFO: Record<PortfolioTheme, PortfolioThemeInfo> = {
	lugas: {
		id: "lugas",
		name: "Lugas",
		plan: "free",
		defaultScheme: "light",
		radius: 14,
		effects: ["fade-up", "none", "shimmer", "gradient", "typewriter", "scramble", "vector-hover"],
		fontPairs: ["jakarta", "lora-figtree", "manrope", "dm-sans", "source-serif-sans", "atkinson"],
		variants: {
			hero: ["photo-top", "photo-left"],
			work: ["list", "grid-2", "featured-grid"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"languages",
			"awards",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	prima: {
		id: "prima",
		name: "Prima",
		plan: "free",
		defaultScheme: "light",
		radius: 2,
		effects: ["none", "fade-up", "shimmer", "typewriter"],
		fontPairs: ["source-plex", "manrope", "caslon-public", "plex-serif-sans", "literata-work"],
		variants: {
			hero: ["photo-right", "photo-left"],
			work: ["grid-2", "grid-3", "list"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"about",
			"experience",
			"work",
			"services",
			"testimonials",
			"clients",
			"education",
			"certifications",
			"awards",
			"skills",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	kanvas: {
		id: "kanvas",
		name: "Kanvas",
		plan: "plus",
		defaultScheme: "dark",
		radius: 4,
		effects: ["vector-hover", "none", "fade-up", "shimmer", "gradient", "typewriter"],
		fontPairs: ["archivo", "bodoni-work", "syne-dm", "instrument", "bricolage-dm"],
		variants: {
			hero: ["big-name"],
			work: ["featured-grid", "grid-2", "grid-3"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"awards",
			"languages",
			"certifications",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	brutal: {
		id: "brutal",
		name: "Brutal",
		plan: "plus",
		defaultScheme: "light",
		radius: 3,
		fallbackAccent: "#FFD23F",
		monoFont: "IBM Plex Mono",
		effects: ["none", "fade-up", "typewriter", "scramble", "vector-hover"],
		fontPairs: ["space-inter", "syne-dm", "jakarta", "archivo", "outfit"],
		variants: {
			hero: ["photo-right", "photo-left", "big-name"],
			work: ["grid-2", "grid-3", "featured-grid", "list"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["color", "grayscale"],
			experience: ["timeline", "compact"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"experience",
			"skills",
			"testimonials",
			"clients",
			"education",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	paper: {
		id: "paper",
		name: "Paper",
		plan: "plus",
		defaultScheme: "light",
		radius: 4,
		fallbackAccent: "#F54E00",
		monoFont: "JetBrains Mono",
		effects: ["none", "fade-up", "shimmer", "gradient", "typewriter", "scramble", "vector-hover"],
		fontPairs: ["google-sans", "jakarta", "manrope", "dm-sans", "source-serif-sans"],
		variants: {
			hero: ["photo-top", "photo-right", "photo-left"],
			work: ["list", "grid-2", "grid-3"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"experience",
			"education",
			"awards",
			"skills",
			"work",
			"services",
			"testimonials",
			"clients",
			"certifications",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	mozaik: {
		id: "mozaik",
		name: "Mozaik",
		plan: "plus",
		defaultScheme: "light",
		radius: 26,
		effects: ["gradient", "none", "fade-up", "shimmer", "typewriter", "scramble", "vector-hover"],
		fontPairs: ["bricolage-onest", "unbounded-albert", "outfit", "sora-dm", "rethink", "redhat-albert"],
		variants: {
			hero: ["bento"],
			work: ["bento", "grid-2"],
			services: ["cards", "list"],
			testimonials: ["carousel", "cards"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"skills",
			"education",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	sintaks: {
		id: "sintaks",
		name: "Sintaks",
		plan: "plus",
		defaultScheme: "dark",
		radius: 14,
		fallbackAccent: "#22C55E",
		monoFont: "JetBrains Mono",
		effects: ["scramble", "none", "fade-up", "typewriter", "shimmer"],
		fontPairs: ["geist", "jetbrains-hanken", "space-inter", "dm-sans", "manrope"],
		variants: {
			hero: ["photo-right", "photo-left", "big-name"],
			work: ["grid-2", "list", "grid-3"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"about",
			"work",
			"skills",
			"experience",
			"services",
			"testimonials",
			"clients",
			"education",
			"certifications",
			"awards",
			"publications",
			"languages",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	warta: {
		id: "warta",
		name: "Warta",
		plan: "plus",
		defaultScheme: "light",
		radius: 0,
		fallbackAccent: "#B42318",
		effects: ["fade-up", "none", "shimmer", "typewriter"],
		fontPairs: ["newsreader-franklin", "spectral-public", "source-serif-sans", "caslon-public", "literata-work"],
		variants: {
			hero: ["big-name", "photo-top", "photo-left"],
			work: ["featured-grid", "list", "grid-2"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"publications",
			"experience",
			"services",
			"testimonials",
			"clients",
			"awards",
			"education",
			"skills",
			"certifications",
			"languages",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	sisi: {
		id: "sisi",
		name: "Sisi",
		plan: "plus",
		defaultScheme: "light",
		radius: 10,
		fallbackAccent: "#0F766E",
		monoFont: "Geist Mono",
		effects: ["fade-up", "none", "shimmer", "gradient", "typewriter", "scramble"],
		fontPairs: ["inter", "geist", "fraunces-inter", "manrope", "space-inter", "jakarta"],
		variants: {
			hero: ["photo-top", "photo-left", "big-name"],
			work: ["list", "grid-2", "featured-grid"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"about",
			"experience",
			"work",
			"services",
			"testimonials",
			"clients",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	aurora: {
		id: "aurora",
		name: "Aurora",
		plan: "plus",
		defaultScheme: "dark",
		radius: 22,
		fallbackAccent: "#8B5CF6",
		effects: ["gradient", "none", "fade-up", "shimmer", "typewriter", "scramble"],
		fontPairs: ["mona", "sora-dm", "outfit", "space-inter", "unbounded-albert", "instrument"],
		variants: {
			hero: ["photo-right", "photo-top", "big-name"],
			work: ["featured-grid", "grid-2", "grid-3"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	rancang: {
		id: "rancang",
		name: "Rancang",
		plan: "plus",
		defaultScheme: "dark",
		radius: 0,
		fallbackAccent: "#F5B83D",
		monoFont: "IBM Plex Mono",
		effects: ["scramble", "none", "fade-up", "typewriter", "vector-hover"],
		fontPairs: ["chakra-plex", "space-inter", "jetbrains-hanken", "barlow", "geist"],
		variants: {
			hero: ["photo-right", "photo-left", "big-name"],
			work: ["grid-2", "list", "grid-3"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	galeri: {
		id: "galeri",
		name: "Galeri",
		plan: "plus",
		defaultScheme: "light",
		radius: 0,
		fallbackAccent: "#8A5A2B",
		effects: ["fade-up", "none", "shimmer", "typewriter"],
		fontPairs: ["cormorant-jost", "bodoni-work", "instrument", "playfair-karla", "fraunces-inter"],
		variants: {
			hero: ["big-name", "photo-left", "photo-right"],
			work: ["featured-grid", "grid-2", "list"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	balok: {
		id: "balok",
		name: "Balok",
		plan: "plus",
		defaultScheme: "light",
		radius: 16,
		fallbackAccent: "#2F6BFF",
		effects: ["none", "fade-up", "shimmer", "gradient", "typewriter", "scramble"],
		fontPairs: ["rubik", "outfit", "unbounded-albert", "jakarta", "space-inter", "bricolage-dm"],
		variants: {
			hero: ["photo-right", "photo-top", "big-name"],
			work: ["featured-grid", "grid-2", "grid-3"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["color", "grayscale"],
			experience: ["timeline", "compact"],
			education: ["timeline", "compact"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("kpi"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	kristal: {
		id: "kristal",
		name: "Kristal",
		plan: "plus",
		defaultScheme: "dark",
		radius: 20,
		fallbackAccent: "#FF6B8B",
		effects: ["none", "shimmer", "fade-up", "gradient", "typewriter"],
		fontPairs: ["geologica", "outfit", "sora-dm", "syne-dm", "redhat-albert", "instrument"],
		variants: {
			hero: ["big-name", "photo-right", "photo-top"],
			work: ["featured-grid", "grid-2", "list"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	kontur: {
		id: "kontur",
		name: "Kontur",
		plan: "plus",
		defaultScheme: "light",
		radius: 14,
		fallbackAccent: "#0E9F8E",
		effects: ["fade-up", "none", "shimmer", "typewriter", "vector-hover"],
		fontPairs: ["schibsted", "bricolage-onest", "lora-figtree", "manrope", "instrument", "literata-work"],
		variants: {
			hero: ["big-name", "photo-left", "photo-top"],
			work: ["grid-2", "featured-grid", "list"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["timeline", "compact"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	tenun: {
		id: "tenun",
		name: "Tenun",
		plan: "plus",
		defaultScheme: "dark",
		radius: 6,
		fallbackAccent: "#C5362B",
		effects: ["fade-up", "none", "shimmer", "gradient", "typewriter"],
		fontPairs: ["fraunces-inter", "lora-figtree", "bodoni-work", "playfair-karla", "bricolage-dm", "manrope"],
		variants: {
			hero: ["big-name", "photo-right", "photo-top"],
			work: ["featured-grid", "grid-2", "list"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["timeline", "compact"],
			education: ["timeline", "compact"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	sablon: {
		id: "sablon",
		name: "Sablon",
		plan: "plus",
		defaultScheme: "light",
		radius: 0,
		fallbackAccent: "#FF5A9E",
		effects: ["none", "fade-up", "typewriter", "scramble"],
		fontPairs: ["sofia-instrument", "barlow", "archivo", "unbounded-albert", "bricolage-onest", "space-inter"],
		variants: {
			hero: ["big-name", "photo-right", "photo-left"],
			work: ["featured-grid", "grid-2", "list"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["chips", "groups"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"about",
			"work",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	irama: {
		id: "irama",
		name: "Irama",
		plan: "plus",
		defaultScheme: "dark",
		radius: 12,
		fallbackAccent: "#FF602B",
		effects: ["fade-up", "none", "shimmer", "typewriter"],
		fontPairs: ["bricolage-dm", "space-inter", "geist", "outfit", "sora-dm"],
		variants: {
			hero: ["photo-right", "photo-left"],
			work: ["list", "grid-2"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	taman: {
		id: "taman",
		name: "Taman",
		plan: "plus",
		defaultScheme: "light",
		radius: 24,
		fallbackAccent: "#28644C",
		effects: ["fade-up", "none", "shimmer", "typewriter"],
		fontPairs: ["fraunces-inter", "lora-figtree", "spectral-public", "source-plex", "literata-work"],
		variants: {
			hero: ["photo-top", "big-name"],
			work: ["grid-2", "list"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	semilir: {
		id: "semilir",
		name: "Semilir",
		plan: "plus",
		defaultScheme: "light",
		radius: 10,
		fallbackAccent: "#C2452D",
		effects: ["fade-up", "none", "shimmer", "typewriter"],
		fontPairs: ["averia-figtree", "lora-figtree", "fraunces-inter", "literata-work", "newsreader-franklin"],
		variants: {
			hero: ["photo-right", "photo-left", "photo-top"],
			work: ["grid-2", "list"],
			services: ["cards", "list"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
	kilat: {
		id: "kilat",
		name: "Kilat",
		plan: "plus",
		defaultScheme: "dark",
		radius: 0,
		fallbackAccent: "#E3202F",
		effects: ["fade-up", "none", "scramble", "typewriter", "shimmer"],
		fontPairs: ["barlow", "sofia-instrument", "archivo", "chakra-plex", "space-inter"],
		variants: {
			hero: ["photo-right", "photo-left"],
			work: ["grid-2", "list"],
			services: ["list", "cards"],
			testimonials: ["cards", "carousel"],
			clients: ["grayscale", "color"],
			experience: ["compact", "timeline"],
			education: ["compact", "timeline"],
			skills: ["groups", "chips"],
			metric: allMetricVariants("big"),
		},
		sectionOrder: [
			"work",
			"about",
			"services",
			"testimonials",
			"clients",
			"experience",
			"education",
			"skills",
			"certifications",
			"awards",
			"languages",
			"publications",
			"volunteer",
			"interests",
			"profiles",
			"contact",
		],
	},
};

/** The themes, in the order the theme gallery shows them. */
export const portfolioThemeLineup: readonly PortfolioThemeInfo[] = PORTFOLIO_THEMES.map(
	(id) => PORTFOLIO_THEME_INFO[id],
);

export function isFreePortfolioTheme(theme: PortfolioTheme): boolean {
	return PORTFOLIO_THEME_INFO[theme].plan === "free";
}

/** The variant a theme draws for a section: the stored one when the theme supports it, otherwise its default. */
export function themeVariant<K extends PortfolioVariantKey>(
	theme: PortfolioTheme,
	key: K,
	stored: string | undefined,
): PortfolioVariantValue<K> {
	const supported = PORTFOLIO_THEME_INFO[theme].variants[key] as readonly PortfolioVariantValue<K>[];
	const match = supported.find((variant) => variant === stored);
	return match ?? (supported[0] as PortfolioVariantValue<K>);
}

/** The intro effect a theme plays: the stored one when the theme supports it, otherwise its default. */
export function themeEffect(theme: PortfolioTheme, stored: PortfolioHeroEffect | undefined): PortfolioHeroEffect {
	const { effects } = PORTFOLIO_THEME_INFO[theme];
	return stored && effects.includes(stored) ? stored : (effects[0] ?? "none");
}

/** The font pair a theme uses: the chosen one when the theme offers it, otherwise its default. */
export function themeFontPair(theme: PortfolioTheme, stored: PortfolioFontPairId | undefined): PortfolioFontPairId {
	const { fontPairs } = PORTFOLIO_THEME_INFO[theme];
	return stored && fontPairs.includes(stored) ? stored : (fontPairs[0] ?? "jakarta");
}

/** Light or dark when chosen, otherwise the theme's own mode; `auto` follows the visitor's device. */
export function themeScheme(theme: PortfolioTheme, stored: PortfolioScheme | undefined): PortfolioScheme {
	return stored ?? PORTFOLIO_THEME_INFO[theme].defaultScheme;
}

/** The corner radius in px: the chosen one, kept within the allowed range, otherwise null (the theme's own corners). */
export function themeRadius(stored: number | undefined): number | null {
	if (typeof stored !== "number" || !Number.isFinite(stored)) return null;
	return Math.min(PORTFOLIO_RADIUS.max, Math.max(PORTFOLIO_RADIUS.min, Math.round(stored)));
}
