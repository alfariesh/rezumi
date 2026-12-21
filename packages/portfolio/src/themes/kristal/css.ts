import { sceneCss } from "../../scenes/css";

/** Every Kristal rule is scoped under the theme's root. */
const A = '.pf[data-theme="kristal"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="kristal"]:not([data-nav])';
/** Cut glass lying flat: two hard-edged planes of light across a pane. */
const PANE =
	"background:linear-gradient(112deg,var(--kr-lit) 0 34%,transparent 34.15%),linear-gradient(248deg,var(--kr-lit) 0 22%,transparent 22.15%),var(--pf-surface)";
/** A hairline of split light round a box. It turns when the box is pointed at (`--kr-a`). */
const EDGE =
	'content:"";position:absolute;inset:0;padding:1.5px;border-radius:inherit;background:conic-gradient(from var(--kr-a),var(--kr-line) 0 8%,var(--pf-accent) 14%,var(--kr-second) 19%,var(--kr-third) 24%,var(--kr-line) 32% 58%,var(--kr-third) 64%,var(--pf-accent) 69%,var(--kr-line) 76%);-webkit-mask:linear-gradient(rgb(0 0 0) 0 0) content-box exclude,linear-gradient(rgb(0 0 0) 0 0);mask:linear-gradient(rgb(0 0 0) 0 0) content-box exclude,linear-gradient(rgb(0 0 0) 0 0);pointer-events:none;transition:--kr-a 1.1s cubic-bezier(.2,.7,.2,1)';
/** The faces of a gem: four on top, four below, all leaning on the same axis. */
const FACES = [0, 1, 2, 3]
	.flatMap((side) => [
		`${A} .kr-gem>i:nth-child(${side * 2 + 1}){transform:rotateY(${side * 90}deg) translateZ(calc(var(--s) * .354)) rotateX(35.26deg)}`,
		`${A} .kr-gem>i:nth-child(${side * 2 + 2}){transform:rotateY(${side * 90}deg) translateZ(calc(var(--s) * .354)) rotateX(-35.26deg)}`,
	])
	.join("\n");

/**
 * Kristal: split light on velvet. The stone is the scene's (`scenes/kristal.ts`) and lies above the intro's words, so
 * the intro stacks its scene last. Everything else is drawn with hard-edged gradients: planes of light on the panes,
 * a spectrum made from the accent (`--kr-second`, `--kr-third`) on their edges, and CSS 3D for the gems and the way a
 * pane tilts. Without the scene the stone is the SVG in the page.
 */
export const KRISTAL_CSS = `
@property --kr-a{syntax:"<angle>";inherits:true;initial-value:210deg}
${A}{--pf-max-width:1240px;--pf-radius:20px;--pf-radius-xs:4px;--pf-radius-sm:10px;--pf-radius-lg:28px;--pf-radius-ctl:999px;--kr-k:.64;--kr-a:210deg;--kr-second:var(--pf-accent-hover);--kr-third:var(--pf-accent);--kr-lit:rgb(255 255 255/.035);--kr-line:color-mix(in oklab,var(--pf-text) 13%,transparent);--kr-hair:color-mix(in oklab,var(--pf-text) 11%,transparent);overflow-x:clip;font-synthesis-weight:none}
@supports (color:light-dark(white,black)){${A}{--kr-lit:light-dark(color-mix(in oklab,var(--pf-accent) 5%,transparent),rgb(255 255 255/.035))}}
@supports (color:oklch(from red l c h)){${A}{--kr-second:oklch(from var(--pf-accent) l c calc(h + 70));--kr-third:oklch(from var(--pf-accent) l c calc(h - 110))}}
${A}[data-font-pair="playfair"]{--kr-k:.58}
${A}[data-font-pair="unbounded-albert"]{--kr-k:.9}
${A} ::selection{background:color-mix(in oklab,var(--pf-accent) 40%,transparent)}
${sceneCss(A, ".kr-shard")}
${A} .kr-main{display:grid;gap:clamp(104px,12vw,176px);padding-block:clamp(16px,2vw,28px) clamp(80px,9vw,128px)}
${A} .kr-main>*{min-width:0}
${A} .pf-section{scroll-margin-top:96px}

${A} .kr-gem{--s:34px;position:relative;display:inline-block;flex:none;width:var(--s);height:calc(var(--s) * 1.2);transform-style:preserve-3d;transform:rotateX(-14deg) rotateY(24deg)}
${A} .kr-gem>i{position:absolute;left:0;top:0;width:var(--s);height:calc(var(--s) * .612);clip-path:polygon(50% 0,100% 100%,0 100%);background:color-mix(in oklab,var(--pf-accent) var(--t,70%),transparent);transform-origin:50% 100%}
${A} .kr-gem>i:nth-child(even){top:calc(var(--s) * .612);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0}
${FACES}
${A} .kr-gem>i:nth-child(3n + 1){background:color-mix(in oklab,var(--kr-second) 62%,transparent)}
${A} .kr-gem>i:nth-child(3n){background:color-mix(in oklab,var(--kr-third) 56%,transparent)}
${A} .kr-gem>i:nth-child(1){background:color-mix(in oklab,var(--pf-accent) 30%,rgb(255 255 255/.92))}
${A} .kr-brand{gap:11px;font:500 var(--pf-text-md)/1.2 var(--pf-font-heading);letter-spacing:-.02em}
${A} .kr-brand .kr-gem{--s:19px}
${N} .kr-top{position:sticky;top:0;z-index:40}
${N} .kr-top::before{content:"";position:absolute;z-index:-1;inset-block:0 -22px;inset-inline:calc((100% - 100vw) / 2);background:linear-gradient(var(--pf-bg) 52%,color-mix(in oklab,var(--pf-bg) 72%,transparent) 76%,transparent);pointer-events:none}
${N} .kr-top .pf-nav{min-height:76px}
${A} .pf-nav__links{gap:4px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:42px;padding:0 14px;border-radius:var(--pf-radius-ctl);transition:background-color .25s,color .25s}
${A} .pf-nav__links a:not(.pf-btn):hover{background:var(--kr-hair)}
${A} .pf-nav__links a[aria-current]:not(.pf-btn){background:var(--kr-hair);color:var(--pf-text)}
${A} .pf-head .pf-nav__links li:has(+.kr-navcta){display:none}
${A} .kr-navcta{margin-inline-start:8px}
${A} .kr-navcta .pf-btn{min-height:42px;padding:0 1.2em;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border-color:var(--kr-line);background:var(--pf-surface)}
${A}:not([data-menu]) .pf-menu__list{border-color:var(--kr-line);background:var(--pf-surface)}

${A} .pf-btn{min-height:52px;padding:0 1.6em;font-weight:500;letter-spacing:-.01em}
${A} .pf-btn--primary{border:0;background:linear-gradient(112deg,rgb(255 255 255/.34) 0 30%,transparent 30.6% 68%,rgb(0 0 0/.1) 68.6%) 40% 0/190% 100% var(--pf-accent);transition:background-position .8s cubic-bezier(.2,.7,.2,1)}
${A} .pf-btn--primary:is(:hover,:focus-visible){background-color:var(--pf-accent);background-position:100% 0}
${A} .pf-btn--secondary{border:1px solid var(--kr-line);background:color-mix(in oklab,var(--pf-surface) 70%,transparent);transition:border-color .25s}
${A} .pf-btn--secondary:hover{border-color:var(--pf-accent-text);background:color-mix(in oklab,var(--pf-surface) 70%,transparent)}
${A} .pf-btns{gap:10px}
${A} .pf-chip{padding:.4em .9em;border:1px solid var(--kr-line);background:color-mix(in oklab,var(--pf-surface) 70%,transparent);font-weight:500}
${A} .pf-tags li{padding:5px 13px;border:1px solid var(--kr-line);border-radius:var(--pf-radius-ctl);background:none;color:var(--pf-text)}

${A} .kr-hero{position:relative;isolation:isolate;display:grid;gap:clamp(24px,3vw,44px)}
${A} .kr-hero>*{min-width:0}
${A} .kr-hero[data-bg]:not([data-bg="plain"]){padding:clamp(20px,4vw,56px);border-radius:var(--pf-radius-lg);background:var(--pf-hero-bg)}
${A} .kr-scene{z-index:3;inset-block:-76px -40px;inset-inline:calc((100% - 100vw) / 2)}
${A} .kr-hero[data-bg]:not([data-bg="plain"]) .kr-scene{inset:0}
${A} .kr-hero__name{display:grid;gap:clamp(18px,2.4vw,32px);container-type:inline-size}
${A} .kr-name{padding-block:.04em .1em;font-size:max(2.6rem,min(var(--kr-name-max,8rem),calc(var(--kr-span,100cqi) / (var(--name-word) * var(--kr-k)))));font-weight:500;line-height:.92;letter-spacing:-.055em}
${A}[data-font-pair="playfair"] .kr-name{letter-spacing:-.03em}
${A} .kr-hero__copy{display:grid;justify-items:start;align-content:start;gap:18px}
${A} .kr-hero__copy>*{max-width:100%}
${A} .kr-headline{max-width:30ch;font:500 clamp(1.35rem,1.1rem + 1vw,2rem)/1.2 var(--pf-font-heading);letter-spacing:-.03em}
${A} .kr-greeting{max-width:46ch;color:var(--pf-muted);font-size:clamp(1.05rem,1rem + .2vw,1.18rem);line-height:1.65}
${A} .kr-hero .pf-btns{margin-top:10px}
${A} .kr-photo{border-radius:var(--pf-radius)}
${A} .kr-photo img{width:100%;aspect-ratio:4/5;border-radius:var(--pf-radius);object-fit:cover}
${A} .kr-stone{position:absolute;z-index:2;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);pointer-events:none}
${A} .kr-shard{width:100%;height:100%;overflow:visible}
${A} .kr-shard [data-f]{fill:color-mix(in oklab,var(--pf-accent) 64%,transparent);stroke:rgb(255 255 255/.55);stroke-width:1.2;stroke-linejoin:round}
${A} .kr-shard [data-f="1"]{fill:color-mix(in oklab,var(--pf-accent) 34%,rgb(255 255 255/.5))}
${A} .kr-shard [data-f="2"]{fill:color-mix(in oklab,var(--kr-second) 40%,rgb(255 255 255/.16))}
${A} .kr-shard [data-f="3"]{fill:color-mix(in oklab,var(--kr-third) 66%,transparent)}
${A} .kr-shard [data-f="4"]{fill:color-mix(in oklab,var(--kr-third) 40%,rgb(255 255 255/.4))}
${A} .kr-shard [data-f="5"]{fill:color-mix(in oklab,var(--pf-accent) 82%,transparent)}
${A} .kr-shard [data-f="6"]{fill:color-mix(in oklab,var(--kr-second) 72%,transparent)}
${A} .kr-stats.pf-metrics{--pf-metric-value:clamp(2rem,1.5rem + 1.6vw,3.25rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:0 clamp(20px,3vw,44px);margin-top:clamp(8px,2vw,28px)}
${A} .kr-stats .pf-metric{gap:6px;padding-block:20px 0;border-top:1px solid;border-image:linear-gradient(90deg,var(--pf-accent),var(--kr-second) 14%,var(--kr-line) 34%) 1}
${A} .kr-stats .pf-metric__value{color:var(--pf-text);font-weight:500;letter-spacing:-.05em}
${A} .kr-stats .pf-metric__label{color:var(--pf-muted)}
${A} .kr-hero[data-variant="big-name"]{--kr-name-max:min(14.5rem,17.5vw)}
${A} .kr-hero[data-variant="big-name"] .kr-name{line-height:.86;letter-spacing:-.065em}
${A} .kr-hero[data-variant="photo-top"]{justify-items:center;text-align:center}
${A} .kr-hero[data-variant="photo-top"] :is(.pf-chips,.pf-btns){justify-content:center}
${A} .kr-hero[data-variant="photo-top"] :is(.kr-hero__name,.kr-stats){width:100%}
${A} .kr-hero[data-variant="photo-top"] .kr-stats{text-align:start}
${A} .kr-hero[data-variant="photo-top"] .kr-hero__copy{justify-items:center}
${A} .kr-hero[data-variant="photo-top"] .kr-photo{order:-1;width:clamp(180px,24vw,280px);border-radius:50%}
${A} .kr-hero[data-variant="photo-top"] .kr-photo img{aspect-ratio:1;border-radius:50%}
${A} .kr-hero[data-variant="photo-top"] .kr-stone{top:clamp(8px,1vw,20px);inset-inline-start:calc(50% + clamp(20px,4vw,70px));width:clamp(150px,26vw,340px);height:clamp(220px,30vw,400px)}
${A} .kr-hero[data-variant="photo-top"][data-photo="false"]{padding-top:clamp(180px,24vw,300px)}
${A} .kr-hero[data-variant="photo-top"][data-photo="false"] .kr-stone{inset-inline-start:calc(50% - clamp(75px,13vw,170px))}

${A} .kr-sec{display:grid;gap:clamp(28px,3.4vw,44px);min-width:0}
${A} .kr-head{display:flex;align-items:center;gap:18px;min-width:0}
${A} .kr-head .pf-section__title{min-width:0;font-size:clamp(1.9rem,1.4rem + 2vw,3.1rem);font-weight:500;line-height:1.02;letter-spacing:-.05em}
${A} .kr-body{min-width:0}
${A} .kr-sec--work .kr-head .pf-section__title{font-size:clamp(2.6rem,1.4rem + 4.8vw,5.75rem);letter-spacing:-.06em}
${A} .kr-sec--work .kr-gem{--s:clamp(38px,5vw,64px)}

${A} .kr-lead{max-width:none;font-size:clamp(1.08rem,1rem + .35vw,1.22rem);line-height:1.7}
${A} .kr-lead>*{max-width:62ch}
${A} .kr-lead>:not(:first-child){color:color-mix(in oklab,var(--pf-text) 78%,var(--pf-bg))}
${A} .kr-lead>p:first-child:not(:only-child){max-width:30ch;font:400 clamp(1.6rem,1.15rem + 1.9vw,2.75rem)/1.2 var(--pf-font-heading);letter-spacing:-.04em}
${A} .kr-lead>p:first-child:not(:only-child) strong{font-weight:inherit}

${A} .kr-works{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,2vw,28px);margin:0;padding:0;list-style:none}
${A} .kr-work{display:grid;min-width:0;perspective:1500px}
${A} .kr-work__link{position:relative;display:grid;align-content:start;padding:10px;border-radius:var(--pf-radius-lg);${PANE};color:inherit;text-decoration:none;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.2,.7,.2,1),--kr-a 1.1s cubic-bezier(.2,.7,.2,1)}
${A} .kr-work__link::after{${EDGE}}
${A} .kr-work__link>*{transition:transform .7s cubic-bezier(.2,.7,.2,1)}
${A} .kr-work__link:is(:hover,:focus-visible){--kr-a:400deg;transform:rotateX(5deg) rotateY(calc(var(--kr-tilt,1) * 6deg))}
${A} .kr-work:nth-child(odd){--kr-tilt:-1}
${A} .kr-work--lead{--kr-tilt:-.4}
${A} .kr-work__link:is(:hover,:focus-visible)>.kr-work__cover{transform:translateZ(38px)}
${A} .kr-work__link:is(:hover,:focus-visible)>.kr-work__text{transform:translateZ(18px)}
${A} .kr-work__cover{--pf-cover-ratio:16/10;border-radius:calc(var(--pf-radius-lg) * .68)}
${A} .kr-work__text{display:grid;align-content:start;gap:10px;min-width:0;padding:22px 14px 14px}
${A} .kr-work__row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
${A} .kr-work__title{font-size:clamp(1.3rem,1.1rem + .7vw,1.75rem);font-weight:500;line-height:1.12;letter-spacing:-.04em}
${A} .kr-go{display:grid;place-items:center;flex:none;width:38px;height:38px;border:1px solid var(--kr-line);border-radius:50%;transition:background-color .3s,color .3s,border-color .3s}
${A} .kr-go svg{width:16px;height:16px}
${A} .kr-work__link:is(:hover,:focus-visible) .kr-go{border-color:transparent;background:var(--pf-accent);color:var(--pf-on-accent)}
${A} .kr-work__summary{max-width:58ch;color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.6}
${A} .kr-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .kr-work--lead,${A} .kr-works:not([data-variant="list"])[data-variant="featured-grid"]>.kr-work:last-child:nth-child(even),${A} .kr-works[data-variant="grid-2"]>.kr-work:last-child:nth-child(odd){grid-column:1/-1}
${A} .kr-work--lead .kr-work__cover{--pf-cover-ratio:21/10}
${A} .kr-work--lead .kr-work__title{font-size:clamp(1.8rem,1.2rem + 2.2vw,3.25rem);line-height:1;letter-spacing:-.055em}
${A} .kr-work--lead .kr-work__summary{font-size:var(--pf-text-md)}
${A} .kr-works[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;border-bottom:1px solid var(--kr-hair)}
${A} .kr-works[data-variant="list"] .kr-work__link{grid-template-columns:minmax(0,1fr) clamp(140px,22vw,280px);align-items:center;gap:clamp(20px,4vw,64px);padding:clamp(20px,2.4vw,32px) 0;border-top:1px solid var(--kr-hair);border-radius:0;background:none;transform:none}
${A} .kr-works[data-variant="list"] .kr-work__link::after{display:none}
${A} .kr-works[data-variant="list"] .kr-work__link:not(:has(.kr-work__cover)){grid-template-columns:minmax(0,1fr)}
${A} .kr-works[data-variant="list"] .kr-work__text{order:-1;padding:0}
${A} .kr-works[data-variant="list"] .kr-work__title{font-size:clamp(1.5rem,1.1rem + 1.7vw,2.6rem);line-height:1.04;letter-spacing:-.05em}
${A} .kr-works[data-variant="list"] .kr-work__cover{border-radius:var(--pf-radius);transform:rotateY(-24deg) rotateX(6deg);transform-origin:100% 50%}
[dir="rtl"] ${A} .kr-works[data-variant="list"] .kr-work__cover{transform:rotateY(24deg) rotateX(6deg);transform-origin:0 50%}
${A} .kr-works[data-variant="list"] .kr-work__link:is(:hover,:focus-visible)>.kr-work__cover{transform:translateZ(60px)}
${A} .kr-works[data-variant="list"] .kr-work__link:is(:hover,:focus-visible)>.kr-work__text{transform:none}

${A} .kr-services{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px;margin:0;padding:0;list-style:none}
${A} .kr-services:not([data-variant="list"]) .pf-service{position:relative;display:grid;align-content:start;gap:14px;padding:clamp(22px,2.4vw,32px);border-radius:var(--pf-radius);${PANE}}
${A} .kr-services:not([data-variant="list"]) .pf-service::after{${EDGE}}
${A} .kr-services:not([data-variant="list"]) .pf-service:hover{--kr-a:400deg}
${A} .pf-service__head{display:grid;justify-items:start;gap:12px}
${A} .pf-service h3{display:grid;justify-items:start;gap:clamp(28px,4vw,52px);font-size:clamp(1.25rem,1.1rem + .5vw,1.55rem);font-weight:500;line-height:1.15;letter-spacing:-.035em}
${A} .pf-service h3 svg{width:26px;height:26px;color:var(--pf-accent-text)}
${A} .pf-service__price{color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:500}
${A} .pf-service__desc{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.65}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:36px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:500;text-decoration:none}
${A} .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
${A} .kr-services[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;border-bottom:1px solid var(--kr-hair)}
${A} .kr-services[data-variant="list"] .pf-service{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 40px;padding-block:clamp(22px,2.4vw,32px);border-top:1px solid var(--kr-hair)}
${A} .kr-services[data-variant="list"] .pf-service>*{grid-column:1}
${A} .kr-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:1/span 2;min-height:44px;padding:0 20px;border:1px solid var(--kr-line);border-radius:var(--pf-radius-ctl);color:var(--pf-text);transition:border-color .25s}
${A} .kr-services[data-variant="list"] .pf-service__cta:hover{border-color:var(--pf-accent-text);text-decoration:none}
${A} .kr-services[data-variant="list"] .pf-service__head{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 18px}
${A} .kr-services[data-variant="list"] .pf-service h3{display:flex;align-items:center;gap:16px;font-size:clamp(1.35rem,1.1rem + .9vw,1.9rem)}
${A} .kr-services[data-variant="list"] .pf-service h3 svg{width:24px;height:24px}
${A} .kr-services[data-variant="list"] .pf-service__desc{max-width:58ch}
${A} .kr-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:40px}

${A} .kr-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;margin:0;padding:0;list-style:none}
${A} .kr-quotes .pf-quote{position:relative;display:grid;align-content:space-between;gap:36px;min-width:0;padding:clamp(24px,2.6vw,36px);border-radius:var(--pf-radius);${PANE}}
${A} .kr-quotes .pf-quote::after{${EDGE}}
${A} .kr-quotes .pf-quote:hover{--kr-a:400deg}
${A} .kr-quotes .pf-quote:nth-child(even){--kr-a:300deg}
${A} .kr-quotes blockquote{font:400 clamp(1.1rem,1rem + .5vw,1.35rem)/1.5 var(--pf-font-heading);letter-spacing:-.02em}
${A} .kr-quotes[data-variant="cards"]>.pf-quote:last-child:nth-child(odd){grid-column:1/-1}
${A} .kr-quotes>.pf-quote:only-child{padding:clamp(28px,5vw,72px)}
${A} .kr-quotes>.pf-quote:only-child blockquote{max-width:32ch;font-size:clamp(1.5rem,1.1rem + 1.7vw,2.5rem);line-height:1.22;letter-spacing:-.04em}
${A} .kr-quotes[data-variant="carousel"]{display:flex;gap:18px;margin-inline:-8px calc((100% - 100vw) / 2);padding:8px 8px 22px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:8px;scrollbar-width:thin;scrollbar-color:var(--kr-line) transparent}
${A} .kr-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,560px);scroll-snap-align:start}
${A} .kr-quotes[data-variant="carousel"] blockquote{font-size:clamp(1.25rem,1.05rem + .9vw,1.7rem);line-height:1.36;letter-spacing:-.03em}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
${A} .pf-logos{gap:28px clamp(24px,2.5vw,36px)}
${A} .pf-cvlist{gap:0}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:26px;border-top:1px solid var(--kr-hair)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem:last-child{border-bottom:1px solid var(--kr-hair)}
${A} .pf-cvitem__role{font:500 clamp(1.15rem,1.05rem + .4vw,1.4rem)/1.25 var(--pf-font-heading);letter-spacing:-.03em}
${A} .pf-cvitem__roles{border-inline-start:1px solid var(--kr-line)}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md)}
${A} .pf-cvitem__when{font-size:var(--pf-text-xs);font-variant-numeric:normal}
${A} .pf-cvitem .pf-prose{color:color-mix(in oklab,var(--pf-text) 80%,var(--pf-bg))}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{margin-inline-start:8px;padding-bottom:40px;padding-inline-start:34px;border-inline-start:1px solid var(--kr-line)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0;border-inline-start-color:transparent}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:-8.5px;top:3px;width:16px;height:20px;border:0;border-radius:0;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:conic-gradient(from 0deg,var(--pf-muted) 0 25%,color-mix(in oklab,var(--pf-muted) 40%,var(--pf-bg)) 0 50%,color-mix(in oklab,var(--pf-muted) 70%,var(--pf-bg)) 0 75%,color-mix(in oklab,var(--pf-muted) 60%,var(--pf-text)) 0)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{background:conic-gradient(from 0deg,var(--pf-accent) 0 25%,var(--kr-third) 0 50%,var(--kr-second) 0 75%,color-mix(in oklab,var(--pf-accent) 40%,rgb(255 255 255)) 0)}
${A} .kr-sec--skills .pf-tags[data-variant="chips"]{gap:10px}
${A} .kr-sec--skills .pf-tags[data-variant="chips"] li{padding:11px 20px;background:linear-gradient(112deg,var(--kr-lit) 0 40%,transparent 40.5%),var(--pf-surface);font-size:var(--pf-text-md)}
${A} .pf-skillgroups{grid-template-columns:minmax(0,1fr);gap:0;border-bottom:1px solid var(--kr-hair)}
${A} .pf-skillgroup{grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px 32px;align-items:baseline;padding-block:22px;border-top:1px solid var(--kr-hair)}
${A} .pf-skillgroup b{font:500 var(--pf-text-lg)/1.25 var(--pf-font-heading);letter-spacing:-.025em}

${A} .kr-sec--profiles .pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px}
${A} .kr-extras{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:40px 48px;padding:clamp(28px,4vw,56px);border-radius:var(--pf-radius-lg);${PANE}}
${A} .kr-extras::after{${EDGE}}
${A} .kr-extras .pf-extra__title{margin-bottom:18px;font:500 var(--pf-text-lg)/1.25 var(--pf-font-heading);letter-spacing:-.03em}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:500}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.kr-name,.kr-headline,.pf-section__title,h3){letter-spacing:0}
${A} .kr-custom{display:grid;justify-items:start;gap:26px}
${A} .kr-custom>*{max-width:100%}
${A} .kr-custom .pf-prose{font-size:clamp(1.1rem,1rem + .5vw,1.3rem);line-height:1.6}
${A} .kr-custom__image{width:100%;border-radius:var(--pf-radius)}

${A} .kr-sec--contact{position:relative;isolation:isolate;padding:clamp(28px,5.5vw,88px);border-radius:var(--pf-radius-lg);overflow:hidden;background:var(--pf-surface)}
${A} .kr-sec--contact::before{content:"";position:absolute;z-index:-1;inset:0;opacity:.34;background:conic-gradient(from 184deg at 78% -6%,transparent 0 6deg,var(--kr-third) 7deg 15deg,var(--pf-accent) 16deg 26deg,var(--kr-second) 27deg 37deg,transparent 38deg);-webkit-mask:linear-gradient(rgb(0 0 0),rgb(0 0 0/.2));mask:linear-gradient(rgb(0 0 0),rgb(0 0 0/.2))}
[dir="rtl"] ${A} .kr-sec--contact::before{transform:scaleX(-1)}
${A} .kr-sec--contact::after{${EDGE}}
${A} .kr-contact{display:grid;justify-items:start;min-width:0}
${A} .kr-contact>*{max-width:100%;margin-bottom:30px}
${A} .kr-contact>:last-child{margin-bottom:0}
${A} .kr-cta{max-width:20ch;font:500 clamp(1.8rem,1.2rem + 2.4vw,3.5rem)/1.04 var(--pf-font-heading);letter-spacing:-.05em}
${A} .pf-contact-links{gap:12px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-contact-links a{text-decoration-color:var(--kr-line);text-underline-offset:4px}
${A} .pf-contact-links a:hover{text-decoration-color:currentColor}
${A} .pf-loc{width:min(100%,460px);padding:10px;border-color:var(--kr-line);background:var(--pf-bg)}
${A} .pf-loc__map{border-radius:calc(var(--pf-radius) * .6)}
${A} .pf-loc__body{padding:6px 10px 10px}
${A} .pf-loc__city b{font-weight:500;letter-spacing:-.03em}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border:1px solid var(--kr-line);background:var(--pf-bg)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){border-color:var(--kr-line);background:var(--pf-surface);transition:border-color .25s}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):hover{border-color:var(--pf-accent-text);background:var(--pf-surface)}
${A} .pf-metric__value{font-weight:500;letter-spacing:-.05em}
${A} .pf-workpage{max-width:1040px;gap:clamp(36px,4.5vw,64px);padding-block:clamp(16px,3vw,32px) 24px}
${A} .pf-workpage__back{border-color:var(--kr-line);background:none}
${A} .pf-workpage__back:hover{border-color:var(--pf-accent-text);background:none}
${A} .pf-detail__head{gap:20px}
${A} .pf-detail__title{font-size:clamp(2.6rem,1.4rem + 5vw,6rem);font-weight:500;line-height:.94;letter-spacing:-.06em}
${A} .pf-detail__hero img{border-radius:var(--pf-radius-lg)}
${A} .pf-workpage .pf-blocks>.pf-prose{font-size:var(--pf-text-lg);line-height:1.7}
${A} .pf-workpage__more{border-color:var(--kr-hair)}
${A} .pf-workpage__step{padding:24px 26px}
${A} .pf-foot{border-color:var(--kr-hair)}
${A} .pf-badge{border-color:var(--kr-line);background:none}

@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${A} .kr-head .kr-gem{animation:kr-turn linear both;animation-timeline:view()}${A} .kr-works:not([data-variant="list"]) .kr-work{animation:kr-rise ease-out both;animation-timeline:view();animation-range:entry 0% entry 90%}}}
@keyframes kr-turn{from{transform:rotateX(-14deg) rotateY(24deg)}to{transform:rotateX(-14deg) rotateY(384deg)}}
@keyframes kr-rise{from{transform:perspective(1300px) translateY(60px) rotateX(-26deg) scale(.94)}}
@media (prefers-reduced-motion:reduce){${A} .kr-work__link:is(:hover,:focus-visible),${A} .kr-works:not([data-variant="list"]) .kr-work__link:is(:hover,:focus-visible)>*{transform:none}${A} :is(.kr-work__link,.kr-work__link::after,.pf-service::after,.pf-quote::after,.pf-btn--primary){transition:none}}
@media (min-width:961px){${A} .kr-hero[data-variant="big-name"]{--kr-span:88cqi;grid-template-columns:minmax(0,1fr) minmax(0,.62fr);column-gap:clamp(40px,8vw,140px);align-items:end}${A} .kr-hero[data-variant="big-name"] .kr-hero__name{grid-column:1/-1;align-content:start;min-height:clamp(320px,31vw,440px)}${A} .kr-hero[data-variant="big-name"] .kr-name{min-width:min-content;max-width:76%;overflow-wrap:normal}${A} .kr-hero[data-variant="big-name"] .kr-photo img{aspect-ratio:1}${A} .kr-hero[data-variant="big-name"] .kr-stats{grid-column:1/-1}${A} .kr-hero[data-variant="big-name"] .kr-stone{top:-34px;inset-inline-end:-3%;width:32%;height:clamp(400px,41vw,590px)}${A} .kr-hero[data-variant="photo-right"]{--kr-name-max:min(8.5rem,9vw);grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);grid-template-rows:1fr auto auto 1fr;column-gap:clamp(40px,6vw,96px)}${A} .kr-hero[data-variant="photo-right"][data-photo="true"] .kr-hero__name{grid-area:2/1}${A} .kr-hero[data-variant="photo-right"][data-photo="true"] .kr-hero__copy{grid-area:3/1}${A} .kr-hero[data-variant="photo-right"] .kr-photo{grid-area:1/2/5/3}${A} .kr-hero[data-variant="photo-right"] .kr-stats{grid-column:1/-1}${A} .kr-hero[data-variant="photo-right"] .kr-stone{top:3%;inset-inline-end:26%;width:30%;height:clamp(400px,40vw,580px)}${A} .kr-sec:not(.kr-sec--work,.kr-sec--contact){grid-template-columns:minmax(min-content,3.4fr) minmax(0,8.6fr);column-gap:clamp(32px,5vw,88px);align-items:start}${A} .kr-sec:not(.kr-sec--work,.kr-sec--contact) .pf-section__title{max-width:42vw;overflow-wrap:break-word}${A} .kr-sec:not(.kr-sec--work,.kr-sec--contact) .kr-head{position:sticky;top:112px}${A} .kr-works[data-variant="featured-grid"]>.kr-work[data-image="true"]:last-child:nth-child(even) .kr-work__link{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}${A} .kr-works[data-variant="featured-grid"]>.kr-work:last-child:nth-child(even) .kr-work__text{align-content:end}${A} .kr-works[data-variant="grid-2"]>.kr-work:last-child:nth-child(odd):not(:only-child) .kr-work__cover{--pf-cover-ratio:21/9}${A} .kr-work--lead .kr-work__text{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px 40px;padding:30px 20px 22px}${A} .kr-work--lead .kr-work__row{grid-column:1/-1}${A} .kr-work--lead .kr-work__meta{justify-content:flex-end}${A} .kr-contact:has(>.pf-loc,>.pf-form){grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);grid-template-rows:repeat(3,auto) 1fr;column-gap:clamp(32px,6vw,96px)}${A} .kr-contact:has(>.pf-loc,>.pf-form)>*{grid-column:1}${A} .kr-contact:has(>.pf-form)>.pf-form,${A} .kr-contact:not(:has(>.pf-form))>.pf-loc{grid-column:2;grid-row:1/-1;align-self:end;width:100%;max-width:none;margin:0}}
@media (max-width:960px){${A} .kr-hero:not([data-variant="photo-top"]) .kr-hero__name{grid-row:1}${A} .kr-hero:not([data-variant="photo-top"]) .kr-photo{grid-row:2;width:min(70%,460px)}${A} .kr-hero:not([data-variant="photo-top"]) .kr-hero__copy{grid-row:3}${A} .kr-hero:not([data-variant="photo-top"]) .kr-stats{grid-row:4}${A} .kr-hero[data-variant="photo-top"] .kr-stats{order:3}${A} .kr-hero:not([data-variant="photo-top"]) .kr-stone{grid-row:2/3;top:-5%;inset-inline-end:-2%;width:44%;height:104%}${A} .kr-hero:not([data-variant="photo-top"])[data-photo="false"] .kr-stone{position:relative;inset:0;width:100%;height:clamp(240px,64vw,460px);margin-bottom:clamp(48px,14vw,96px)}}
@media (max-width:760px){${A} .kr-main{gap:104px}${A} .kr-works{grid-template-columns:minmax(0,1fr)}${A} .kr-work--lead .kr-work__cover{--pf-cover-ratio:16/10}${A} .kr-works[data-variant="list"] .kr-work__link{grid-template-columns:minmax(0,1fr);gap:16px}${A} .kr-works[data-variant="list"] .kr-work__text{order:0}${A} .kr-works[data-variant="list"] .kr-work__cover{transform:none}${A} .kr-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr)}${A} .kr-services[data-variant="list"] .pf-service__cta{grid-column:1;grid-row:auto}${A} .kr-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:0}${A} .pf-skillgroup{grid-template-columns:minmax(0,1fr)}${A} .kr-hero .pf-btns{width:100%}${A} .kr-hero .pf-btn{flex:1 1 auto}${A} .kr-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:22px}${A} .pf-contact-links li{display:grid;gap:0}}
@media print{${A} .kr-stone{display:none}${A} .kr-main{gap:48px}${A} :is(.kr-work__link,.pf-service,.pf-quote,.kr-extras,.kr-sec--contact){border:1px solid var(--pf-border);background:none}${A} :is(.kr-work__link,.pf-service,.pf-quote,.kr-extras,.kr-sec--contact)::after,${A} .kr-sec--contact::before{display:none}}
`;
