import type { ThemePalette } from "../../design";

/**
 * Rancang: dark is the blueprint (a deep Prussian blue ground, pale cyan-white lines), light is ink on cool drafting
 * paper. The grid, frames and hatching are all mixed from these in the theme's rules, so a tone shifts them together.
 */
export const RANCANG_PALETTE: ThemePalette = {
	light: { bg: "#F1F4F7", surface: "#FAFBFC", text: "#0F2442", muted: "#4B5D77", border: "#C6D2E0" },
	dark: { bg: "#0D2B52", surface: "#12345F", text: "#E7F0FC", muted: "#A4BAD9", border: "#30558A" },
};
