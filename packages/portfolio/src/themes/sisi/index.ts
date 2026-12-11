import type { ThemeRenderer } from "..";
import { SISI_CSS } from "./css";
import { SISI_PALETTE } from "./palette";
import { SisiPage } from "./theme";

/**
 * Sisi as the renderer uses it. Headings load in 500 (the figures at a glance, quotes) and 600 (the name, section and
 * work titles); the name preloads in 600. Every pair Sisi offers has both weights.
 */
export const SISI_RENDERER: ThemeRenderer = {
	id: "sisi",
	Page: SisiPage,
	css: SISI_CSS,
	palette: SISI_PALETTE,
	headingWeights: ["500", "600"],
	nameWeight: "600",
};
