import type { ThemeRenderer } from "..";
import { SEMILIR_CSS } from "./css";
import { SEMILIR_PALETTE } from "./palette";
import { SemilirPage } from "./theme";

export const SEMILIR_RENDERER: ThemeRenderer = {
	id: "semilir",
	Page: SemilirPage,
	css: SEMILIR_CSS,
	palette: SEMILIR_PALETTE,
	headingWeights: ["400", "700"],
	nameWeight: "700",
};
