import type { PortfolioDesign } from "@rezumi/schema/portfolio/data";
import type { PortfolioFontPairId, PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import { PORTFOLIO_THEME_INFO, themeFontPair } from "@rezumi/schema/portfolio/themes";

/**
 * What the font pair list shows as chosen. The theme's own pair, or one this theme doesn't offer (picked on another
 * theme), is the theme's default, as the page draws it; the list has no entry of its own for either.
 */
export function fontChoice(
	theme: PortfolioTheme,
	fonts: PortfolioDesign["fonts"],
): PortfolioFontPairId | "theme" | "resume" {
	if (fonts.source !== "pair") return fonts.source;
	const pair = themeFontPair(theme, fonts.id);
	return pair === PORTFOLIO_THEME_INFO[theme].fontPairs[0] ? "theme" : pair;
}
