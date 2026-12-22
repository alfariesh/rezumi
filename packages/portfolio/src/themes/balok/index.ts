import type { ThemeRenderer } from "..";
import { BALOK_SCENE } from "../../scenes/balok";
import { BALOK_CSS } from "./css";
import { BALOK_PALETTE } from "./palette";
import { BalokPage } from "./theme";

/** Balok as the renderer uses it. Titles in 600 and 700, the name in 800, the weight the cubes are cut from too. */
export const BALOK_RENDERER: ThemeRenderer = {
	id: "balok",
	Page: BalokPage,
	css: BALOK_CSS,
	palette: BALOK_PALETTE,
	headingWeights: ["600", "700", "800"],
	nameWeight: "800",
	scene: BALOK_SCENE,
};
