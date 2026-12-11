import type { ThemePalette } from "../../design";

/**
 * Galeri: an ivory wall with warm ink by day, and a dim gallery at night (charcoal walls, warm white type). `surface`
 * is the passe-partout mat around the portrait and the ground of a plate without a picture, a shade lighter than the
 * wall in both modes.
 */
export const GALERI_PALETTE: ThemePalette = {
	light: { bg: "#F5F1EA", surface: "#FCFAF6", text: "#1C1A17", muted: "#655E54", border: "#DDD5C8" },
	dark: { bg: "#151412", surface: "#1F1D1A", text: "#EEE8DE", muted: "#A69E91", border: "#35322D" },
};
