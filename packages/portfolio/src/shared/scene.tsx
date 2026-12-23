type SceneProps = {
	/** The theme's class for the box, which must be positioned and have a size. */
	className: string;
	/** What the scene is made from: the person's initials or name. The same text always gives the same scene. */
	from: string;
};

/**
 * The box a theme's 3D scene draws in (`scenes/`), over the whole intro. It is decoration: hidden from screen
 * readers, empty in the HTML, and never in the way of a click. The scene sets `data-on` on it once it has painted;
 * until then, without WebGL and in print, the page shows the theme's CSS drawing in the scene's place
 * (`[data-pf-scene-slot]`).
 */
export function Scene({ className, from }: SceneProps) {
	return <div className={`pf-scene ${className}`} data-pf-scene={from} aria-hidden="true" />;
}
