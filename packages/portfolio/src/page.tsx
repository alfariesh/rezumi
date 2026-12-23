import type { PortfolioPageMessages } from "./messages";
import type { RenderContext } from "./shared/context";
import type { PortfolioView } from "./view";
import { renderToStaticMarkup } from "react-dom/server";
import { designCss, fontFaceCss, portfolioFontFaces, preloadFont } from "./design";
import { effectAssets } from "./effects";
import { PORTFOLIO_LIVE_SCRIPT } from "./live-script";
import { sceneScript } from "./scenes";
import { PORTFOLIO_PAGE_SCRIPT } from "./script";
import { BASE_CSS } from "./shared/base-css";
import { RenderContextValue } from "./shared/context";
import { NAVIGATION_CSS } from "./shared/navigation-css";
import { isPlainUrl } from "./shared/primitives";
import { themeRenderer } from "./themes";
import { tonedPalette } from "./themes/palettes";

export type RenderPortfolioPageInput = {
	view: PortfolioView;
	messages: PortfolioPageMessages;
	/** Shapes of the resume icons the page uses (`portfolioIconNames`), by name; missing ones are left out. */
	icons?: Readonly<Record<string, string>>;
	/**
	 * An image address as the page loads it, or undefined to leave the picture out. By default http(s) addresses and
	 * paths on the page's own site load as given (`pageImageUrl`); anything else (`data:`, `javascript:`, `//host`)
	 * doesn't.
	 */
	imageUrl?: (src: string) => string | undefined;
	/** Directory for theme illustrations in standalone previews. Defaults to the app origin. */
	themeArtBase?: string;
	/** The footer's year. Given rather than read from the clock, so a render is a pure function of its input. */
	year: number;
	/** Where the "Made with Rezumi" badge links: the app's home. */
	creditUrl: string;
	/** How a published page talks to the server. Left out by the editor's preview, so a preview never counts or sends. */
	live?: PortfolioPageLive;
	/**
	 * Which page to draw: the home page (the default) or one work's own page, by the work's id, which must be one of
	 * `view.works` (an unknown id throws). A work's page is the theme's shell around the shared `WorkArticle`, without
	 * the intro or its effect.
	 */
	page?: PortfolioPageKind;
};

/** The portfolio's home page, or one work's own page (`/<username>/work/<slug>`). */
export type PortfolioPageKind = { kind: "home" } | { kind: "work"; workId: string };

/** The contact form's wiring on a published page. */
type PortfolioPageForm =
	| {
			kind: "form";
			/** Where the form posts: `/api/portfolio/<username>/message`. */
			action: string;
			/** Turnstile's public site key. */
			siteKey: string;
			/** The result of a form sent without the page script, from `?contact=` on the address. */
			status?: "sent" | "failed";
	  }
	/** A custom domain: its hostname can't be on the Turnstile widget, so a button opens the form on the app's domain. */
	| { kind: "link"; url: string };

export type PortfolioPageLive = {
	/** Where the page's beacons go: `/api/portfolio/<username>/event`. */
	eventUrl: string;
	/** Where the footer's "Report" link goes: `?report` on this page, or the app's domain from a custom domain. */
	reportUrl: string;
	/** Left out when the view has no form to draw. */
	form?: PortfolioPageForm;
};

export type PortfolioPage = {
	lang: string;
	dir: "ltr" | "rtl";
	/** The mode to set on `<html data-pf-scheme>`: light, dark, or auto (follow the device). */
	scheme: PortfolioView["design"]["scheme"];
	/** The page's body. */
	html: string;
	/** Tags React wants in `<head>` (the preload of the first picture). */
	head: string;
	/** Font faces, tokens, shared and theme rules. */
	css: string;
	/**
	 * The page script (allowed by hash): the same text on every page, plus the intro effect's when it needs one and the
	 * 3D scene's on the home page of a theme that has one.
	 */
	script: string;
	/** A font file worth preloading. */
	preloadFont: string | null;
	/** The page background per mode, for the browser's `theme-color`. */
	themeColors: { light: string; dark: string };
};

/** An address an `<img>` may load: http(s), or a path on the page's own site (not `//host`, no other scheme). */
// Browsers read a leading `\` like `/`, so `/\host` and `\\host` are other sites too.
const PAGE_IMAGE = /^(?:https?:\/\/|\/(?![/\\])|(?![a-z][\d+.a-z-]*:)[^/\\])/i;

/** The default `imageUrl`: allowed addresses (`PAGE_IMAGE`) as given, others left out. */
const pageImageUrl = (src: string) => (isPlainUrl(src) && PAGE_IMAGE.test(src) ? src : undefined);

/**
 * The resume icons a page draws (service, metric and client icons, link cards' brands), for the caller to load before
 * rendering. The intro's highlights are drawn compact, without their icons, so theirs aren't loaded. Given the page,
 * only what it draws: the home page's sections, or one work's blocks; without it, both, for every work.
 */
export function portfolioIconNames(view: PortfolioView, page?: PortfolioPageKind): string[] {
	const names = new Set<string>();
	const works = !page ? view.works : page.kind === "work" ? view.works.filter((work) => work.id === page.workId) : [];
	for (const work of works)
		for (const block of work.blocks) {
			if (block.type === "metrics") for (const metric of block.items) if (metric.icon) names.add(metric.icon);
			if (block.type === "link" && block.brandIcon) names.add(block.brandIcon);
		}
	if (page?.kind === "work") return [...names];
	for (const section of view.sections) {
		if (section.kind === "services") for (const service of section.services) if (service.icon) names.add(service.icon);
		if (section.kind === "clients")
			for (const client of section.clients) if (client.brandIcon) names.add(client.brandIcon);
	}
	return [...names];
}

/** Whether the page draws a navigation design or a phone menu other than the theme's own. */
const customNavigation = (view: PortfolioView) => view.design.navigation !== "theme" || view.design.menu !== "dropdown";

/**
 * Sections that rise into view while scrolling, by a scroll-driven animation: no script, and only where the browser
 * has one and the visitor hasn't asked for less motion. Elsewhere, and in print, sections are simply there. The section
 * only fades and what's in it rises: a link jumps to where the section is drawn, so one drawn lower would stop too far.
 */
const REVEAL_CSS =
	"@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){" +
	// Every theme's sections name themselves by their heading (`Section`, `ExtraSection`); the intro does not.
	'.pf[data-motion="reveal"] main section[aria-labelledby]{view-timeline:--pf-section block;animation:pf-reveal linear both;animation-timeline:--pf-section;animation-range:entry 0% entry 32%}' +
	'.pf[data-motion="reveal"] main section[aria-labelledby]>*{animation:pf-rise linear both;animation-timeline:--pf-section;animation-range:entry 0% entry 32%}' +
	"@keyframes pf-reveal{from{opacity:0}}@keyframes pf-rise{from{translate:0 28px}}}}";

/** The page to draw: a work's page finds the work and its neighbours in `view.works`, the order the page lists them. */
function resolvePage(view: PortfolioView, page: PortfolioPageKind): RenderContext["page"] {
	if (page.kind === "home") return page;
	const index = view.works.findIndex((work) => work.id === page.workId);
	const work = view.works[index];
	if (!work) throw new Error(`The view has no work ${page.workId}.`);
	return {
		kind: "work",
		work,
		previous: index > 0 ? (view.works[index - 1] ?? null) : null,
		next: view.works[index + 1] ?? null,
	};
}

/**
 * Renders a portfolio page from its view (`02-teknis.md` 5.1): plain React to static HTML, CSS as text, no request to
 * any other service. Runs on the server and in the browser (the editor's preview, Phase 03).
 */
export function renderPortfolioPage(input: RenderPortfolioPageInput): PortfolioPage {
	const { view } = input;
	const theme = themeRenderer(view.theme);
	const palette = tonedPalette(theme.palette, view.design.tone, view.design.accent);
	const page = resolvePage(view, input.page ?? { kind: "home" });
	let counter = 0;
	const icons = input.icons ?? {};
	const context: RenderContext = {
		view,
		messages: input.messages,
		locale: view.locale,
		// Only the map's own entries, and only text: a name such as "constructor" must not reach Object's prototype.
		icon: (name) => {
			const shape = name && Object.hasOwn(icons, name) ? icons[name] : undefined;
			return typeof shape === "string" ? shape : null;
		},
		themeArtBase: input.themeArtBase ?? `${input.creditUrl}/portfolio-themes/`,
		imageUrl: input.imageUrl ?? pageImageUrl,
		nextId: (prefix) => `${prefix}-${++counter}`,
		...(input.live ? { live: input.live } : {}),
		page,
	};
	const markup = renderToStaticMarkup(
		<RenderContextValue.Provider value={context}>
			<theme.Page year={input.year} creditUrl={input.creditUrl} />
		</RenderContextValue.Provider>,
	);
	// React hoists a preload for the high-priority picture to the front of its output; it belongs in <head>.
	const hoisted = /^(?:<link [^>]*\/?>)+/.exec(markup)?.[0] ?? "";
	const html = markup.slice(hoisted.length);
	const faces = portfolioFontFaces(view, theme.headingWeights, theme.headingItalics);
	// A work's page has no intro, so it plays no intro effect.
	const effect = page.kind === "home" ? effectAssets(view, palette) : { css: "", script: "" };
	// The scene lives in the intro too. It comes after the page's own script: the menu and the works answer first.
	const scene = page.kind === "home" && theme.scene ? sceneScript(theme.scene) : "";
	return {
		lang: view.locale,
		dir: view.dir,
		scheme: view.design.scheme,
		html,
		head: hoisted,
		css: [
			fontFaceCss(faces, theme.headingDisplay === "optional" ? view.design.fonts.heading : undefined),
			designCss(view, palette),
			BASE_CSS,
			theme.css,
			// After the theme's rules, which it adjusts; a page with the theme's own header and menu doesn't carry them.
			customNavigation(view) ? NAVIGATION_CSS : "",
			view.design.motion === "reveal" ? REVEAL_CSS : "",
			effect.css,
		]
			.filter(Boolean)
			.join("\n"),
		script: PORTFOLIO_PAGE_SCRIPT + effect.script + scene + (input.live ? PORTFOLIO_LIVE_SCRIPT : ""),
		preloadFont: preloadFont(view, faces, theme.nameWeight),
		themeColors: { light: palette.light.bg, dark: palette.dark.bg },
	};
}
