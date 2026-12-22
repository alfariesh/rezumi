import { sceneCss } from "../../scenes/css";

/** Every Balok rule is scoped under the theme's root. */
const A = '.pf[data-theme="balok"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="balok"]:not([data-nav])';
/** A block seen from the front and a little above: a lit top edge, `--bl-h` of side below it, then its shadow. */
const BLOCK =
	"background:var(--bl-face,var(--pf-surface));box-shadow:inset 0 1.5px 0 var(--bl-shine),0 var(--bl-h) 0 var(--bl-side),0 calc(var(--bl-h) + 14px) 26px -10px var(--bl-drop);margin-bottom:var(--bl-h)";
/** Pressed by half its height, like a key. */
const PRESS = "transform:translateY(calc(var(--bl-h) * .5));--bl-press:.5";
const KEY =
	"box-shadow:inset 0 1.5px 0 var(--bl-shine),0 calc(var(--bl-h) * (1 - var(--bl-press,0))) 0 var(--bl-side),0 calc(var(--bl-h) * (1 - var(--bl-press,0)) + 10px) 20px -10px var(--bl-drop);transition:transform .16s cubic-bezier(.3,1.6,.6,1),box-shadow .16s cubic-bezier(.3,1.6,.6,1)";

/**
 * Balok: everything is a block. One light from above: faces are flat tokens, sides are the same colour darker, drawn
 * as a solid shadow of the block's height (`--bl-h`), so corners follow the person's radius and nothing needs a
 * filter. Links that look like blocks go down when pointed at. The section cubes are real 3D boxes (three faces), and
 * roll in while scrolling where the browser can tie an animation to the scroll. The initials are the scene's
 * (`scenes/balok.ts`); without it they are drawn in type with a long stacked shadow.
 */
export const BALOK_CSS = `
${A}{--pf-max-width:1200px;--pf-radius:16px;--pf-radius-xs:5px;--pf-radius-sm:10px;--pf-radius-lg:24px;--pf-radius-ctl:12px;--bl-k:.68;--bl-h:10px;--bl-side:color-mix(in oklab,var(--pf-surface) 82%,var(--pf-text));--bl-deep:color-mix(in oklab,var(--pf-accent) 70%,rgb(0 0 0));--bl-pale:color-mix(in oklab,var(--pf-accent) 78%,rgb(255 255 255));--bl-spark:var(--pf-accent-hover);--bl-shine:rgb(255 255 255/.5);--bl-drop:rgb(0 0 0/.28);overflow-x:clip;font-synthesis-weight:none}
@supports (color:light-dark(white,black)){${A}{--bl-side:light-dark(color-mix(in oklab,var(--pf-surface) 80%,var(--pf-text)),color-mix(in oklab,var(--pf-surface) 48%,rgb(0 0 0)));--bl-shine:light-dark(rgb(255 255 255/.9),rgb(255 255 255/.12));--bl-drop:light-dark(color-mix(in oklab,var(--pf-text) 26%,transparent),rgb(0 0 0/.6))}}
@supports (color:oklch(from red l c h)){${A}{--bl-spark:oklch(from var(--pf-accent) clamp(.72,l,.84) clamp(.12,c,.17) calc(h + 150))}}
${A}[data-font-pair="outfit"]{--bl-k:.64}
${A}[data-font-pair="unbounded-albert"]{--bl-k:.9}
${A}[data-font-pair="jakarta"]{--bl-k:.68}
${A} ::selection{background:color-mix(in oklab,var(--pf-accent) 34%,transparent)}
${sceneCss(A, ".bl-stage__mark")}
${A} .bl-main{display:grid;gap:clamp(88px,10vw,144px);padding-block:clamp(20px,3vw,40px) clamp(72px,9vw,120px)}
${A} .pf-section{scroll-margin-top:104px}
${A} .bl-block{min-width:0;border-radius:var(--pf-radius-lg);${BLOCK}}

${A} .bl-cube{--s:44px;position:relative;display:inline-block;flex:none;width:var(--s);height:var(--s);margin:calc(var(--s) * .16) calc(var(--s) * .2);transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(-32deg)}
${A} .bl-cube>i{position:absolute;inset:0;display:grid;place-items:center;background:var(--pf-accent);color:var(--pf-on-accent);font:800 calc(var(--s) * .46)/1 var(--pf-font-heading);font-style:normal;letter-spacing:-.03em;backface-visibility:hidden;transform:translateZ(calc(var(--s) / 2))}
${A} .bl-cube>i:nth-child(2){background:var(--bl-pale);transform:rotateX(90deg) translateZ(calc(var(--s) / 2))}
${A} .bl-cube>i:nth-child(3){background:var(--bl-deep);transform:rotateY(90deg) translateZ(calc(var(--s) / 2))}
${A} .bl-brand{gap:10px;font:700 var(--pf-text-md)/1.2 var(--pf-font-heading);letter-spacing:-.015em}
${A} .bl-brand .bl-cube{--s:26px}
${A} .bl-brand .bl-cube>i{font-size:11px;letter-spacing:0}
${N} .bl-top{position:sticky;top:12px;z-index:40;margin-top:14px}
${N} .bl-top::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:max(8px,calc(var(--pf-gutter) - 8px));border-radius:var(--pf-radius);background:var(--pf-surface);box-shadow:inset 0 1.5px 0 var(--bl-shine),0 6px 0 var(--bl-side),0 22px 30px -14px var(--bl-drop)}
${N} .bl-top .pf-nav{min-height:60px;padding-inline:8px 2px}
${A} .pf-nav__links{gap:2px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:var(--pf-radius-ctl);font-weight:500;transition:background-color .2s,color .2s}
${A} .pf-nav__links a:not(.pf-btn):hover{background:color-mix(in oklab,var(--pf-text) 7%,transparent)}
${A} .pf-nav__links a[aria-current]:not(.pf-btn){background:var(--pf-accent-soft);color:var(--pf-accent-text-soft)}
${A} .pf-head .pf-nav__links li:has(+.bl-navcta){display:none}
${A} .bl-navcta{margin-inline-start:8px}
${A} .bl-navcta .pf-btn{--bl-h:4px;min-height:40px;margin-bottom:4px;padding:0 1.1em;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border:0;background:color-mix(in oklab,var(--pf-text) 7%,transparent)}
${A}:not([data-menu]) .pf-menu__list{border:0;background:var(--pf-surface);box-shadow:0 8px 0 var(--bl-side),0 30px 40px -16px var(--bl-drop)}

${A} .pf-btn{--bl-h:6px;min-height:50px;margin-bottom:var(--bl-h);padding:0 1.4em;border:0;font-weight:700;letter-spacing:-.005em;${KEY}}
${A} .pf-btn--primary,${A} .pf-btn--primary:hover{--bl-side:var(--bl-deep);--bl-shine:rgb(255 255 255/.35);background:var(--pf-accent)}
${A} .pf-btn--secondary{background:var(--pf-surface);color:var(--pf-text)}
${A} .pf-btn:is(:hover,:focus-visible){${PRESS}}
${A} .pf-btn:active{transform:translateY(calc(var(--bl-h) * .9));--bl-press:.9}
${A} .pf-btns{gap:12px}
${A} .pf-chip{padding:.4em .85em;border-radius:var(--pf-radius-sm);background:var(--pf-surface);box-shadow:0 3px 0 var(--bl-side);color:var(--pf-text);font-weight:600}
${A} .pf-tags li{padding:4px 11px;border:0;border-radius:var(--pf-radius-sm);background:color-mix(in oklab,var(--pf-text) 6%,transparent);color:var(--pf-text);font-weight:500}

${A} .bl-sec{display:grid;gap:clamp(26px,3.2vw,40px);min-width:0}
${A} .bl-head{display:flex;align-items:center;gap:clamp(12px,2vw,22px);min-width:0}
${A} .bl-head .pf-section__title{min-width:0;font-size:clamp(2rem,1.4rem + 2.4vw,3.5rem);font-weight:800;line-height:1;letter-spacing:-.04em}

${A} .bl-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(20px,2.6vw,32px);min-width:0}
${A} .bl-hero>*{min-width:0}
${A} .bl-hero[data-bg]:not([data-bg="plain"]){padding:clamp(20px,4vw,48px);border-radius:var(--pf-radius-lg);background:var(--pf-hero-bg)}
${A} .bl-scene{z-index:-1;inset-block-start:-120px;inset-inline:calc((100% - 100vw) / 2)}
${A} .bl-scene>:is(canvas,img){-webkit-mask:linear-gradient(rgb(0 0 0) calc(100% - 120px),transparent);mask:linear-gradient(rgb(0 0 0) calc(100% - 120px),transparent)}
${A} .bl-hero[data-bg]:not([data-bg="plain"]) .bl-scene{inset:0}
${A} .bl-hero__name{display:grid;gap:18px;container-type:inline-size}
${A} .bl-name{padding-block:.02em .08em;font-size:max(2.5rem,min(var(--bl-name-max,6.75rem),calc(100cqi / (var(--name-word) * var(--bl-k)))));font-weight:800;line-height:.94;letter-spacing:-.05em}
${A} .bl-hero__copy{display:grid;justify-items:start;align-content:start;gap:16px}
${A} .bl-hero__copy>*{max-width:100%}
${A} .bl-headline{font:700 clamp(1.2rem,1.05rem + .7vw,1.6rem)/1.25 var(--pf-font-heading);letter-spacing:-.02em}
${A} .bl-greeting{max-width:46ch;color:var(--pf-muted);font-size:clamp(1.05rem,1rem + .2vw,1.18rem);line-height:1.6}
${A} .bl-hero .pf-btns{margin-top:8px}
${A} .bl-stage{position:relative;display:grid;place-items:center;height:clamp(260px,72vw,340px);overflow:clip;overflow-clip-margin:40px}
${A} .bl-stage__mark{color:var(--pf-accent);font:800 clamp(9rem,40vw,17rem)/.8 var(--pf-font-heading);letter-spacing:-.05em;white-space:nowrap;text-shadow:1px 1px 0 var(--bl-deep),2px 2px 0 var(--bl-deep),3px 3px 0 var(--bl-deep),4px 4px 0 var(--bl-deep),5px 5px 0 var(--bl-deep),6px 6px 0 var(--bl-deep),7px 7px 0 var(--bl-deep),8px 8px 0 var(--bl-deep),9px 9px 0 var(--bl-deep),10px 10px 0 var(--bl-deep),11px 11px 0 var(--bl-deep),12px 12px 0 var(--bl-deep),26px 34px 40px var(--bl-drop)}
${A} .bl-photo{width:clamp(112px,30vw,150px);padding:8px;border-radius:var(--pf-radius);${BLOCK};transform:perspective(700px) rotateY(14deg) rotateX(4deg)}
[dir="rtl"] ${A} .bl-photo{transform:perspective(700px) rotateY(-14deg) rotateX(4deg)}
${A} .bl-photo img{width:100%;aspect-ratio:1;border-radius:calc(var(--pf-radius) * .6);object-fit:cover}
${A} .bl-stats.pf-metrics{--pf-metric-value:clamp(1.9rem,1.5rem + 1.2vw,2.75rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:16px}
${A} .bl-stats .pf-metric{gap:4px;padding:18px 20px;border-radius:var(--pf-radius);${BLOCK}}
${A} .bl-stats .pf-metric:first-child{--bl-face:var(--pf-accent);--bl-side:var(--bl-deep);--bl-shine:rgb(255 255 255/.35)}
${A} .bl-stats .pf-metric:first-child :is(.pf-metric__value,.pf-metric__label){color:var(--pf-on-accent)}
${A} .bl-stats .pf-metric__value{color:var(--pf-text);font-weight:800;letter-spacing:-.04em}
${A} .bl-stats .pf-metric__label{color:var(--pf-muted);font-weight:500}
${A} .bl-hero[data-variant="photo-top"]{justify-items:center;text-align:center}
${A} .bl-hero[data-variant="photo-top"] :is(.pf-chips,.pf-btns){justify-content:center}
${A} .bl-hero[data-variant="photo-top"] :is(.bl-hero__name,.bl-stats){width:100%}
${A} .bl-hero[data-variant="photo-top"] .bl-stats{text-align:start}
${A} .bl-hero[data-variant="photo-top"] .bl-hero__copy{justify-items:center}
${A} .bl-hero[data-variant="photo-top"] .bl-photo{order:-1;width:132px;transform:perspective(700px) rotateX(10deg)}
${A} .bl-hero[data-variant="photo-top"] .bl-stage{width:100%}
${A} .bl-hero[data-variant="big-name"]{--bl-name-max:min(15rem,17vw)}
${A} .bl-hero[data-variant="big-name"] .bl-name{line-height:.86;letter-spacing:-.06em}

${A} .bl-lead{max-width:none;padding:clamp(26px,4.5vw,60px);border-radius:var(--pf-radius-lg);${BLOCK};font-size:clamp(1.1rem,1rem + .4vw,1.28rem);line-height:1.65}
${A} .bl-lead>*{max-width:62ch}
${A} .bl-lead>p:first-child:not(:only-child){max-width:28ch;font:700 clamp(1.5rem,1.15rem + 1.4vw,2.3rem)/1.18 var(--pf-font-heading);letter-spacing:-.03em}
${A} .bl-lead>p:first-child:not(:only-child) strong{font-weight:inherit}
${A} .pf-prose blockquote{border-inline-start-width:6px;font-style:normal}

${A} .bl-works{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,2.2vw,28px);margin:0;padding:0;list-style:none}
${A} .bl-works[data-variant="grid-3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
${A} .bl-work{display:grid;min-width:0;perspective:1400px}
${A} .bl-work__link{--bl-h:12px;display:grid;align-content:start;margin-bottom:var(--bl-h);padding:12px;border-radius:var(--pf-radius-lg);background:var(--pf-surface);color:inherit;text-decoration:none;${KEY}}
${A} .bl-work__link:is(:hover,:focus-visible){transform:translateY(6px) rotateX(3deg);--bl-press:.5;--bl-side:var(--bl-deep)}
${A} .bl-work__link:active{transform:translateY(10px);--bl-press:.85}
${A} .bl-work__cover{--pf-cover-ratio:16/10;border-radius:calc(var(--pf-radius-lg) * .6)}
${A} .bl-work__text{display:grid;align-content:start;gap:10px;min-width:0;padding:18px 10px 10px}
${A} .bl-work__row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
${A} .bl-work__title{font-size:clamp(1.25rem,1.1rem + .5vw,1.55rem);font-weight:700;line-height:1.15;letter-spacing:-.03em}
${A} .bl-key{--bl-h:4px;--bl-side:var(--bl-deep);--bl-shine:rgb(255 255 255/.35);display:grid;place-items:center;flex:none;width:36px;height:34px;margin-bottom:4px;border-radius:min(var(--pf-radius-sm),12px);background:var(--pf-accent);color:var(--pf-on-accent);${KEY}}
${A} .bl-key svg{width:16px;height:16px}
${A} .bl-work__link:is(:hover,:focus-visible) .bl-key{transform:translateY(3px);--bl-press:.75}
${A} .bl-work__summary{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.55}
${A} .bl-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .pf-work-metric{border-radius:var(--pf-radius-sm)}
${A} .bl-works[data-variant="grid-3"] .bl-work__cover{--pf-cover-ratio:4/3}
${A} .bl-works[data-variant="grid-3"] .bl-work__title{font-size:var(--pf-text-lg)}
${A} .bl-work--lead,${A} .bl-works[data-variant="featured-grid"]>.bl-work:last-child:nth-child(even),${A} .bl-works[data-variant="grid-2"]>.bl-work:last-child:nth-child(odd){grid-column:1/-1}
${A} .bl-work--lead .bl-work__title{font-size:clamp(1.7rem,1.2rem + 1.7vw,2.7rem);line-height:1.02;letter-spacing:-.045em}
${A} .bl-work--lead .bl-work__summary{font-size:var(--pf-text-md)}
${A} .bl-work--lead .bl-key{width:46px;height:42px}

${A} .bl-services{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:18px;margin:0;padding:0;list-style:none}
${A} .bl-services:not([data-variant="list"]):is(:has(>:nth-child(2):last-child),:has(>:nth-child(4):last-child)){grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
${A} .bl-services:not([data-variant="list"]) .pf-service{display:grid;align-content:start;gap:14px;padding:clamp(22px,2.4vw,30px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .pf-service__head{display:grid;justify-items:start;gap:12px}
${A} .pf-service h3{display:grid;justify-items:start;gap:20px;font-size:clamp(1.25rem,1.1rem + .45vw,1.5rem);font-weight:700;line-height:1.15;letter-spacing:-.03em}
${A} .pf-service h3 svg{width:52px;height:50px;margin-bottom:6px;padding:13px;border-radius:min(var(--pf-radius),16px);background:var(--pf-accent);color:var(--pf-on-accent);box-shadow:inset 0 1.5px 0 rgb(255 255 255/.35),0 6px 0 var(--bl-deep)}
${A} .pf-service__price{padding:4px 11px;border-radius:var(--pf-radius-sm);background:var(--pf-accent-soft);color:var(--pf-accent-text-soft);font-size:var(--pf-text-xs);font-weight:700}
${A} .pf-service__desc{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.6}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:36px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:700;text-decoration:none}
${A} .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
${A} .bl-services[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:14px}
${A} .bl-services[data-variant="list"] .pf-service{--bl-h:7px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 40px;padding:22px clamp(20px,2.6vw,32px);border-radius:var(--pf-radius);${BLOCK}}
${A} .bl-services[data-variant="list"] .pf-service>*{grid-column:1}
${A} .bl-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:1/span 2}
${A} .bl-services[data-variant="list"] .pf-service__head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
${A} .bl-services[data-variant="list"] .pf-service h3{display:flex;align-items:center;gap:16px}
${A} .bl-services[data-variant="list"] .pf-service h3 svg{width:40px;height:38px;padding:9px}
${A} .bl-services[data-variant="list"] .pf-service__desc{max-width:64ch}
${A} .bl-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:56px}

${A} .bl-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px;margin:0;padding:0;list-style:none}
${A} .bl-quotes .pf-quote{display:grid;align-content:space-between;gap:26px;min-width:0;padding:clamp(24px,2.6vw,34px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .bl-quotes blockquote{font:600 clamp(1.1rem,1rem + .4vw,1.3rem)/1.45 var(--pf-font-heading);letter-spacing:-.015em}
${A} .bl-quotes blockquote::before{content:"";display:block;width:34px;height:14px;margin-bottom:22px;background:linear-gradient(90deg,var(--pf-accent) 0 14px,transparent 14px 20px,var(--bl-spark) 20px)}
${A} .bl-quotes>.pf-quote:only-child{padding:clamp(28px,5vw,68px)}
${A} .bl-quotes>.pf-quote:only-child blockquote{max-width:32ch;font-size:clamp(1.5rem,1.1rem + 1.5vw,2.3rem);line-height:1.22;letter-spacing:-.035em}
${A} .bl-quotes[data-variant="carousel"]{display:flex;gap:18px;margin-inline:-8px calc((100% - 100vw) / 2);padding:8px 8px 34px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:8px;scrollbar-width:thin;scrollbar-color:var(--pf-border) transparent}
${A} .bl-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,620px);scroll-snap-align:start}
${A} .bl-quotes[data-variant="carousel"] blockquote{font-size:clamp(1.25rem,1.05rem + .8vw,1.6rem);line-height:1.35;letter-spacing:-.025em}
${A} .pf-avatar{border-radius:min(var(--pf-radius-sm),14px);box-shadow:0 4px 0 var(--bl-side)}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
${A} .pf-logos{gap:14px}
${A} .pf-logos li{--bl-h:7px;display:flex;flex:1 1 160px;align-items:center;justify-content:center;min-height:84px;padding:16px 20px;border-radius:var(--pf-radius);${BLOCK}}
@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="color"] li:has(img){--bl-face:rgb(255 255 255/.94);--bl-side:rgb(255 255 255/.5)}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="color"] li:has(img){--bl-face:rgb(255 255 255/.94);--bl-side:rgb(255 255 255/.5)}}
${A} .bl-sec .pf-cvlist{gap:0;padding:8px clamp(20px,3vw,40px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:24px;border-top:2px solid color-mix(in oklab,var(--pf-text) 8%,transparent)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem:first-child{border-top:0}
${A} .pf-cvitem__head{align-items:center;gap:8px 16px}
${A} .pf-cvitem__role{font:700 var(--pf-text-lg)/1.25 var(--pf-font-heading);letter-spacing:-.025em}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md)}
${A} .pf-cvitem__when{padding:3px 10px;border-radius:var(--pf-radius-sm);background:color-mix(in oklab,var(--pf-text) 6%,transparent);font-size:var(--pf-text-xs);font-variant-numeric:normal}
${A} .bl-sec .pf-cvlist[data-variant="timeline"]{gap:16px;padding:0;background:none;box-shadow:none}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{--bl-h:8px;margin-inline-start:0;padding:22px clamp(20px,2.8vw,32px);padding-inline-start:clamp(56px,6vw,76px);border:0;border-radius:var(--pf-radius);${BLOCK}}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:22px}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:clamp(20px,2.4vw,30px);top:26px;width:20px;height:18px;border:0;border-radius:min(var(--pf-radius-xs),5px);background:color-mix(in oklab,var(--pf-text) 16%,var(--pf-surface));box-shadow:0 4px 0 color-mix(in oklab,var(--pf-text) 34%,var(--pf-surface))}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{background:var(--pf-accent);box-shadow:0 4px 0 var(--bl-deep)}
${A} .bl-sec--skills .pf-tags{gap:12px 10px}
${A} .bl-sec--skills .pf-tags[data-variant="chips"] li,${A} .pf-skillgroup .pf-tags li{--bl-h:5px;margin-bottom:5px;padding:9px 16px;background:var(--pf-surface);font-weight:600;${KEY}}
${A} .bl-sec--skills .pf-tags[data-variant="chips"] li{--bl-h:6px;padding:12px 20px;font-size:var(--pf-text-md)}
${A} .bl-sec--skills .pf-tags li:hover{${PRESS}}
${A} .bl-sec--skills .pf-tags[data-variant="chips"] li:nth-child(5n + 1){--bl-side:var(--bl-deep);--bl-shine:rgb(255 255 255/.35);background:var(--pf-accent);color:var(--pf-on-accent)}
${A} .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px}
${A} .pf-skillgroup{align-content:start;gap:16px;padding:clamp(20px,2.4vw,28px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .pf-skillgroup b{font:700 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.025em}
${A} .pf-skillgroup .pf-tags li{background:color-mix(in oklab,var(--pf-bg) 70%,var(--pf-surface))}

${A} .bl-sec--profiles>.pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px;padding:clamp(24px,3vw,40px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .bl-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:36px 44px;padding:clamp(26px,4vw,52px)}
${A} .bl-extras .pf-extra__title{display:flex;align-items:center;gap:12px;margin-bottom:18px;font:700 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.025em}
${A} .bl-extras .pf-extra__title::before{content:"";flex:none;width:14px;height:12px;border-radius:min(var(--pf-radius-xs),3px);background:var(--pf-accent);box-shadow:0 4px 0 var(--bl-deep)}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:600}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.bl-name,.bl-headline,.pf-section__title,h3){letter-spacing:0}
${A} .bl-custom{display:grid;justify-items:start;gap:22px;padding:clamp(26px,4.5vw,60px)}
${A} .bl-custom>*{max-width:100%}
${A} .bl-custom .pf-prose{font-size:var(--pf-text-lg);line-height:1.6}
${A} .bl-custom__image{width:100%;border-radius:calc(var(--pf-radius-lg) * .7)}

${A} .bl-sec--contact{--bl-h:18px;--bl-side:var(--bl-deep);padding:clamp(26px,5vw,72px);border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .bl-sec--contact>*{--bl-h:10px;--bl-side:color-mix(in oklab,var(--pf-surface) 78%,var(--pf-text))}
${A} .bl-contact{display:grid;justify-items:start;gap:28px;min-width:0}
${A} .bl-contact>*{max-width:100%}
${A} .bl-cta{max-width:20ch;font:800 clamp(1.7rem,1.2rem + 1.9vw,2.9rem)/1.04 var(--pf-font-heading);letter-spacing:-.045em}
${A} .pf-contact-links{gap:12px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-loc{width:min(100%,460px);padding:12px;border:0;background:color-mix(in oklab,var(--pf-text) 5%,var(--pf-surface))}
${A} .pf-loc__map{border-radius:calc(var(--pf-radius) * .62)}
${A} .pf-loc__body{padding:4px 8px 8px}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border:0;background:color-mix(in oklab,var(--pf-text) 6%,var(--pf-surface));box-shadow:inset 0 3px 0 color-mix(in oklab,var(--pf-text) 11%,transparent)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){--bl-h:7px;border:0;background:var(--pf-surface);margin-bottom:var(--bl-h);${KEY}}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):is(:hover,:focus-visible){background:var(--pf-surface);${PRESS}}
${A} .pf-pdf .pf-btn{--bl-h:4px;min-height:40px}
${A} .pf-metrics[data-variant="kpi"] .pf-metric{--bl-h:7px;border:0;${BLOCK}}
${A} .pf-metric__value{font-weight:800;letter-spacing:-.04em}
${A} .pf-workpage{max-width:1040px;gap:clamp(32px,4vw,48px);padding-block:clamp(16px,3vw,32px) 24px}
${A} .pf-workpage__back{--bl-h:4px;border:0;background:var(--pf-surface);${KEY}}
${A} .pf-workpage__back:is(:hover,:focus-visible){background:var(--pf-surface);${PRESS}}
${A} .pf-detail__head{gap:18px}
${A} .pf-detail__title{font-size:clamp(2.5rem,1.5rem + 4.4vw,5.25rem);font-weight:800;line-height:.96;letter-spacing:-.055em}
${A} .pf-detail__hero{padding:12px;border-radius:var(--pf-radius-lg);${BLOCK}}
${A} .pf-detail__hero img{border-radius:calc(var(--pf-radius-lg) * .6)}
${A} .pf-workpage .pf-blocks>.pf-prose{max-width:none;padding:clamp(24px,4.5vw,56px);border-radius:var(--pf-radius-lg);${BLOCK};font-size:var(--pf-text-lg);line-height:1.7}
${A} .pf-workpage .pf-blocks>.pf-prose>*{max-width:64ch}
${A} .pf-workpage__more{border-top:0;padding-top:0}
${A} .pf-workpage__step{padding:22px 24px}
${A} .pf-foot{border-top:2px solid color-mix(in oklab,var(--pf-text) 9%,transparent)}
${A} .pf-badge{border:0;background:var(--pf-surface);box-shadow:0 3px 0 var(--bl-side)}

@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${A} .bl-head .bl-cube{animation:bl-roll linear both;animation-timeline:view();animation-range:entry 0% cover 34%}}}
@keyframes bl-roll{from{transform:translateX(-70px) rotateX(-24deg) rotateY(-32deg) rotateZ(-180deg)}}
@media (prefers-reduced-motion:reduce){${A} :is(.pf-btn,.bl-work__link,.bl-key,.pf-tags li,.pf-link,.pf-embed__open,.pf-workpage__step,.pf-workpage__back):is(:hover,:focus-visible,:active){transform:none;--bl-press:0}}
@media (min-width:961px){${A} .bl-stage{height:clamp(420px,42vw,560px)}${A} .bl-photo{width:clamp(150px,15vw,210px)}${A} .bl-hero[data-variant="photo-right"]{grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);grid-template-rows:1fr auto auto 1fr;grid-template-areas:". stage" "name stage" "copy stage" ". stage";column-gap:clamp(28px,4vw,64px)}${A} .bl-hero[data-variant="photo-right"][data-photo="true"]{grid-template-rows:1fr auto auto 1fr}${A} .bl-hero[data-variant="photo-right"] .bl-photo{grid-area:stage;align-self:end;justify-self:end;margin-inline-end:-8px}${A} .bl-hero[data-variant="photo-right"][data-photo="true"] .bl-stage{margin-bottom:96px}${A} .bl-hero[data-variant="big-name"]{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);grid-template-areas:"name name" "stage copy";column-gap:clamp(28px,4vw,64px)}${A} .bl-hero[data-variant="big-name"] .bl-photo{grid-area:stage;align-self:end;justify-self:start}${A} .bl-hero[data-variant="big-name"] .bl-hero__copy{align-content:end}${A} .bl-hero:not([data-variant="photo-top"]) .bl-hero__name{grid-area:name}${A} .bl-hero:not([data-variant="photo-top"]) .bl-hero__copy{grid-area:copy}${A} .bl-hero:not([data-variant="photo-top"]) .bl-stage{grid-area:stage}${A} .bl-hero:not([data-variant="photo-top"]) .bl-stats{grid-column:1/-1}${A} .bl-work--lead[data-image="true"] .bl-work__link{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:12px}${A} :is(.bl-work--lead,.bl-works[data-variant="featured-grid"]>.bl-work:last-child:nth-child(even)) .bl-work__text{align-content:end;padding:22px 18px 18px}${A} .bl-works[data-variant="featured-grid"]>.bl-work[data-image="true"]:last-child:nth-child(even) .bl-work__link{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}${A} .bl-works[data-variant="grid-2"]>.bl-work:last-child:nth-child(odd):not(:only-child) .bl-work__cover{--pf-cover-ratio:21/9}${A} .bl-contact:has(>.pf-loc,>.pf-form){grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:repeat(3,auto) 1fr;column-gap:clamp(32px,5vw,80px);row-gap:0}${A} .bl-contact:has(>.pf-loc,>.pf-form)>*{grid-column:1;margin-bottom:28px}${A} .bl-contact:has(>.pf-form)>.pf-form,${A} .bl-contact:not(:has(>.pf-form))>.pf-loc{grid-column:2;grid-row:1/-1;align-self:center;justify-self:stretch;width:100%;max-width:none;margin:0}}
@media (max-width:960px){${A} .bl-works[data-variant="grid-3"]{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .bl-hero:not([data-variant="photo-top"]) .bl-stage{order:1}${A} .bl-hero:not([data-variant="photo-top"]) .bl-photo{order:1;justify-self:end;margin-top:-84px}${A} .bl-hero:not([data-variant="photo-top"]) .bl-hero__copy{order:2}${A} .bl-stats{order:3}}
@media (max-width:760px){${A} .bl-main{gap:88px}${A} .bl-works,${A} .bl-works[data-variant="grid-3"]{grid-template-columns:minmax(0,1fr)}${A} .bl-works[data-variant="grid-3"] .bl-work__cover{--pf-cover-ratio:16/10}${A} .bl-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr)}${A} .bl-services[data-variant="list"] .pf-service__cta{grid-column:1;grid-row:auto}${A} .bl-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:0}${A} .bl-hero .pf-btns{width:100%}${A} .bl-hero .pf-btn{flex:1 1 auto}${A} .bl-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .pf-contact-links li{display:grid;gap:0}${A} .pf-logos li{flex-basis:calc(50% - 7px)}}
@media print{${A} :is(.bl-block,.bl-lead,.bl-work__link,.pf-service,.pf-quote,.pf-cvlist,.pf-skillgroup,.pf-tags li,.pf-metric,.bl-sec--contact,.bl-photo,.pf-btn,.pf-pdf,.pf-link){box-shadow:none;border:1px solid var(--pf-border)}${A} .bl-stage{display:none}${A} .bl-main{gap:48px}}
`;
