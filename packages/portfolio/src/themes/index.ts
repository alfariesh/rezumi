import type { ThemePalette } from "../design";
import type { ThemeScene } from "../scenes";
import type { FontWeight } from "@rezumi/fonts";
import type { PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import type { ComponentType } from "react";
import { AURORA_RENDERER } from "./aurora";
import { BALOK_RENDERER } from "./balok";
import { BRUTAL_CSS } from "./brutal/css";
import { BrutalPage } from "./brutal/theme";
import { GALERI_RENDERER } from "./galeri";
import { IRAMA_RENDERER } from "./irama";
import { KANVAS_CSS } from "./kanvas/css";
import { KanvasPage } from "./kanvas/theme";
import { KILAT_RENDERER } from "./kilat";
import { KONTUR_RENDERER } from "./kontur";
import { KRISTAL_RENDERER } from "./kristal";
import { LUGAS_CSS } from "./lugas/css";
import { LugasPage } from "./lugas/theme";
import { MOZAIK_CSS } from "./mozaik/css";
import { MozaikPage } from "./mozaik/theme";
import {
	BRUTAL_PALETTE,
	KANVAS_PALETTE,
	LUGAS_PALETTE,
	MOZAIK_PALETTE,
	PAPER_PALETTE,
	PRIMA_PALETTE,
} from "./palettes";
import { PAPER_CSS } from "./paper/css";
import { PaperPage } from "./paper/theme";
import { PRIMA_CSS } from "./prima/css";
import { PrimaPage } from "./prima/theme";
import { RANCANG_RENDERER } from "./rancang";
import { SABLON_RENDERER } from "./sablon";
import { SEMILIR_RENDERER } from "./semilir";
import { SINTAKS_RENDERER } from "./sintaks";
import { SISI_RENDERER } from "./sisi";
import { TAMAN_RENDERER } from "./taman";
import { TENUN_RENDERER } from "./tenun";
import { WARTA_RENDERER } from "./warta";

/** A theme as the renderer uses it: its page component, its rules, and its neutral colours per mode. */
export type ThemeRenderer = {
	id: PortfolioTheme;
	Page: ComponentType<{ year: number; creditUrl: string }>;
	css: string;
	palette: ThemePalette;
	/** Heading weights the page loads (default 700 and 800). */
	headingWeights?: readonly FontWeight[];
	/** Heading weights also loaded in italics, for a theme that sets titles in italics (default none). */
	headingItalics?: readonly FontWeight[];
	/** The name's weight, whose file is preloaded (default: the heaviest heading weight). */
	nameWeight?: FontWeight;
	/** `optional` keeps a very large name from reflowing the first screen when its font arrives late (default swap). */
	headingDisplay?: "swap" | "optional";
	/** The 3D scene of the intro, drawn by a script only this theme's home page carries (`scenes/`). */
	scene?: ThemeScene;
};

/** Every theme's renderer: the record is complete, so a new theme doesn't build without one. */
const RENDERERS: Record<PortfolioTheme, ThemeRenderer> = {
	lugas: { id: "lugas", Page: LugasPage, css: LUGAS_CSS, palette: LUGAS_PALETTE },
	prima: {
		id: "prima",
		Page: PrimaPage,
		css: PRIMA_CSS,
		palette: PRIMA_PALETTE,
		// Name and titles in 600, metric values in 700, testimonial quotes in 400 (the browser loads it only when used).
		headingWeights: ["400", "600", "700"],
		nameWeight: "600",
	},
	kanvas: {
		id: "kanvas",
		Page: KanvasPage,
		css: KANVAS_CSS,
		headingDisplay: "optional",
		palette: KANVAS_PALETTE,
		// The Bodoni pair's display text is 600; Archivo shares the file with body text, so it adds no download.
		headingWeights: ["600", "700", "800"],
		nameWeight: "800",
	},
	mozaik: { id: "mozaik", Page: MozaikPage, css: MOZAIK_CSS, palette: MOZAIK_PALETTE },
	paper: {
		id: "paper",
		Page: PaperPage,
		css: PAPER_CSS,
		palette: PAPER_PALETTE,
		headingWeights: ["500", "700"],
		nameWeight: "700",
	},
	brutal: { id: "brutal", Page: BrutalPage, css: BRUTAL_CSS, palette: BRUTAL_PALETTE, headingWeights: ["700", "800"] },
	// Each new theme's options live in its own folder (`themes/<id>/index.ts`), so this record needn't change again.
	sintaks: SINTAKS_RENDERER,
	warta: WARTA_RENDERER,
	sisi: SISI_RENDERER,
	aurora: AURORA_RENDERER,
	rancang: RANCANG_RENDERER,
	irama: IRAMA_RENDERER,
	taman: TAMAN_RENDERER,
	semilir: SEMILIR_RENDERER,
	kilat: KILAT_RENDERER,
	galeri: GALERI_RENDERER,
	balok: BALOK_RENDERER,
	kristal: KRISTAL_RENDERER,
	kontur: KONTUR_RENDERER,
	tenun: TENUN_RENDERER,
	sablon: SABLON_RENDERER,
};

/** The themes with a renderer, all of them; `@rezumi/portfolio/editor` lists the same ones without loading them. */
export const RENDERED_THEMES = Object.keys(RENDERERS) as PortfolioTheme[];

export function themeRenderer(theme: PortfolioTheme): ThemeRenderer {
	return RENDERERS[theme];
}
