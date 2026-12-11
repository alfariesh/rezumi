import type { ThemeRenderer } from "..";
import { RANCANG_CSS } from "./css";
import { RANCANG_PALETTE } from "./palette";
import { RancangPage } from "./theme";

/**
 * Rancang as the renderer uses it. Headings load in 600 (section titles, figures, readouts) and 700 (the lettered
 * name, preloaded); labels, dimensions and specs use the mono face in 400 and 700 (`monoFont`). Every font pair the
 * theme offers has both weights.
 */
export const RANCANG_RENDERER: ThemeRenderer = {
	id: "rancang",
	Page: RancangPage,
	css: RANCANG_CSS,
	palette: RANCANG_PALETTE,
	headingWeights: ["600", "700"],
	nameWeight: "700",
};
