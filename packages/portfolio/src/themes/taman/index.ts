import type { ThemeRenderer } from "..";
import { TAMAN_CSS } from "./css";
import { TAMAN_PALETTE } from "./palette";
import { TamanPage } from "./theme";
export const TAMAN_RENDERER: ThemeRenderer = {
	id: "taman",
	Page: TamanPage,
	css: TAMAN_CSS,
	palette: TAMAN_PALETTE,
	headingWeights: ["400", "600", "700", "800"],
	nameWeight: "400",
};
