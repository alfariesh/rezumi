import type { SceneRunner } from "./stage";
import { inlineSource } from "../inline";
import { stage } from "./stage";

/** A theme's 3D scene: the function that draws it and its shaders (`stage.ts` has the rules it keeps). */
export type ThemeScene = { run: SceneRunner; shaders: Readonly<Record<string, string>> };

/**
 * The inline script of a theme's scene. A scene that fails leaves the drawing the theme has without it; it must not
 * stop the script that follows (click counts and the contact form, `PORTFOLIO_LIVE_SCRIPT`).
 */
export function sceneScript({ run, shaders }: ThemeScene): string {
	// The shaders sit in the page's `<script>`: a `<` can't open or close a tag there.
	const sources = JSON.stringify(shaders).replaceAll("<", "\\u003c");
	return `try{${inlineSource(run)}(document,${inlineSource(stage)},${sources},false)}catch{}`;
}
