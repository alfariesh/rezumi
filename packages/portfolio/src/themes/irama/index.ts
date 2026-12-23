import type { ThemeRenderer } from "..";
import { IRAMA_CSS } from "./css";
import { IRAMA_PALETTE } from "./palette";
import { IramaPage } from "./theme";
export const IRAMA_RENDERER: ThemeRenderer = {
	id: "irama",
	Page: IramaPage,
	css: IRAMA_CSS,
	palette: IRAMA_PALETTE,
	headingWeights: ["400", "600", "700", "800"],
	nameWeight: "800",
};
