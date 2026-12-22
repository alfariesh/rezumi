import { sceneCss } from "../../scenes/css";

/** Every Kontur rule is scoped under the theme's root. */
const A = '.pf[data-theme="kontur"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="kontur"]:not([data-nav])';

/** One turn of a sheet's cut edge: sixty units high, and it meets itself after 1,440, so it can repeat. */
const CUT = Array.from({ length: 73 }, (_, step) => {
	const turn = (step / 72) * Math.PI * 2;
	const height = 32 + 13 * Math.sin(turn + 0.6) + 9 * Math.sin(turn * 3 + 2.1) + 5 * Math.sin(turn * 5 + 4);
	return [step * 20, Math.round(height * 10) / 10] as const;
});
const edge = (shift: number) => CUT.map(([x, y]) => `L${x + shift} ${y}`).join("");
const picture = (height: number, body: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="${height}" viewBox="0 0 1440 ${height}" preserveAspectRatio="none">${body}</svg>`)}")`;
/** The paper above the edge, as a mask. */
const EDGE = picture(60, `<path d="M0 0${edge(0)}L1440 0Z"/>`);
/** What shows of the edge from above: the lit rim of its cut, and its soft shadow on the sheet below. The path runs on past both ends, so the blur has no seam. */
const SHADOW = picture(
	110,
	`<filter id="b" x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation="9"/></filter><path filter="url(#b)" fill-opacity=".3" transform="translate(0 6)" d="M-1440 0${edge(-1440)}${edge(0)}${edge(1440)}L2880 0Z"/><path fill="none" stroke="white" stroke-opacity=".2" stroke-width="4" d="M-20 0${edge(0)}"/>`,
);
/** A sheet as wide as the window that ends in the cut edge, 60px below its section. */
const SHEET = `inset-block:0 -60px;inset-inline:calc((100% - 100vw) / 2);-webkit-mask:linear-gradient(rgb(0 0 0) 0 0) 0 0/100% calc(100% - 59px) no-repeat,var(--kt-edge) var(--kt-shift) 100%/1440px 60px repeat-x;mask:linear-gradient(rgb(0 0 0) 0 0) 0 0/100% calc(100% - 59px) no-repeat,var(--kt-edge) var(--kt-shift) 100%/1440px 60px repeat-x`;
const SPRING = "cubic-bezier(.3,1.5,.5,1)";

/** As many sheets as a page with every kind of section and a dozen of its own has. */
const SHEETS = 36;
/** The sheets of a section or an intro, from the top of the pile down: each lies over the next one. */
const PILE = Array.from(
	{ length: SHEETS },
	(_, index) =>
		`${A} .kt-main>:nth-child(${index + 1}){--kt-d:${Math.min(index, 7)};--kt-shift:${(index * 517) % 1440}px;z-index:${SHEETS - index}}`,
).join("\n");

/**
 * Kontur: a landscape cut from paper. The page is a pile of sheets seen from above: every section is one, ends in a cut
 * edge that shades the next, and is a step deeper in colour (`--kt-d`), down to the sea bed (`--kt-deep`) of the
 * contact section and the footer. The relief's colours (`--kt-low` to `--kt-core`) come from the accent; the scene
 * (`scenes/kontur.ts`) reads them, and the CSS island, the photo's paper-cut box and the piles of cards share them.
 */
export const KONTUR_CSS = `
${A}{--pf-max-width:1200px;--pf-radius:14px;--pf-radius-xs:4px;--pf-radius-sm:8px;--pf-radius-lg:20px;--pf-radius-ctl:999px;--kt-k:.62;--kt-low:color-mix(in oklab,var(--pf-accent) 42%,oklch(.27 .1 275));--kt-mid:var(--pf-accent);--kt-high:color-mix(in oklab,var(--pf-accent) 16%,oklch(.95 .045 85));--kt-core:rgb(255 255 255);--kt-deep:color-mix(in oklab,var(--pf-accent) 24%,oklch(.23 .07 270));--kt-shade:rgb(16 32 58/.2);--kt-lift:0 1px 2px var(--kt-shade),0 6px 12px -4px var(--kt-shade),0 18px 30px -12px var(--kt-shade);--kt-steep:2.1%;--kt-edge:${EDGE};--kt-cast:${SHADOW};--kt-hair:color-mix(in oklab,var(--pf-text) 14%,transparent);--kt-link:color-mix(in oklab,var(--pf-accent-text) 80%,var(--pf-text));--kt-quiet:color-mix(in oklab,var(--pf-muted) 80%,var(--pf-text));overflow-x:clip;font-synthesis-weight:none}
@supports (color:light-dark(white,black)){${A}{--kt-low:light-dark(color-mix(in oklab,var(--pf-accent) 42%,oklch(.27 .1 275)),color-mix(in oklab,var(--pf-accent) 34%,oklch(.17 .07 275)));--kt-mid:light-dark(var(--pf-accent),color-mix(in oklab,var(--pf-accent) 78%,oklch(.17 .07 275)));--kt-high:light-dark(color-mix(in oklab,var(--pf-accent) 16%,oklch(.95 .045 85)),color-mix(in oklab,var(--pf-accent) 34%,oklch(.86 .08 85)));--kt-shade:light-dark(rgb(16 32 58/.2),rgb(0 0 0/.5))}}
${A}[data-font-pair="playfair"]{--kt-k:.58}
${A}[data-font-pair="unbounded-albert"]{--kt-k:.9}
${A} ::selection{background:color-mix(in oklab,var(--pf-accent) 34%,transparent)}
${sceneCss(A, ".kt-island")}
${A} .kt-main{position:relative;z-index:1;padding-block:0}
${A} .kt-main>*{min-width:0}
${PILE}
${A} .pf-section{scroll-margin-top:64px}
${A} :is(.kt-hero,.kt-layer,.pf-workpage){--kt-paper:color-mix(in oklab,var(--pf-bg),var(--pf-accent) calc(var(--kt-d,0) * var(--kt-steep)));position:relative}
${A} :is(.kt-hero,.kt-layer,.pf-workpage)::before{content:"";position:absolute;z-index:-2;${SHEET};background:var(--kt-paper)}
${A} :is(.kt-hero,.kt-layer,.pf-workpage)::after{content:"";position:absolute;z-index:-3;inset-block-end:-110px;height:110px;inset-inline:calc((100% - 100vw) / 2);background:var(--kt-cast) var(--kt-shift) 0/1440px 110px repeat-x;pointer-events:none}
${A} .kt-layer{--pf-accent-text:var(--kt-link);--pf-muted:var(--kt-quiet);padding-block:clamp(150px,14vw,210px) clamp(72px,8vw,120px)}
${A} .kt-lines{position:absolute;width:0;height:0;overflow:hidden}
${A} .kt-layer__lines{position:absolute;z-index:-1;${SHEET};overflow:hidden;pointer-events:none}
${A} .kt-layer__lines svg{position:absolute;inset-block-start:-60px;inset-inline-end:-8vw;width:clamp(380px,52vw,800px);aspect-ratio:1;fill:none;stroke:color-mix(in oklab,var(--pf-accent-text) 26%,transparent);stroke-width:1.25}
${A} .kt-main>:nth-child(3n) .kt-layer__lines svg{inset-inline:-14vw auto;rotate:140deg}
${A} .kt-main>:nth-child(3n + 1) .kt-layer__lines svg{inset-inline-end:14vw;rotate:-70deg;width:clamp(320px,38vw,600px)}

${A} .kt-mark{position:relative;display:block;flex:none;width:26px;height:26px;border-radius:50%;background:var(--kt-low)}
${A} .kt-mark::before,${A} .kt-mark::after,${A} .kt-mark>i{content:"";position:absolute;border-radius:50%;box-shadow:0 1px 2px var(--kt-shade)}
${A} .kt-mark::before{inset:3px 4px 5px 3px;background:var(--kt-mid)}
${A} .kt-mark::after{inset:6px 10px 11px 6px;background:var(--kt-core)}
${A} .kt-mark>i{z-index:1;inset:5px 8px 9px 5px;background:var(--kt-high)}
${A} .kt-mark::after{z-index:2}
${A} .kt-brand{gap:11px;font:700 var(--pf-text-md)/1.2 var(--pf-font-heading);letter-spacing:-.02em}
${N} .kt-top{position:sticky;top:0;z-index:40}
${N} .kt-top::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:calc((100% - 100vw) / 2);background:var(--pf-bg);box-shadow:0 1px 0 var(--kt-hair)}
${N} .kt-top .pf-nav{min-height:68px}
${A} .pf-nav__links{gap:4px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 13px;border-radius:var(--pf-radius-ctl);font-weight:500;transition:background-color .2s,color .2s}
${A} .pf-nav__links a:not(.pf-btn):hover{background:var(--kt-hair)}
${A} .pf-nav__links a[aria-current]:not(.pf-btn){background:var(--pf-accent-soft);color:var(--pf-accent-text-soft)}
${A} .pf-head .pf-nav__links li:has(+.kt-navcta){display:none}
${A} .kt-navcta{margin-inline-start:8px}
${A} .kt-navcta .pf-btn{min-height:42px;padding:0 1.2em;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border:0;background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A}:not([data-menu]) .pf-menu__list{border:0;background:var(--pf-surface);box-shadow:var(--kt-lift)}

${A} .pf-btn{min-height:50px;padding:0 1.5em;border:0;font-weight:700;letter-spacing:-.01em;box-shadow:3px 4px 0 var(--kt-under),4px 9px 16px -4px var(--kt-shade);transition:translate .28s ${SPRING},box-shadow .28s ${SPRING}}
${A} .pf-btn--primary,${A} .pf-btn--primary:hover{--kt-under:var(--kt-low);background:var(--pf-accent)}
${A} .pf-btn--secondary,${A} .pf-btn--secondary:hover{--kt-under:color-mix(in oklab,var(--pf-accent) 34%,var(--pf-surface));background:var(--pf-surface);color:var(--pf-text)}
${A} .pf-btn:is(:hover,:focus-visible){translate:-2px -3px;box-shadow:6px 8px 0 var(--kt-under),8px 16px 22px -4px var(--kt-shade)}
${A} .pf-btn:active{translate:2px 3px;box-shadow:1px 1px 0 var(--kt-under),1px 2px 4px var(--kt-shade)}
${A} .pf-btns{gap:14px}
${A} .pf-chip{padding:.42em .9em;box-shadow:0 1px 2px var(--kt-shade),0 4px 8px -4px var(--kt-shade);font-weight:600}
${A} .pf-tags li{padding:5px 12px;border:0;background:color-mix(in oklab,var(--pf-accent) 13%,var(--pf-surface));color:var(--pf-text);font-weight:500}

${A} .kt-hero{isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(24px,3vw,40px);padding-block:clamp(20px,3vw,44px) clamp(56px,6vw,88px)}
${A} .kt-hero>*{min-width:0}
${A} .kt-hero[data-bg]:not([data-bg="plain"])::before{background:var(--pf-hero-bg)}
${A} .kt-scene{z-index:-1;inset-block:-20px 0;inset-inline:calc((100% - 100vw) / 2)}
${A} .kt-hero__name{display:grid;gap:clamp(16px,2vw,26px);container-type:inline-size}
${A} .kt-name{padding-block:.03em .1em;font-size:max(2.6rem,min(var(--kt-name-max,6.5rem),calc(100cqi / (var(--name-word) * var(--kt-k)))));font-weight:700;line-height:.92;letter-spacing:-.055em}
${A}[data-font-pair="playfair"] .kt-name{letter-spacing:-.03em}
${A} .kt-hero__copy{display:grid;justify-items:start;align-content:start;gap:16px}
${A} .kt-hero__copy>*{max-width:100%}
${A} .kt-headline{font:700 clamp(1.25rem,1.05rem + .9vw,1.75rem)/1.2 var(--pf-font-heading);letter-spacing:-.025em}
${A} .kt-greeting{max-width:44ch;color:var(--pf-muted);font-size:clamp(1.05rem,1rem + .2vw,1.18rem);line-height:1.6}
${A} .kt-hero .pf-btns{margin-top:10px}
${A} .kt-stage{position:relative;display:grid;place-items:center;height:clamp(280px,82vw,440px);perspective:1100px}
${A} .kt-island{position:relative;display:block;height:118%;aspect-ratio:1;transform-style:preserve-3d;transform:rotateX(54deg) rotateZ(-24deg)}
${A} .kt-island svg{position:absolute;inset:0;overflow:visible;fill:var(--kt-tone,var(--kt-low));filter:drop-shadow(5px 9px 5px var(--kt-shade));transform:translateZ(calc(var(--kt-step,0) * 15px))}
${[
	["2", "color-mix(in oklab,var(--kt-low) 60%,var(--kt-mid))"],
	["3", "color-mix(in oklab,var(--kt-low) 22%,var(--kt-mid))"],
	["4", "var(--kt-mid)"],
	["5", "color-mix(in oklab,var(--kt-mid) 62%,var(--kt-high))"],
	["6", "color-mix(in oklab,var(--kt-mid) 30%,var(--kt-high))"],
	["7", "var(--kt-high)"],
	["8", "var(--kt-core)"],
]
	.map(([nth, tone]) => `${A} .kt-island svg:nth-child(${nth}){--kt-tone:${tone};--kt-step:${Number(nth) - 1}}`)
	.join("\n")}
${A} .kt-photo{width:min(100%,360px);perspective:1100px}
${A} .kt-photo__box{position:relative;border-radius:var(--pf-radius);background:var(--kt-low);transform-style:preserve-3d;transform:rotateY(-9deg) rotateX(5deg);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
[dir="rtl"] ${A} .kt-photo__box{transform:rotateY(9deg) rotateX(5deg)}
${A} .kt-photo__box img{width:100%;aspect-ratio:1;border-radius:var(--pf-radius);object-fit:cover}
${A} .kt-photo__box svg{position:absolute;inset:0;width:100%;height:100%;border-radius:var(--pf-radius);fill:var(--kt-low);filter:drop-shadow(0 5px 7px rgb(10 20 40/.42));transform:translateZ(8px)}
${A} .kt-photo__box svg:nth-of-type(2){fill:var(--kt-mid);transform:translateZ(18px)}
${A} .kt-photo__box svg:nth-of-type(3){fill:var(--kt-high);transform:translateZ(28px)}
${A} .kt-photo__box svg:nth-of-type(4){fill:var(--pf-surface);transform:translateZ(38px)}
${A} .kt-photo:hover .kt-photo__box{transform:rotateY(10deg) rotateX(-4deg)}
${A} .kt-stats.pf-metrics{--pf-metric-value:clamp(2rem,1.5rem + 1.6vw,3.1rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:clamp(16px,2vw,28px)}
${A} .kt-stats .pf-metric{gap:4px;padding-top:16px;border-top:3px solid var(--kt-low)}
${A} .kt-stats .pf-metric:nth-child(2){border-color:var(--kt-mid)}
${A} .kt-stats .pf-metric:nth-child(3){border-color:color-mix(in oklab,var(--kt-mid) 50%,var(--kt-high))}
${A} .kt-stats .pf-metric:nth-child(4){border-color:color-mix(in oklab,var(--kt-mid) 24%,var(--kt-high))}
${A} .kt-stats .pf-metric__value{color:var(--pf-text);font-weight:700;letter-spacing:-.05em}
${A} .kt-stats .pf-metric__label{color:var(--pf-muted);font-weight:500}
${A} .kt-hero[data-variant="big-name"]{--kt-name-max:min(13.5rem,16vw)}
${A} .kt-hero[data-variant="big-name"] .kt-name{line-height:.84;letter-spacing:-.065em}
${A} .kt-hero[data-variant="photo-top"]{justify-items:center;text-align:center}
${A} .kt-hero[data-variant="photo-top"] :is(.pf-chips,.pf-btns){justify-content:center}
${A} .kt-hero[data-variant="photo-top"] :is(.kt-hero__name,.kt-stage,.kt-stats){width:100%}
${A} .kt-hero[data-variant="photo-top"] .kt-stats{text-align:start}
${A} .kt-hero[data-variant="photo-top"] .kt-hero__copy{justify-items:center}
${A} .kt-hero[data-variant="photo-top"] .kt-photo{order:-1;width:clamp(190px,22vw,270px)}
${A} .kt-hero[data-variant="photo-top"] .kt-photo__box{transform:rotateX(12deg)}
${A} .kt-hero[data-variant="photo-top"] .kt-photo:hover .kt-photo__box{transform:rotateX(-6deg)}

${A} .kt-sec{display:grid;gap:clamp(30px,3.6vw,52px)}
${A} .kt-sec>*{min-width:0}
${A} .kt-title{font-size:clamp(2.3rem,1.5rem + 3.4vw,4.75rem);font-weight:700;line-height:.98;letter-spacing:-.055em}

${A} .kt-lead{max-width:none;font-size:clamp(1.1rem,1rem + .4vw,1.28rem);line-height:1.68}
${A} .kt-lead>*{max-width:60ch}
${A} .kt-lead>p:first-child:not(:only-child){max-width:26ch;font:700 clamp(1.6rem,1.15rem + 2vw,2.8rem)/1.12 var(--pf-font-heading);letter-spacing:-.04em}
${A} .kt-lead>p:first-child:not(:only-child) strong{font-weight:inherit}

${A} .kt-works{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:clamp(36px,4vw,56px) clamp(28px,3.4vw,48px);margin:0;padding:0;list-style:none}
${A} .kt-work{min-width:0;perspective:1400px}
${A} .kt-work__link{position:relative;display:grid;color:inherit;text-decoration:none;transform-style:preserve-3d}
${A} .kt-work__link::before,${A} .kt-work__link::after{content:"";position:absolute;inset:0;border-radius:var(--pf-radius-lg);background:color-mix(in oklab,var(--kt-mid) 46%,var(--pf-surface));box-shadow:var(--kt-lift);transform:translateZ(-2px) rotate(-1.5deg);transition:transform .55s ${SPRING}}
${A} .kt-work__link::after{background:color-mix(in oklab,var(--kt-high) 70%,var(--pf-surface));transform:translateZ(-1px) rotate(1.1deg)}
${A} .kt-work:nth-child(even) .kt-work__link::before{transform:translateZ(-2px) rotate(1.4deg)}
${A} .kt-work:nth-child(even) .kt-work__link::after{transform:translateZ(-1px) rotate(-1deg)}
${A} .kt-work__sheet{position:relative;display:grid;align-content:start;padding:12px;border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift);transition:transform .55s ${SPRING}}
${A} .kt-work__link:is(:hover,:focus-visible)>.kt-work__sheet{transform:translateZ(46px) rotateX(3deg) rotateY(-3deg)}
${A} .kt-work__link:is(:hover,:focus-visible)::before{transform:translate3d(-20px,12px,-34px) rotate(-5deg)}
${A} .kt-work__link:is(:hover,:focus-visible)::after{transform:translate3d(18px,8px,-6px) rotate(3.6deg)}
${A} .kt-work__cover{--pf-cover-ratio:16/10;border-radius:calc(var(--pf-radius-lg) * .6)}
${A} .kt-work__text{display:grid;align-content:start;gap:10px;min-width:0;padding:20px 12px 12px}
${A} .kt-work__row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
${A} .kt-work__title{font-size:clamp(1.3rem,1.1rem + .6vw,1.65rem);font-weight:700;line-height:1.12;letter-spacing:-.035em}
${A} .kt-go{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:var(--pf-accent-soft);color:var(--pf-accent-text-soft);transition:background-color .3s,color .3s,box-shadow .4s ${SPRING}}
${A} .kt-go svg{width:16px;height:16px}
${A} .kt-work__link:is(:hover,:focus-visible) .kt-go{background:var(--pf-accent);box-shadow:0 0 0 5px color-mix(in oklab,var(--pf-accent) 34%,var(--pf-surface)),0 0 0 10px color-mix(in oklab,var(--pf-accent) 16%,var(--pf-surface));color:var(--pf-on-accent)}
${A} .kt-work__summary{max-width:56ch;color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.58}
${A} .kt-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .kt-work--lead,${A} .kt-works[data-variant="featured-grid"]>.kt-work:last-child:nth-child(even),${A} .kt-works[data-variant="grid-2"]>.kt-work:only-child{grid-column:1/-1}
${A} .kt-work--lead .kt-work__title{font-size:clamp(1.8rem,1.2rem + 2vw,3rem);line-height:1;letter-spacing:-.05em}
${A} .kt-work--lead .kt-work__summary{font-size:var(--pf-text-md)}
${A} .kt-works[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:clamp(28px,3vw,40px)}
${A} .kt-works[data-variant="list"] .kt-work__sheet:has(>.kt-work__cover){grid-template-columns:clamp(150px,27vw,320px) minmax(0,1fr);align-items:center;gap:clamp(12px,2.4vw,36px)}
${A} .kt-works[data-variant="list"] .kt-work__text{padding:14px 20px 14px 12px}
${A} .kt-works[data-variant="list"] .kt-work__title{font-size:clamp(1.4rem,1.1rem + 1.2vw,2.1rem);letter-spacing:-.045em}
${A} .kt-works[data-variant="list"] .kt-work__link:not(:hover,:focus-visible)::before{transform:translateZ(-2px) rotate(-.9deg)}
${A} .kt-works[data-variant="list"] .kt-work__link:not(:hover,:focus-visible)::after{transform:translateZ(-1px) rotate(.6deg)}

${A} .kt-services{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:22px;margin:0;padding:0;list-style:none}
${A} .kt-services:not([data-variant="list"]):is(:has(>:nth-child(2):last-child),:has(>:nth-child(4):last-child)){grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
${A} .kt-services:not([data-variant="list"]) .pf-service{display:grid;align-content:start;gap:14px;padding:clamp(24px,2.6vw,34px);border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A} .pf-service__head{display:grid;justify-items:start;gap:12px}
${A} .pf-service h3{display:grid;justify-items:start;gap:30px;font-size:clamp(1.25rem,1.1rem + .5vw,1.55rem);font-weight:700;line-height:1.14;letter-spacing:-.035em}
${A} .pf-service h3 svg{width:42px;height:42px;margin:14px 0 0 14px;padding:10px;border-radius:50%;background:var(--pf-accent);box-shadow:0 0 0 7px color-mix(in oklab,var(--pf-accent) 46%,var(--pf-surface)),0 0 0 14px color-mix(in oklab,var(--pf-accent) 20%,var(--pf-surface));color:var(--pf-on-accent)}
${A} .pf-service__price{padding:4px 12px;border-radius:var(--pf-radius-ctl);background:var(--pf-accent-soft);color:var(--pf-accent-text-soft);font-size:var(--pf-text-xs);font-weight:700}
${A} .pf-service__desc{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.62}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:36px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:700;text-decoration:none}
${A} .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
${A} .kt-services[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;border-bottom:2px dashed var(--kt-hair)}
${A} .kt-services[data-variant="list"] .pf-service{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 40px;padding-block:26px;border-top:2px dashed var(--kt-hair)}
${A} .kt-services[data-variant="list"] .pf-service>*{grid-column:1}
${A} .kt-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:1/span 2}
${A} .kt-services[data-variant="list"] .pf-service__head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
${A} .kt-services[data-variant="list"] .pf-service h3{display:flex;align-items:center;gap:26px}
${A} .kt-services[data-variant="list"] .pf-service h3 svg{margin-block:0}
${A} .kt-services[data-variant="list"] .pf-service__desc{max-width:62ch}
${A} .kt-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:82px}

${A} .kt-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:26px;margin:0;padding:0;list-style:none}
${A} .kt-quotes .pf-quote{display:grid;align-content:space-between;gap:30px;min-width:0;padding:clamp(26px,2.8vw,38px);border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift);rotate:-1deg;transition:rotate .5s ${SPRING},translate .5s ${SPRING}}
${A} .kt-quotes .pf-quote:nth-child(3n + 2){rotate:.9deg;translate:0 14px}
${A} .kt-quotes .pf-quote:nth-child(3n){rotate:-.5deg;translate:0 4px}
${A} .kt-quotes .pf-quote:hover{rotate:0deg;translate:0 -4px}
${A} .kt-quotes blockquote{font:600 clamp(1.12rem,1rem + .45vw,1.35rem)/1.42 var(--pf-font-heading);letter-spacing:-.02em}
${A} .kt-quotes>.pf-quote:only-child{padding:clamp(30px,5vw,72px);rotate:0deg}
${A} .kt-quotes>.pf-quote:only-child blockquote{max-width:30ch;font-size:clamp(1.5rem,1.1rem + 1.6vw,2.4rem);line-height:1.2;letter-spacing:-.04em}
${A} .kt-quotes[data-variant="carousel"]{display:flex;gap:24px;margin-inline:-12px calc((100% - 100vw) / 2);padding:20px 12px 36px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:12px;scrollbar-width:thin;scrollbar-color:var(--pf-border) transparent}
${A} .kt-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,600px);translate:0 0;scroll-snap-align:start}
${A} .kt-quotes[data-variant="carousel"] blockquote{font-size:clamp(1.25rem,1.05rem + .85vw,1.65rem);line-height:1.3;letter-spacing:-.03em}
${A} .pf-avatar{box-shadow:0 0 0 4px color-mix(in oklab,var(--pf-accent) 24%,var(--pf-surface)),0 0 0 8px color-mix(in oklab,var(--pf-accent) 9%,var(--pf-surface))}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
${A} .pf-logos{gap:26px clamp(32px,5vw,72px)}
${A} .pf-cvlist{gap:0}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:26px;border-top:2px dashed var(--kt-hair)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem:last-child{border-bottom:2px dashed var(--kt-hair)}
${A} .pf-cvitem__role{font:700 clamp(1.15rem,1.05rem + .4vw,1.4rem)/1.2 var(--pf-font-heading);letter-spacing:-.03em}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md)}
${A} .pf-cvitem__when{font-size:var(--pf-text-xs);font-variant-numeric:normal;font-weight:500}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{margin-inline-start:18px;padding-bottom:44px;padding-inline-start:clamp(36px,4vw,56px);border-inline-start:2px dashed color-mix(in oklab,var(--pf-accent-text) 46%,transparent)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0;border-inline-start-color:transparent}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:-7px;top:7px;width:12px;height:12px;border:0;background:var(--kt-mid);box-shadow:0 0 0 5px color-mix(in oklab,var(--kt-mid) 44%,var(--kt-paper)),0 0 0 10px color-mix(in oklab,var(--kt-mid) 20%,var(--kt-paper))}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{background:var(--kt-core);box-shadow:0 0 0 5px var(--kt-mid),0 0 0 11px var(--kt-low)}
${A} .kt-sec--skills .pf-tags[data-variant="chips"]{gap:12px}
${A} .kt-sec--skills .pf-tags[data-variant="chips"] li{padding:12px 20px;background:var(--pf-surface);box-shadow:var(--kt-lift);font-size:var(--pf-text-md);font-weight:600}
${A} .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}
${A} .pf-skillgroup{align-content:start;gap:18px;padding:clamp(22px,2.6vw,32px);border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A} .pf-skillgroup b{font:700 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.03em}

${A} .kt-sec--profiles .pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px}
${A} .kt-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:44px 48px}
${A} .kt-extras .pf-extra__title{margin-bottom:20px;font:700 clamp(1.4rem,1.2rem + .7vw,1.9rem)/1.1 var(--pf-font-heading);letter-spacing:-.04em}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:600}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.kt-name,.kt-headline,.pf-section__title,h3){letter-spacing:0}
${A} .kt-custom{display:grid;justify-items:start;gap:26px}
${A} .kt-custom>*{max-width:100%}
${A} .kt-custom .pf-prose{font-size:clamp(1.15rem,1rem + .6vw,1.4rem);line-height:1.58}
${A} .kt-custom__image{width:100%;border-radius:var(--pf-radius-lg);box-shadow:var(--kt-lift)}

${A} :is(.kt-sec--contact,.pf-foot){--kt-paper:var(--kt-deep);--pf-bg:var(--kt-deep);--pf-surface:color-mix(in oklab,var(--kt-deep) 86%,rgb(255 255 255));--pf-text:oklch(.97 .008 220);--pf-muted:oklch(.86 .02 220);--pf-border:rgb(255 255 255/.2);--pf-accent-text:color-mix(in oklab,var(--pf-accent) 26%,rgb(255 255 255));--kt-hair:rgb(255 255 255/.2);--kt-shade:rgb(0 0 0/.34);color:var(--pf-text)}
${A} .kt-sec--contact{padding-bottom:clamp(96px,10vw,150px)}
${A} .kt-sec--contact .kt-layer__lines svg{stroke:color-mix(in oklab,var(--pf-accent) 60%,rgb(255 255 255/.4));stroke-opacity:.5}
${A} .kt-contact{display:grid;justify-items:start;min-width:0}
${A} .kt-contact>*{max-width:100%;margin-bottom:30px}
${A} .kt-contact>:last-child{margin-bottom:0}
${A} .kt-cta{max-width:22ch;font:700 clamp(1.7rem,1.2rem + 2.1vw,3.1rem)/1.04 var(--pf-font-heading);letter-spacing:-.05em}
${A} .kt-sec--contact .pf-btn--secondary,${A} .kt-sec--contact .pf-btn--secondary:hover{--kt-under:color-mix(in oklab,var(--pf-accent) 60%,var(--kt-deep))}
${A} .kt-sec--contact .pf-btn--primary,${A} .kt-sec--contact .pf-btn--primary:hover{--kt-under:color-mix(in oklab,var(--pf-accent) 40%,rgb(255 255 255))}
${A} .pf-contact-links{gap:12px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-contact-links a{text-decoration-color:var(--kt-hair);text-underline-offset:4px}
${A} .pf-contact-links a:hover{text-decoration-color:currentColor}
${A} .pf-loc{width:min(100%,460px);padding:12px;border:0;border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A} .pf-loc__map{border-radius:calc(var(--pf-radius-lg) * .6)}
${A} .pf-loc__body{padding:4px 10px 10px}
${A} .pf-loc .pf-chip{background:color-mix(in oklab,var(--pf-text) 12%,transparent);box-shadow:none}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border-color:var(--pf-border);background:color-mix(in oklab,var(--pf-bg) 80%,rgb(0 0 0));color:var(--pf-text)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){border:0;background:var(--pf-surface);box-shadow:var(--kt-lift);transition:translate .28s ${SPRING}}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):is(:hover,:focus-visible){background:var(--pf-surface);translate:0 -3px}
${A} .pf-metric__value{font-variant-numeric:normal;font-weight:700;letter-spacing:-.05em}
${A} li::marker{font-variant-numeric:normal}
${A} .pf-workpage{isolation:isolate;max-width:1040px;gap:clamp(34px,4.4vw,60px);padding-block:clamp(16px,3vw,32px) clamp(64px,7vw,104px)}
${A} .pf-workpage__back{border:0;background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A} .pf-workpage__back:hover{background:var(--pf-surface)}
${A} .pf-detail__head{gap:18px}
${A} .pf-detail__title{font-size:clamp(2.6rem,1.4rem + 4.8vw,5.75rem);font-weight:700;line-height:.94;letter-spacing:-.06em}
${A} .pf-detail__hero{padding:12px;border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:var(--kt-lift)}
${A} .pf-detail__hero img{border-radius:calc(var(--pf-radius-lg) * .6)}
${A} .pf-workpage .pf-blocks>.pf-prose{font-size:var(--pf-text-lg);line-height:1.7}
${A} .pf-workpage__more{border-top:2px dashed var(--kt-hair)}
${A} .pf-workpage__step{padding:22px 24px}
${A} .pf-foot{--kt-paper:color-mix(in oklab,var(--kt-deep) 80%,rgb(0 0 0));position:relative;isolation:isolate;border:0;padding-block:calc(60px + var(--pf-space-6)) var(--pf-space-6)}
${A} .pf-foot::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:calc((100% - 100vw) / 2);background:var(--kt-paper)}
${A}[data-nav="dock"]{padding-bottom:0}
${A}[data-nav="dock"] .pf-foot{padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))}
${A} .pf-badge{border:0}

@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${A} .kt-layer__lines svg{animation:kt-drift linear both;animation-timeline:view()}${A} .kt-works .kt-work{animation:kt-land ease-out both;animation-timeline:view();animation-range:entry 0% entry 80%}}}
@keyframes kt-drift{from{translate:0 120px}to{translate:0 -120px}}
@keyframes kt-land{from{transform:perspective(1200px) translateY(70px) rotateX(22deg) rotateZ(-2deg)}}
@media (prefers-reduced-motion:reduce){${A} :is(.pf-btn,.pf-link,.pf-embed__open,.pf-workpage__step,.pf-quote):is(:hover,:focus-visible,:active){translate:none}${A} .kt-work__link:is(:hover,:focus-visible)>.kt-work__sheet{transform:none}${A} .kt-work__link:is(:hover,:focus-visible)::before{transform:translateZ(-2px) rotate(-1.5deg)}${A} .kt-work__link:is(:hover,:focus-visible)::after{transform:translateZ(-1px) rotate(1.1deg)}${A} .kt-photo__box{transition:none}}
@media (min-width:961px){${A} .kt-hero[data-variant="big-name"]{grid-template-columns:minmax(0,5fr) minmax(0,7fr);column-gap:clamp(24px,3vw,48px)}${A} .kt-hero[data-variant="big-name"] :is(.kt-hero__name,.kt-stats){grid-column:1/-1}${A} .kt-hero[data-variant="big-name"] .kt-hero__copy{grid-area:2/1;align-content:end;padding-bottom:clamp(20px,3vw,48px)}${A} .kt-hero[data-variant="big-name"] .kt-stage{grid-area:2/2;height:clamp(480px,46vw,680px);margin-block-start:-9vw;margin-inline-end:-9vw}${A} .kt-hero[data-variant="big-name"] .kt-photo{grid-area:2/2;align-self:end;justify-self:end;width:clamp(180px,18vw,260px)}${A} .kt-hero[data-variant="photo-left"][data-photo="true"]{grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:auto auto;column-gap:clamp(40px,6vw,96px)}${A} .kt-hero[data-variant="photo-left"] .kt-photo{grid-area:1/1/3/2;width:100%;max-width:460px;align-self:center}${A} .kt-hero[data-variant="photo-left"][data-photo="true"] .kt-hero__name{grid-area:1/2;align-self:end}${A} .kt-hero[data-variant="photo-left"][data-photo="true"] .kt-hero__copy{grid-area:2/2}${A} .kt-hero[data-variant="photo-left"] :is(.kt-stage,.kt-stats){grid-column:1/-1}${A} .kt-hero:not([data-variant="big-name"]) .kt-stage{height:clamp(420px,40vw,580px);margin-block:-40px}${A} .kt-works[data-variant="grid-2"]:has(>:nth-child(2))>.kt-work:nth-child(even){translate:0 72px}${A} .kt-works[data-variant="grid-2"]:has(>:nth-child(2))>.kt-work:last-child:nth-child(even){margin-bottom:72px}${A} .kt-work--lead[data-image="true"] .kt-work__sheet{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px}${A} .kt-work--lead .kt-work__text{align-content:end;padding:24px 20px 20px}${A} .kt-works[data-variant="featured-grid"]>.kt-work[data-image="true"]:last-child:nth-child(even) .kt-work__sheet{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}${A} .kt-works[data-variant="featured-grid"]>.kt-work:last-child:nth-child(even) .kt-work__text{align-content:end}${A} .kt-contact:has(>.pf-loc,>.pf-form){grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);grid-template-rows:repeat(3,auto) 1fr;column-gap:clamp(32px,6vw,96px)}${A} .kt-contact:has(>.pf-loc,>.pf-form)>*{grid-column:1}${A} .kt-contact:has(>.pf-form)>.pf-form,${A} .kt-contact:not(:has(>.pf-form))>.pf-loc{grid-column:2;grid-row:1/-1;align-self:end;width:100%;max-width:none;margin:0}}
@media (max-width:960px){${A} .kt-hero:not([data-variant="photo-top"]) .kt-stage{order:1}${A} .kt-hero:not([data-variant="photo-top"]) .kt-hero__copy{order:2}${A} .kt-hero:not([data-variant="photo-top"]) .kt-photo{order:3;margin-block:12px}${A} .kt-stats{order:4}}
@media (max-width:760px){${A} .kt-works{grid-template-columns:minmax(0,1fr)}${A} .kt-works[data-variant="list"] .kt-work__sheet:has(>.kt-work__cover){grid-template-columns:minmax(0,1fr);gap:0}${A} .kt-works[data-variant="list"] .kt-work__text{padding:20px 12px 12px}${A} .kt-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr)}${A} .kt-services[data-variant="list"] .pf-service__cta{grid-column:1;grid-row:auto}${A} .kt-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:0}${A} .kt-quotes .pf-quote:nth-child(n){translate:0 0}${A} .kt-hero .pf-btns{width:100%}${A} .kt-hero .pf-btn{flex:1 1 auto}${A} .kt-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .pf-contact-links li{display:grid;gap:0}}
@media print{${A} .kt-stage,${A} .kt-layer__lines,${A} .kt-main>*::before,${A} .kt-main>*::after,${A} .pf-foot::before,${A} .kt-work__link::before,${A} .kt-work__link::after,${A} .kt-photo__box svg{display:none}${A} .kt-layer{padding-block:28px}${A} :is(.kt-sec--contact,.pf-foot){--pf-bg:inherit;--pf-surface:inherit;--pf-border:inherit;--pf-text:inherit;--pf-muted:inherit;--pf-accent-text:inherit;--kt-hair:inherit;color:inherit}${A} :is(.kt-work__sheet,.pf-service,.pf-quote,.pf-skillgroup,.pf-loc){box-shadow:none;border:1px solid var(--pf-border);background:none}}
`;
