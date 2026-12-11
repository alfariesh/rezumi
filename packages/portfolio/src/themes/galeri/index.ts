import type { ThemeRenderer } from "..";
import { GALERI_CSS } from "./css";
import { GALERI_PALETTE } from "./palette";
import { GaleriPage } from "./theme";

/**
 * Galeri as the renderer uses it. The serif loads in 300 (the name, room titles, About's pull quote, quotations), 400
 * (work titles, the CV, service names) and 500 (the wordmark); a pair without a 300 (Bodoni, Playfair, Instrument)
 * draws those in its lightest weight. The name preloads in 300. Work titles, numerals and
 * figures are italic, so 300 and 400 load in italics too.
 */
export const GALERI_RENDERER: ThemeRenderer = {
	id: "galeri",
	Page: GaleriPage,
	css: GALERI_CSS,
	palette: GALERI_PALETTE,
	headingWeights: ["300", "400", "500"],
	headingItalics: ["300", "400"],
	nameWeight: "300",
};
