import type { PortfolioTheme, PortfolioTone } from "@rezumi/schema/portfolio/themes";
import { PORTFOLIO_THEMES } from "@rezumi/schema/portfolio/themes";
import { gradientColors } from "./effects/colors";
import { readableOnNeutrals, THEME_PALETTES, tonedPalette } from "./themes/palettes";

// What the editor needs to know about the themes without loading them (and React's server renderer): which ones it can
// offer, and how they treat an accent colour.

/** The themes the editor offers, in gallery order: every theme has a renderer (a test keeps the two lists in step). */
export const RENDERED_PORTFOLIO_THEMES: readonly PortfolioTheme[] = PORTFOLIO_THEMES;

/**
 * Whether the page draws `accent` as text in a darker or lighter tone, to keep links and accent text readable on the
 * theme's background and cards in that mode (`01-desain.md` section 6). The editor says so beside the colour.
 */
export function accentIsCorrected(
	theme: PortfolioTheme,
	accent: string,
	scheme: "light" | "dark",
	tone?: PortfolioTone | null,
): boolean {
	const palette = tonedPalette(THEME_PALETTES[theme], tone ?? null, accent)[scheme];
	return readableOnNeutrals(accent, palette).toLowerCase() !== accent.toLowerCase();
}

/**
 * The colours an intro effect demo needs, as the page would draw them for `theme` in `mode`: background, text, the
 * accent as text, and Gradien hidup's three colours.
 */
export function effectDemoColors(
	theme: PortfolioTheme,
	accent: string,
	mode: "light" | "dark",
	tone?: PortfolioTone | null,
) {
	const palette = tonedPalette(THEME_PALETTES[theme], tone ?? null, accent)[mode];
	return {
		bg: palette.bg,
		text: palette.text,
		accentText: readableOnNeutrals(accent, palette),
		gradient: gradientColors(accent, palette),
	};
}
