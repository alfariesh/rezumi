import type { ThemeRenderer } from "..";
import { SABLON_SCENE } from "../../scenes/sablon";
import { SABLON_CSS } from "./css";
import { SABLON_PALETTE } from "./palette";
import { SablonPage } from "./theme";

/** Sablon as the renderer uses it. Titles in 800, the name in 900. */
export const SABLON_RENDERER: ThemeRenderer = {
	id: "sablon",
	Page: SablonPage,
	css: SABLON_CSS,
	palette: SABLON_PALETTE,
	headingWeights: ["800", "900"],
	nameWeight: "900",
	scene: SABLON_SCENE,
};
