import type { ThemeRenderer } from "..";
import { TENUN_SCENE } from "../../scenes/tenun";
import { TENUN_CSS } from "./css";
import { TENUN_PALETTE } from "./palette";
import { TenunPage } from "./theme";

/** Tenun as the renderer uses it. Titles and the name in 600. */
export const TENUN_RENDERER: ThemeRenderer = {
	id: "tenun",
	Page: TenunPage,
	css: TENUN_CSS,
	palette: TENUN_PALETTE,
	headingWeights: ["600"],
	nameWeight: "600",
	scene: TENUN_SCENE,
};
