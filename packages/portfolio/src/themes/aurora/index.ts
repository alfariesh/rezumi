import type { ThemeRenderer } from "..";
import { AURORA_CSS } from "./css";
import { AURORA_PALETTE } from "./palette";
import { AuroraPage } from "./theme";

/**
 * Aurora as the renderer uses it. Headings load in 500 (the work cards' and services' titles) and 600 (the name and
 * section titles); the name preloads in 600. A pair without those weights (Instrument Serif has only 400) gets its
 * nearest, and the theme never fakes a bold (`font-synthesis-weight`).
 */
export const AURORA_RENDERER: ThemeRenderer = {
	id: "aurora",
	Page: AuroraPage,
	css: AURORA_CSS,
	palette: AURORA_PALETTE,
	headingWeights: ["500", "600"],
	nameWeight: "600",
};
