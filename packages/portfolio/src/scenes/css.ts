/**
 * The scene's box in a theme's rules (`shared/scene.tsx`): it covers the intro, lets every click through, and fades
 * its canvas in where the theme has a drawing of its own (`mark`). The drawing waits a moment, so it doesn't flash by
 * before a scene that is about to paint, and goes for good once the scene has. Print and a page without the scene keep
 * it. A theme puts these rules before its own, which may move the box.
 */
export const sceneCss = (scope: string, mark: string) =>
	[
		`${scope} .pf-scene{position:absolute;inset:0;pointer-events:none}`,
		`${scope} .pf-scene>:is(canvas,img){position:absolute;inset:0;width:100%;height:100%}`,
		`${scope} ${mark}{animation:pf-scene .3s 1.4s both}`,
		`@media screen{${scope}:has(.pf-scene[data-on]) ${mark}{visibility:hidden}}`,
		`@media (prefers-reduced-motion:no-preference){${scope} .pf-scene>canvas{animation:pf-scene .5s ease-out both}}`,
		"@keyframes pf-scene{from{opacity:0}}",
		`@media print{${scope} .pf-scene{display:none}}`,
	].join("\n");
