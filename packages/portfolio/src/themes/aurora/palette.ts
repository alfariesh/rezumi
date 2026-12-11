import type { ThemePalette } from "../../design";

/**
 * Aurora's neutrals per mode: a deep ink field with a lifted glass surface in dark, and a pale lilac-grey field under
 * white glass in light. The blooms are drawn from the accent over these (`css.ts`).
 */
export const AURORA_PALETTE: ThemePalette = {
	light: { bg: "#F1F0F7", surface: "#FFFFFF", text: "#12111C", muted: "#55536A", border: "#DAD8E6" },
	dark: { bg: "#07070D", surface: "#16151F", text: "#F2F1F8", muted: "#A9A7BD", border: "#272635" },
};
