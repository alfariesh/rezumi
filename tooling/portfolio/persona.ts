/**
 * The fictional people of the portfolio themes (`01-desain.md` sections 5 and 14), one folder per language in
 * `personas/<slug>/` (multilingual SEO Phase 08). Each language shows the people of the CV gallery in that language
 * (`tooling/templates/personas/<locale>`), one per template: in Indonesian Nadia Rahmawati (Lugas, Paper), Anindya
 * Dewi (Prima), Bayu Saputra (Kanvas), Citra Maharani (Mozaik, Brutal), Raka Mahendra (Sintaks) and Laras
 * Kusumawardhani (Warta); in English Maya Thompson, Sophia Marchetti, Jonah Reyes, Chloe Nguyen, David Okonkwo and
 * Nora Gallagher. The ids name the theme slots, not the people. Their portfolios follow the Phase 00
 * mockups (`.agents/docs/plans/portfolio/mockups/<theme>.html`). Every name, company, client, testimonial, number and
 * link is made up. Theme-specific WebP pictures live in `images/`. Sample wordmarks come from `logos/`. Sample PDFs are drawn here.
 *
 * Variants (`02-teknis.md` section 22): `full` (A) fills everything, every block type included; `minimal` (B) has no
 * photo, no work pictures and one Text block per work; `long` (C) has many works, a very long name and long work
 * titles; `rtl` (D) is the full portfolio as an Arabic (`ar-SA`) page with an Arabic intro.
 */
import type { PortfolioSampleLocale } from "@rezumi/portfolio/theme-sample";
import type { PortfolioDataInput } from "@rezumi/schema/portfolio/data";
import type { PortfolioScheme, PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import type { ResumeData } from "@rezumi/schema/resume/data";
import type { Template } from "@rezumi/schema/templates";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { PORTFOLIO_LIMITS } from "@rezumi/schema/portfolio/limits";
import { portfolioThemeSchema } from "@rezumi/schema/portfolio/themes";
import { personas as galleryResumes } from "../templates/personas";
import { buildPersonaResume } from "../templates/personas/persona";
import { de } from "./personas/de";
import { en } from "./personas/en";
import { enGb } from "./personas/en-gb";
import { es } from "./personas/es";
import { fr } from "./personas/fr";
import { id as indonesian } from "./personas/id";
import { ms } from "./personas/ms";
import { ptBr } from "./personas/pt-br";

const IMAGES = new URL("./images/", import.meta.url);

export const PERSONA_IDS = ["nadia", "anindya", "bayu", "citra", "raka", "laras"] as const;
export type PersonaId = (typeof PERSONA_IDS)[number];
/**
 * The languages with samples, by their folder name (`personas/<lang>`, the address prefix; English is `en`). Each is
 * a language in `portfolioSampleLocales` (`@rezumi/portfolio/theme-sample`), which the web reads.
 */
export const PERSONA_LOCALES = {
	en: "en-US",
	id: "id-ID",
	de: "de-DE",
	ms: "ms-MY",
	es: "es-ES",
	fr: "fr-FR",
	"pt-br": "pt-BR",
	"en-gb": "en-GB",
} as const satisfies Record<string, PortfolioSampleLocale>;
export type PersonaLang = keyof typeof PERSONA_LOCALES;
export const PERSONA_LANGS = Object.keys(PERSONA_LOCALES) as PersonaLang[];
export const PERSONA_VARIANTS = ["full", "minimal", "long", "rtl"] as const;
export type PersonaVariant = (typeof PERSONA_VARIANTS)[number];

/** A text in the persona file's own language. */
type Text = string;

type WorkInput = NonNullable<NonNullable<PortfolioDataInput["works"]>["items"]>[number];
type BlockInput = NonNullable<WorkInput["blocks"]>[number];
type MetricInput = NonNullable<NonNullable<PortfolioDataInput["hero"]>["highlights"]>[number];
type ImageInput = NonNullable<WorkInput["cover"]>;

type MetricExtra = Omit<MetricInput, "id" | "label" | "value" | "prefix" | "suffix" | "context" | "change"> & {
	prefix?: Text;
	suffix?: Text;
	context?: Text;
	change?: { direction: "up" | "down" | "neutral"; text: Text; good: boolean };
};

type WorkSource = {
	id: string;
	slug: string;
	title: Text;
	summary: Text;
	role: Text;
	date: Text;
	tags?: readonly Text[];
	/** A project cover from the theme's image set. */
	cover: string;
	/** The first is the metric the work's card highlights; they form a Metrics block after the first block. */
	metrics: readonly MetricInput[];
	blocks: readonly BlockInput[];
	featured?: boolean;
};

/** What a persona's portfolio is written with: the language and its stored media. */
type PersonaKit = {
	t: (text: Text) => string;
	/** A stored picture (960×720 unless `size` says otherwise). */
	picture: (file: string, alt?: Text, size?: { width: number; height: number }) => ImageInput;
	/**
	 * A sample PDF's first page (640×905): the theme's cover art from `images/` (`<theme>-pdf.webp`) with this
	 * persona's own words on it, so each language names its own people and companies.
	 */
	cover: (file: string, words: CoverWords, alt?: Text) => ImageInput;
	clients: NonNullable<PortfolioDataInput["clients"]>;
	/** A sample PDF with `pages` pages, as its storage key. */
	pdf: (name: string, title: string, pages: number) => string;
	metric: (id: string, label: Text, value: number | Text, extra?: MetricExtra) => MetricInput;
	text: (id: string, html: Text) => BlockInput;
	work: (work: WorkSource) => WorkInput;
};

export type PersonaDefinition = {
	id: PersonaId;
	theme: PortfolioTheme;
	/** The template whose Indonesian gallery persona has the same career. */
	resume: Template;
	username: string;
	/** The resume's accent, which the portfolio follows ("Follow resume", the mockup's own colour). */
	accent: string;
	/**
	 * The portrait: a file in `images/` (560 px), or else one of the gallery's photos in `../templates/photos/`
	 * (1024 px, made 560 px when read).
	 */
	photo: string;
	/** Another portrait for a theme with its own art direction (Paper, Brutal), from `images/`. */
	portraits?: Partial<Record<PortfolioTheme, string>>;
	profiles: readonly { network: string; username: string; url: string; icon: string }[];
	/** Variant B's one-sentence intro. */
	minimal: Text;
	/** Variant C's very long name (one word of 19 letters or more) and headline. */
	long: { name: string; headline: Text };
	/** Variant D's Arabic intro. */
	arabic: { headline: string; greeting: string; availability: string };
	portfolio: (kit: PersonaKit) => PortfolioDataInput;
};

const DEFINITIONS: Record<PersonaLang, Record<PersonaId, PersonaDefinition>> = {
	en,
	id: indonesian,
	de,
	ms,
	es,
	fr,
	"pt-br": ptBr,
	"en-gb": enGb,
};

/** The few words the kit adds itself: a cover's alt text and the long variant's longer work titles. */
const KIT_TEXT: Record<PersonaLang, { cover: (title: string) => string; longer: string }> = {
	en: { cover: (title) => `Cover: ${title}`, longer: ": a follow-up note whose title runs much longer" },
	id: { cover: (title) => `Sampul: ${title}`, longer: ": catatan lanjutan yang judulnya jauh lebih panjang" },
	de: { cover: (title) => `Titelbild: ${title}`, longer: ": eine ausführliche Fortsetzung" },
	ms: { cover: (title) => `Kulit: ${title}`, longer: ": catatan susulan yang lebih panjang" },
	es: { cover: (title) => `Portada: ${title}`, longer: ": una nota de seguimiento más extensa" },
	fr: { cover: (title) => `Couverture : ${title}`, longer: " : une note de suivi plus détaillée" },
	"pt-br": { cover: (title) => `Capa: ${title}`, longer: ": uma nota de acompanhamento mais detalhada" },
	"en-gb": { cover: (title) => `Cover: ${title}`, longer: ": a more detailed follow-up note" },
};

/** The persona each theme's gallery picture, mockup and default matrix rows show. */
export const THEME_PERSONAS: Record<PortfolioTheme, PersonaId> = {
	lugas: "nadia",
	prima: "anindya",
	kanvas: "bayu",
	mozaik: "citra",
	paper: "nadia",
	brutal: "citra",
	sintaks: "raka",
	warta: "laras",
	sisi: "raka",
	aurora: "citra",
	rancang: "anindya",
	galeri: "bayu",
	balok: "raka",
	kristal: "nadia",
	kontur: "anindya",
	tenun: "laras",
	sablon: "citra",
	taman: "laras",
	semilir: "laras",
	kilat: "bayu",
	irama: "citra",
};

/** A stored file the persona's portfolio uses. */
type PersonaFile = {
	/** The storage key in the portfolio data. */
	key: string;
	/** The file's name next to a rendered page (`img/<name>`). */
	name: string;
	kind: "image" | "pdf";
	/** Pixel size of a picture; zero for a PDF. */
	width: number;
	height: number;
	pages?: number;
	read: () => Promise<Buffer>;
};

export type Persona = {
	id: PersonaId;
	theme: PortfolioTheme;
	owner: { name: string; username: string };
	resume: ResumeData;
	portfolio: PortfolioDataInput;
	files: PersonaFile[];
	/** The resume's portrait. */
	photo: Pick<PersonaFile, "name" | "read">;
};

const readPicture = (name: string) => () => readFile(new URL(name, IMAGES));

const GALLERY_PHOTOS = new URL("../templates/photos/", import.meta.url);

/** A portrait from `images/`, or a gallery photo at the portfolio's 560 px. */
const readPortrait = (name: string) => async () => {
	const own = new URL(name, IMAGES);
	if (existsSync(own)) return readFile(own);
	return sharp(await readFile(new URL(name, GALLERY_PHOTOS)))
		.resize(560, 560, { fit: "cover", position: "top" })
		.webp({ quality: 82 })
		.toBuffer();
};

// These themes reuse a persona's project stories with their own art direction.
type AlternateArt = { persona: PersonaId; theme: PortfolioTheme; prefix: string };

const ALTERNATE_ART: Partial<Record<PortfolioTheme, AlternateArt>> = {
	paper: { persona: "nadia", theme: "paper", prefix: "lugas-" },
	brutal: { persona: "citra", theme: "brutal", prefix: "mozaik-" },
};

const escapeXml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The words on a sample PDF's cover: a small label above, the title, and a line below it. */
type CoverWords = { label: string; title: string; subtitle: string };

type CoverStyle = {
	font: string;
	weight: number;
	/** Average glyph width in em, to break the title into lines that fit 512 px. */
	glyph: number;
	upper?: boolean;
	/** Where the cover's picture starts; the words stay above it. */
	art: number;
};

const SANS = "Helvetica Neue, Helvetica, Arial, sans-serif";
const SERIF = "Georgia, Times New Roman, serif";

/** The covers' own type, measured from the drawn covers in `images/`. */
const COVER_STYLES: Record<PortfolioTheme, CoverStyle> = {
	lugas: { font: SANS, weight: 700, glyph: 0.56, art: 364 },
	prima: { font: SERIF, weight: 700, glyph: 0.55, art: 370 },
	kanvas: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	mozaik: { font: SANS, weight: 700, glyph: 0.56, art: 359 },
	paper: { font: SERIF, weight: 700, glyph: 0.55, art: 363 },
	brutal: { font: SANS, weight: 900, glyph: 0.72, upper: true, art: 359 },
	sintaks: { font: "Menlo, Courier New, monospace", weight: 700, glyph: 0.61, art: 444 },
	warta: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	// The rest show their persona's own art, whose files carry another theme's name, so these are never drawn with.
	sisi: { font: SANS, weight: 700, glyph: 0.56, art: 364 },
	aurora: { font: SANS, weight: 700, glyph: 0.56, art: 359 },
	rancang: { font: SERIF, weight: 700, glyph: 0.55, art: 370 },
	galeri: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	balok: { font: SANS, weight: 700, glyph: 0.56, art: 364 },
	kristal: { font: SERIF, weight: 700, glyph: 0.55, art: 363 },
	kontur: { font: SERIF, weight: 700, glyph: 0.55, art: 370 },
	tenun: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	sablon: { font: SANS, weight: 700, glyph: 0.56, art: 359 },
	taman: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	semilir: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	kilat: { font: SERIF, weight: 700, glyph: 0.55, art: 367 },
	irama: { font: SANS, weight: 700, glyph: 0.56, art: 359 },
};

/** Breaks `text` into lines of at most `chars` characters, at spaces. */
function breakLines(text: string, chars: number): string[] {
	const lines: string[] = [];
	for (const word of text.split(" ")) {
		const last = lines.at(-1);
		if (last !== undefined && `${last} ${word}`.length <= chars) lines[lines.length - 1] = `${last} ${word}`;
		else lines.push(word);
	}
	return lines;
}

/** Draws `words` on the cover art `file`: the band above the picture is cleared and set again in the cover's type. */
async function drawCover(file: string, words: CoverWords): Promise<Buffer> {
	const theme = portfolioThemeSchema.parse(file.split("-")[0]);
	const style = COVER_STYLES[theme];
	const base = sharp(await readFile(new URL(file, IMAGES)));
	const { data } = await base
		.clone()
		.extract({ left: 30, top: 220, width: 1, height: 1 })
		.raw()
		.toBuffer({ resolveWithObject: true });
	const [r = 255, g = 255, b = 255] = data;
	const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 110;
	const ink = dark ? "#e9f1ec" : "#2a2724";
	const title = style.upper ? words.title.toUpperCase() : words.title;
	let size = 58;
	let lines = breakLines(title, Math.floor(512 / (style.glyph * size)));
	// Smaller type until the title and the line under it clear the picture.
	while (size > 34 && (lines.length > 3 || 207 + (lines.length - 1) * size * 1.04 + 46 > style.art - 12)) {
		size -= 4;
		lines = breakLines(title, Math.floor(512 / (style.glyph * size)));
	}
	const step = size * (style.upper ? 0.98 : 1.04);
	const subtitleY = 207 + (lines.length - 1) * step + 44;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="905">
<rect x="56" y="96" width="528" height="${style.art - 100}" fill="rgb(${r},${g},${b})"/>
<text x="64" y="121" font-family="${SANS}" font-weight="700" font-size="17.5" letter-spacing="2.2" fill="${ink}">${escapeXml(words.label.toUpperCase())}</text>
${lines.map((line, index) => `<text x="62" y="${207 + index * step}" font-family="${style.font}" font-weight="${style.weight}" font-size="${size}" fill="${ink}">${escapeXml(line)}</text>`).join("\n")}
<text x="64" y="${subtitleY}" font-family="${SANS}" font-size="17" fill="${ink}">${escapeXml(words.subtitle)}</text>
</svg>`;
	return base
		.composite([{ input: Buffer.from(svg) }])
		.webp({ quality: 90 })
		.toBuffer();
}

const CLIENT_LOGOS = [
	{ slug: "boltshift", name: "Boltshift", width: 207 },
	{ slug: "45-degrees", name: "45 Degrees", width: 251 },
	{ slug: "3portals", name: "3portals", width: 203 },
	{ slug: "acme-corp", name: "Acme Corp", width: 263 },
	{ slug: "building-blocks", name: "Building Blocks", width: 323 },
] as const;

/** A small valid PDF of A4 pages, each with the title on it. */
function samplePdf(title: string, pages: number): Buffer {
	const ascii = title
		.normalize("NFKD")
		.replace(/[^\x20-\x7e]/g, "")
		.replace(/[()\\]/g, "\\$&");
	const content = `BT /F1 22 Tf 64 760 Td (${ascii}) Tj 0 -32 Td /F1 12 Tf (Sample document for a fictional portfolio.) Tj ET`;
	const objects = [
		"<</Type/Catalog/Pages 2 0 R>>",
		`<</Type/Pages/Kids[${Array.from({ length: pages }, (_, index) => `${index + 5} 0 R`).join(" ")}]/Count ${pages}>>`,
		"<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>",
		`<</Length ${content.length}>>\nstream\n${content}\nendstream`,
		...Array.from(
			{ length: pages },
			() => "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents 4 0 R>>",
		),
	];
	let body = "%PDF-1.4\n";
	const offsets = objects.map((object, index) => {
		const offset = body.length;
		body += `${index + 1} 0 obj\n${object}\nendobj\n`;
		return offset;
	});
	const xref = body.length;
	body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("")}`;
	body += `trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
	return Buffer.from(body, "latin1");
}

function createKit(
	definition: PersonaDefinition,
	lang: PersonaLang,
	files: Map<string, PersonaFile>,
	alternate: AlternateArt | undefined,
	useDarkLogos: boolean,
): PersonaKit {
	const t = (text: Text) => text;
	const root = `uploads/persona-${definition.id}`;
	const register = (file: PersonaFile) => {
		if (!files.has(file.key)) files.set(file.key, file);
		return file;
	};
	const picture: PersonaKit["picture"] = (source, alt = "", size = { width: 960, height: 720 }) => {
		const art = alternate ? source.replace(alternate.prefix, `${alternate.theme}-`) : source;
		// Pictures that only fit an Indonesian story have an international twin in `images/intl/`.
		const intl = lang !== "id" && existsSync(new URL(`intl/${art}`, IMAGES));
		const name = intl ? `intl-${art}` : art;
		const file = register({
			key: `${root}/pictures/portfolio/${name}`,
			name,
			kind: "image",
			...size,
			read: readPicture(intl ? `intl/${art}` : art),
		});
		return { key: file.key, width: file.width, height: file.height, alt: t(alt) };
	};
	const metric: PersonaKit["metric"] = (id, label, value, extra = {}) => {
		const { prefix, suffix, context, change, ...rest } = extra;
		return {
			id,
			label: t(label),
			value: typeof value === "number" ? { kind: "number", number: value } : { kind: "text", text: t(value) },
			...rest,
			...(prefix === undefined ? {} : { prefix: t(prefix) }),
			...(suffix === undefined ? {} : { suffix: t(suffix) }),
			...(context === undefined ? {} : { context: t(context) }),
			...(change ? { change: { ...change, text: t(change.text) } } : {}),
		};
	};
	const cover: PersonaKit["cover"] = (source, words, alt = "") => {
		const art = alternate ? source.replace(alternate.prefix, `${alternate.theme}-`) : source;
		const file = register({
			key: `${root}/pictures/portfolio/${definition.username}-${art}`,
			name: `${definition.username}-${art}`,
			kind: "image",
			width: 640,
			height: 905,
			read: () => drawCover(art, words),
		});
		return { key: file.key, width: file.width, height: file.height, alt: t(alt) };
	};
	return {
		t,
		picture,
		cover,
		clients: {
			items: CLIENT_LOGOS.map(({ slug, name, width }) => {
				const filename = `untitled-ui-${slug}${useDarkLogos ? "-dark" : ""}.webp`;
				const file = register({
					key: `${root}/pictures/portfolio/${filename}`,
					name: filename,
					kind: "image",
					width,
					height: 64,
					read: () => readFile(new URL(`./logos/${filename}`, import.meta.url)),
				});
				return {
					id: `client-${slug}`,
					name,
					logo: { key: file.key, width: file.width, height: file.height, alt: name },
				};
			}),
		},
		pdf: (name, title, pages) => {
			const file = register({
				key: `${root}/documents/portfolio/${name}.pdf`,
				name: `${definition.username}-${name}.pdf`,
				kind: "pdf",
				width: 0,
				height: 0,
				pages,
				read: () => Promise.resolve(samplePdf(title, pages)),
			});
			return file.key;
		},
		metric,
		text: (id, html) => ({ id, type: "text", html: t(html) }),
		work: (work) => {
			const [first, ...rest] = work.blocks;
			const title = t(work.title);
			return {
				id: work.id,
				slug: work.slug,
				title,
				summary: t(work.summary),
				role: t(work.role),
				date: t(work.date),
				tags: (work.tags ?? []).map(t),
				cover: picture(work.cover, KIT_TEXT[lang].cover(title)),
				...(work.metrics[0] ? { highlightMetricId: work.metrics[0].id } : {}),
				// The highlighted metric's block follows the first text block, where a reader expects the result.
				blocks: [
					...(first ? [first] : []),
					...(work.metrics.length ? [{ id: `${work.id}-m`, type: "metrics" as const, items: [...work.metrics] }] : []),
					...rest,
				],
				featured: work.featured ?? false,
				hidden: false,
			};
		},
	};
}

/** The resume: the gallery persona's career in the chosen language, with the portfolio's accent and profiles. */
function personaResume(definition: PersonaDefinition, lang: PersonaLang): ResumeData {
	const locale = PERSONA_LOCALES[lang];
	const source = galleryResumes[locale][definition.resume];
	const data = buildPersonaResume(source, definition.resume, locale);
	data.metadata.design.colors.primary = definition.accent;
	data.picture = { ...data.picture, url: "", hidden: false };
	data.basics.customFields = [];
	data.sections.profiles.items = definition.profiles.map((profile, index) => ({
		id: `${definition.id}-profile-${index + 1}`,
		hidden: false,
		icon: profile.icon,
		iconColor: "",
		network: profile.network,
		username: profile.username,
		website: { url: profile.url, label: "", inlineLink: false },
	}));
	// The portfolio shows works instead of the resume's projects.
	data.sections.projects.items = [];
	return data;
}

/** Sections a minimal page leaves out, so it shows little more than the intro, three works and contact. */
const MINIMAL_HIDDEN = [
	"profiles",
	"experience",
	"education",
	"skills",
	"certifications",
	"languages",
	"awards",
	"publications",
	"volunteer",
	"interests",
] as const;

/** A copy of the items with ids that stay unique, for the long variant. */
function copies<T>(items: readonly T[], tag: string): T[] {
	return items.map(
		(item) => JSON.parse(JSON.stringify(item).replace(/"(id|highlightMetricId)":"([^"]+)"/g, `"$1":"$2-${tag}"`)) as T,
	);
}

/**
 * One persona in one language and variant: the resume, the portfolio data (in its own theme) and the files it uses.
 * Storage keys name a placeholder account (`uploads/persona-<id>/…`).
 */
export function buildPersona(
	id: PersonaId,
	options: { lang?: PersonaLang; variant?: PersonaVariant; theme?: PortfolioTheme; scheme?: PortfolioScheme } = {},
): Persona {
	const { lang = "id", variant = "full" } = options;
	const definition = DEFINITIONS[lang][id];
	const { theme = definition.theme } = options;
	const art = ALTERNATE_ART[theme];
	const alternate = art?.persona === id ? art : undefined;
	const photo = definition.portraits?.[theme] ?? definition.photo;
	const files = new Map<string, PersonaFile>();
	const useDarkLogos = theme === "kanvas" && (options.scheme ?? "dark") === "dark";
	const kit = createKit(definition, lang, files, alternate, useDarkLogos);
	const resume = personaResume(definition, lang);
	const full = { ...definition.portfolio(kit), clients: kit.clients };
	let portfolio: PortfolioDataInput = {
		...full,
		theme,
		locale: PERSONA_LOCALES[lang],
	};

	if (variant === "minimal") {
		const works = (full.works?.items ?? []).slice(0, 3).map((work) => {
			const { cover: _cover, highlightMetricId: _highlight, ...rest } = work;
			return {
				...rest,
				blocks: [{ id: `${work.id}-only`, type: "text" as const, html: `<p>${escapeXml(work.summary ?? "")}</p>` }],
			};
		});
		portfolio = {
			theme,
			locale: portfolio.locale,
			basics: { picture: null },
			hero: { greeting: kit.t(definition.minimal), showPicture: false, buttons: [{ kind: "contact" }] },
			about: { content: "" },
			works: { items: works },
			location: { label: full.location?.label ?? "" },
			contact: full.contact ?? {},
			sections: { order: [], hidden: [...MINIMAL_HIDDEN], titles: {}, hiddenItems: {} },
		};
		// Files only the full page uses stay out, so a seeded account holds just what its page shows.
		files.clear();
	}

	if (variant === "long") {
		resume.basics.name = definition.long.name;
		const works = full.works?.items ?? [];
		const longer = KIT_TEXT[lang].longer;
		portfolio = {
			...portfolio,
			basics: { ...portfolio.basics, headline: kit.t(definition.long.headline) },
			works: {
				items: [
					...works,
					...copies(works, "copy").map((work, index) => ({
						...work,
						slug: `${work.slug}-${index + 2}`,
						title: `${work.title ?? ""}${longer}`.slice(0, PORTFOLIO_LIMITS.text.workTitle),
						featured: false,
					})),
				],
			},
			services: { items: [...(full.services?.items ?? []), ...copies(full.services?.items ?? [], "copy")] },
			testimonials: {
				items: [...(full.testimonials?.items ?? []), ...copies(full.testimonials?.items ?? [], "copy")],
			},
		};
	}

	if (variant === "rtl") {
		portfolio = {
			...portfolio,
			locale: "ar-SA",
			basics: { ...portfolio.basics, headline: definition.arabic.headline },
			hero: {
				...portfolio.hero,
				greeting: definition.arabic.greeting,
				availability: { ...portfolio.hero?.availability, show: true, text: definition.arabic.availability },
			},
		};
	}

	return {
		id,
		theme,
		owner: { name: resume.basics.name, username: definition.username },
		resume,
		portfolio,
		files: [...files.values()],
		photo: { name: photo, read: readPortrait(photo) },
	};
}

export function isPersonaId(value: string): value is PersonaId {
	return (PERSONA_IDS as readonly string[]).includes(value);
}
