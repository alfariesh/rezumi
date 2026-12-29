import type { ThemeRenderer } from "..";
import { KILAT_CSS } from "./css";
import { KILAT_PALETTE } from "./palette";
import { KilatPage } from "./theme";

export const KILAT_RENDERER: ThemeRenderer = {
	id: "kilat",
	Page: KilatPage,
	css: KILAT_CSS,
	palette: KILAT_PALETTE,
	headingWeights: ["700", "800"],
	headingItalics: ["800"],
	nameWeight: "800",
};
