import type { ThemeRenderer } from "..";
import { KONTUR_SCENE } from "../../scenes/kontur";
import { KONTUR_CSS } from "./css";
import { KONTUR_PALETTE } from "./palette";
import { KonturPage } from "./theme";

/** Kontur as the renderer uses it. Titles in 500 and 700, the name in 700. */
export const KONTUR_RENDERER: ThemeRenderer = {
	id: "kontur",
	Page: KonturPage,
	css: KONTUR_CSS,
	palette: KONTUR_PALETTE,
	headingWeights: ["500", "700"],
	nameWeight: "700",
	scene: KONTUR_SCENE,
};
