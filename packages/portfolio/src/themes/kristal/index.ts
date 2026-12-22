import type { ThemeRenderer } from "..";
import { KRISTAL_SCENE } from "../../scenes/kristal";
import { KRISTAL_CSS } from "./css";
import { KRISTAL_PALETTE } from "./palette";
import { KristalPage } from "./theme";

/** Kristal as the renderer uses it: light titles in 400 and the name in 500, so the glass stays the heaviest thing. */
export const KRISTAL_RENDERER: ThemeRenderer = {
	id: "kristal",
	Page: KristalPage,
	css: KRISTAL_CSS,
	palette: KRISTAL_PALETTE,
	headingWeights: ["400", "500"],
	nameWeight: "500",
	scene: KRISTAL_SCENE,
};
