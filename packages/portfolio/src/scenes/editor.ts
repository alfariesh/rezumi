import type { ThemeScene } from ".";
import type { PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import { BALOK_SCENE } from "./balok";
import { KONTUR_SCENE } from "./kontur";
import { KRISTAL_SCENE } from "./kristal";
import { SABLON_SCENE } from "./sablon";
import { stage } from "./stage";
import { TENUN_SCENE } from "./tenun";

/** The themes with a 3D scene. A page of any other theme carries none of this. */
export const THEME_SCENES: Partial<Record<PortfolioTheme, ThemeScene>> = {
	balok: BALOK_SCENE,
	kristal: KRISTAL_SCENE,
	kontur: KONTUR_SCENE,
	tenun: TENUN_SCENE,
	sablon: SABLON_SCENE,
};

/** The scene of the theme a document's page is drawn in, when the page has a box for it (a work's own page has none). */
function sceneOf(d: Document) {
	const theme = d.querySelector<HTMLElement>(".pf[data-theme]:has([data-pf-scene])")?.dataset.theme;
	const scene = theme && Object.hasOwn(THEME_SCENES, theme) ? THEME_SCENES[theme as PortfolioTheme] : undefined;
	return theme && scene ? { theme, ...scene } : undefined;
}

/**
 * Plays a page's 3D scene in a document the app holds (a theme's sample), from the app's own script. Returns what stops
 * it; a document without a scene is left alone. The frame's sandbox must allow scripts, or a browser shows no canvas
 * in it (HTML: a canvas stands for its fallback content where scripting is off); `scenePictures` is for the others.
 */
export function playThemeScene(d: Document): () => void {
	const scene = sceneOf(d);
	return scene ? scene.run(d, stage, scene.shaders, false) : () => {};
}

/**
 * Shows the finished scene as a picture in documents that run no scripts, one after another (the editor's preview,
 * redrawn on every edit): the canvas is drawn there unseen and copied into an image. The last picture stands in while
 * the next is drawn, so the scene doesn't blink on every edit.
 */
export function scenePictures() {
	let last: { theme: string; url: string } | undefined;
	return {
		/** Draws the picture in a page's document, again whenever its size changes. Returns what stops that. */
		draw(d: Document): () => void {
			const scene = sceneOf(d);
			const host = d.querySelector<HTMLElement>("[data-pf-scene]");
			if (!scene || !host) return () => {};
			const image = d.createElement("img");
			image.alt = "";
			if (last?.theme === scene.theme) {
				image.src = last.url;
				host.append(image);
				host.dataset.on = "";
			}
			let copies = 0;
			// The stage sets `data-on` with every still frame, and the canvas keeps that frame until this has run.
			const painted = new MutationObserver(() => {
				const copy = ++copies;
				if (!("on" in host.dataset)) return image.remove();
				host.querySelector("canvas")?.toBlob(
					(blob) => {
						if (!blob || copy !== copies) return;
						const before = last?.url;
						last = { theme: scene.theme, url: URL.createObjectURL(blob) };
						image.src = last.url;
						host.append(image);
						if (before) URL.revokeObjectURL(before);
					},
					"image/webp",
					0.92,
				);
			});
			painted.observe(host, { attributes: true, attributeFilter: ["data-on"] });
			const stop = scene.run(d, stage, scene.shaders, true);
			return () => {
				copies = -1;
				painted.disconnect();
				stop();
			};
		},
		/** Lets the last picture go. */
		clear() {
			if (last) URL.revokeObjectURL(last.url);
			last = undefined;
		},
	};
}
