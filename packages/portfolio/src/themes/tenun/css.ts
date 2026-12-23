import { sceneCss } from "../../scenes/css";

/** Every Tenun rule is scoped under the theme's root. */
const A = '.pf[data-theme="tenun"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="tenun"]:not([data-nav])';

/** From the column's edge to the window's, on both sides. */
const WIDE = "calc((100% - 100vw) / 2)";
/** The threads of a cloth that is drawn, not woven by the scene: fine lines both ways over its colours. */
const THREADS =
	"repeating-linear-gradient(0deg,rgb(0 0 0/.3) 0 1px,transparent 1px 2.4px),repeating-linear-gradient(90deg,rgb(0 0 0/.16) 0 1px,transparent 1px 2.4px)";
/** A running stitch around a sewn label. */
const STITCH = "outline:1.5px dashed var(--tn-stitch);outline-offset:-9px";

/**
 * Tenun: a dark hall with one lit cloth in it. The cloth's five yarns (`--tn-ground` to `--tn-bright`) come from the
 * accent; the scene (`scenes/tenun.ts`) reads them, and the ribbons, tabs and lengths of cloth down the page share
 * them. On the cloth (`tn-sec--cloth`) the page's own colours change to cotton on the ground yarn.
 */
export const TENUN_CSS = `
${A}{--pf-max-width:1220px;--pf-radius:6px;--pf-radius-xs:2px;--pf-radius-sm:4px;--pf-radius-lg:10px;--pf-radius-ctl:6px;--tn-k:.6;--tn-ground:color-mix(in oklab,var(--pf-accent) 60%,oklch(.15 .025 20));--tn-cotton:color-mix(in oklab,var(--pf-accent) 5%,oklch(.94 .028 85));--tn-gold:color-mix(in oklab,var(--pf-accent) 7%,oklch(.79 .125 82));--tn-dark:color-mix(in oklab,var(--pf-accent) 13%,oklch(.19 .045 290));--tn-bright:color-mix(in oklab,var(--pf-accent) 80%,oklch(.74 .17 48));--tn-stitch:color-mix(in oklab,var(--tn-gold) 72%,transparent);--tn-line:color-mix(in oklab,var(--pf-text) 16%,transparent);--tn-shade:rgb(30 12 6/.22);overflow-x:clip;font-synthesis-weight:none}
@supports (color:light-dark(white,black)){${A}{--tn-shade:light-dark(rgb(40 18 8/.22),rgb(0 0 0/.6));--tn-stitch:light-dark(color-mix(in oklab,var(--pf-accent) 62%,transparent),color-mix(in oklab,var(--tn-gold) 72%,transparent))}}
${A} ::selection{background:var(--tn-gold);color:var(--tn-dark)}
${sceneCss(A, ".tn-cloth")}
${A} .tn-main{padding-block:0}
${A} .tn-main>*{min-width:0}
${A} .pf-section{scroll-margin-top:72px}
${A} .tn-yarn{position:absolute;width:0;height:0;overflow:hidden}
${A} :is(.tn-ribbon,.tn-edge,.tn-tab,.tn-fringe){display:block;overflow:hidden;pointer-events:none}
${A} :is(.tn-ribbon,.tn-edge,.tn-tab,.tn-fringe,.tn-cloth) svg{display:block}
${A} :is(.tn-ribbon,.tn-edge,.tn-tab)::after{content:"";position:absolute;inset:0;background:${THREADS}}

${A} .tn-mark{position:relative;display:block;flex:none;width:22px;height:22px;margin:2px;background:var(--tn-bright);box-shadow:inset 0 0 0 3px var(--tn-gold),inset 0 0 0 6px var(--tn-ground);rotate:45deg}
${A} .tn-brand{gap:14px;font:600 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.015em}
${N} .tn-top{position:relative;z-index:30}
${N} .tn-top .pf-nav{min-height:76px}
${A} .pf-nav__links{gap:6px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 12px;background:linear-gradient(var(--tn-gold),var(--tn-gold)) 12px calc(100% - 8px)/0 2px no-repeat;transition:background-size .3s,color .2s}
${A} .pf-nav__links a:not(.pf-btn):is(:hover,[aria-current]){background-size:calc(100% - 24px) 2px}
${A} .pf-head .pf-nav__links li:has(+.tn-navcta){display:none}
${A} .tn-navcta{margin-inline-start:10px}
${A} .tn-navcta .pf-btn{min-height:42px;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border-color:var(--tn-line);background:var(--pf-surface)}

${A} .pf-btn{min-height:50px;padding:0 1.5em;border:0;font-weight:600;transition:background-color .2s,color .2s,outline-offset .25s}
${A} .pf-btn--primary{outline:1.5px dashed color-mix(in oklab,var(--pf-on-accent) 60%,transparent);outline-offset:-6px}
${A} .pf-btn--secondary{outline:1.5px dashed color-mix(in oklab,var(--pf-text) 44%,transparent);outline-offset:-6px;background:color-mix(in oklab,var(--pf-text) 8%,transparent)}
${A} .pf-btn--secondary:hover{background:color-mix(in oklab,var(--pf-text) 15%,transparent)}
${A} .pf-btn:hover{outline-offset:-3px}
${A} .pf-btn:focus-visible{outline:2px solid var(--pf-accent-text);outline-offset:3px}
${A} .pf-btns{gap:12px}
${A} .pf-chip{padding:.4em .85em;border:1px solid var(--tn-line);background:color-mix(in oklab,var(--pf-surface) 86%,transparent)}
${A} .pf-tags li{padding:5px 11px;border-color:var(--tn-line);color:var(--pf-text)}

${A} .tn-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);row-gap:clamp(20px,2.4vw,34px);padding-block:0 clamp(24px,3vw,48px)}
${A} .tn-hero>*{min-width:0}
${A} .tn-hero[data-bg]:not([data-bg="plain"])::before{content:"";position:absolute;z-index:-2;inset-block:-76px 0;inset-inline:${WIDE};background:var(--pf-hero-bg)}
${A} .tn-scene{z-index:-1;inset-block:-20px 0;inset-inline:${WIDE}}
${A} .tn-loom{position:relative;grid-area:1/1;height:var(--tn-drop,clamp(270px,45svh,500px));margin-inline:${WIDE};margin-block-end:clamp(44px,5vw,66px)}
${A} .tn-bar{position:absolute;z-index:1;inset-block-start:-9px;inset-inline:0;height:16px;background:linear-gradient(color-mix(in oklab,var(--tn-gold) 26%,oklch(.22 .03 50)),color-mix(in oklab,var(--tn-gold) 78%,oklch(.6 .08 60)) 24%,color-mix(in oklab,var(--tn-gold) 34%,oklch(.3 .04 50)) 62%,oklch(.17 .02 40));box-shadow:0 7px 12px -2px rgb(0 0 0/.55)}
${A} .tn-cloth{position:absolute;inset:0;background:var(--tn-ground)}
${A} .tn-cloth::after{content:"";position:absolute;inset:0;background:linear-gradient(rgb(0 0 0/.6),transparent 44px),repeating-linear-gradient(91deg,rgb(0 0 0/.06) 0,rgb(0 0 0/.5) 46px,rgb(0 0 0/.1) 92px,rgb(255 255 255/.1) 118px,rgb(0 0 0/.06) 150px),radial-gradient(90% 120% at 36% 40%,transparent 30%,rgb(0 0 0/.5)),${THREADS}}
${A} .tn-cloth .tn-fringe{position:absolute;inset-block-start:calc(100% - 3px);inset-inline:0;height:64px;filter:brightness(.8)}
${A} .tn-hero__name{display:grid;gap:clamp(14px,1.6vw,22px);container-type:inline-size}
${A} .tn-name{padding-block:.02em .08em;font-size:max(2.75rem,min(var(--tn-name-max,6rem),calc(100cqi / (var(--name-word) * var(--tn-k)))));font-weight:600;line-height:.9;letter-spacing:-.045em}
${A} .tn-hero__copy{display:grid;gap:26px}
${A} .tn-hero__copy>*{min-width:0}
${A} .tn-hero__words{display:grid;gap:14px}
${A} .tn-hero__act{display:grid;align-content:start;justify-items:start;gap:16px}
${A} .tn-headline{font:600 clamp(1.3rem,1.05rem + 1vw,1.85rem)/1.22 var(--pf-font-heading);letter-spacing:-.018em}
${A} .tn-greeting{max-width:52ch;color:var(--pf-muted);font-size:clamp(1.05rem,1rem + .2vw,1.18rem);line-height:1.62}
${A} .tn-photo{position:relative;z-index:1;width:clamp(170px,24vw,300px)}
${A} .tn-photo__frame{display:block;padding:18px;border-radius:var(--pf-radius);background:var(--tn-cotton);outline:1.5px dashed color-mix(in oklab,var(--tn-ground) 70%,transparent);outline-offset:-9px;box-shadow:0 2px 3px rgb(0 0 0/.35),0 16px 30px -10px rgb(0 0 0/.65)}
${A} .tn-photo img{width:100%;aspect-ratio:4/5;border-radius:var(--pf-radius-xs);object-fit:cover}
${A} .tn-stats.pf-metrics{--pf-metric-value:clamp(2.2rem,1.5rem + 2.2vw,3.7rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:28px 0;margin-top:clamp(12px,2vw,28px)}
${A} .tn-stats .pf-metric{gap:6px;padding-inline:clamp(16px,2vw,28px);border-inline-start:2px solid var(--tn-gold)}
${A} .tn-stats .pf-metric__value{color:var(--pf-text);font-weight:600;letter-spacing:-.04em}
${A} .tn-stats .pf-metric__label{color:var(--pf-muted)}
${A} .tn-hero[data-variant="big-name"]{--tn-name-max:min(12.5rem,15vw)}
${A} .tn-hero[data-variant="big-name"] .tn-photo{grid-area:1/1;align-self:end;justify-self:end;margin-inline-end:clamp(0px,3vw,48px);margin-block-end:12px;rotate:2.2deg}
${A} .tn-hero[data-variant="photo-top"]{justify-items:center;text-align:center}
${A} .tn-hero[data-variant="photo-top"]>:is(.tn-loom,.tn-hero__name,.tn-hero__copy,.tn-stats){justify-self:stretch}
${A} .tn-hero[data-variant="photo-top"] .tn-photo{grid-area:1/1;align-self:end;width:clamp(160px,18vw,236px)}
${A} .tn-hero[data-variant="photo-top"] :is(.pf-chips,.pf-btns){justify-content:center}
${A} .tn-hero[data-variant="photo-top"] :is(.tn-hero__words,.tn-hero__act){justify-items:center}
${A} .tn-hero[data-variant="photo-top"] .tn-stats{text-align:start}
${A} .tn-hero[data-variant="photo-right"] .tn-photo{grid-area:1/1;align-self:end;justify-self:center}

${A} .tn-sec{position:relative;padding-block:clamp(56px,7vw,104px)}
${A} .pf-section.tn-sec{display:grid;gap:clamp(32px,4vw,60px)}
${A} .tn-sec>*{min-width:0}
${A} .tn-head{display:grid;grid-template-columns:minmax(0,auto) minmax(40px,1fr);align-items:center;gap:clamp(20px,3vw,44px)}
${A} .tn-title{font-size:clamp(2.2rem,1.4rem + 3.2vw,4.4rem);font-weight:600;line-height:1;letter-spacing:-.04em}
${A} .tn-ribbon{position:relative;height:28px;margin-inline-end:${WIDE.replace("100% - 100vw", "min(100vw, var(--pf-max-width) + 2 * var(--pf-gutter)) - 2 * var(--pf-gutter) - 100vw")};box-shadow:0 5px 10px -4px var(--tn-shade)}

${A} .tn-lead{max-width:none;font-size:clamp(1.1rem,1rem + .4vw,1.28rem);line-height:1.7}
${A} .tn-lead>*{max-width:62ch}
${A} .tn-lead>p:first-child:not(:only-child){max-width:30ch;font:600 clamp(1.6rem,1.15rem + 2vw,2.75rem)/1.2 var(--pf-font-heading);letter-spacing:-.028em}
${A} .tn-lead>p:first-child:not(:only-child) strong{font-weight:inherit}

${A} .tn-works{display:grid;margin:0;padding:0;list-style:none}
${A} .tn-work{position:relative;min-width:0}
${A} .tn-work__link{display:grid;gap:22px;color:inherit;text-decoration:none}
${A} .tn-work__picture{position:relative;display:block;min-width:0}
${A} .tn-work__cover{--pf-cover-ratio:4/3;border-radius:var(--pf-radius);box-shadow:0 20px 40px -22px var(--tn-shade)}
${A} .tn-work__cover img{transition:transform .7s cubic-bezier(.2,.7,.2,1)}
${A} .tn-work__link:is(:hover,:focus-visible) .tn-work__cover img{transform:scale(1.035)}
${A} .tn-tab{position:absolute;inset-block-start:34px;inset-inline-end:-15px;width:30px;height:48px;box-shadow:0 3px 7px rgb(0 0 0/.4);transition:translate .35s cubic-bezier(.3,1.4,.5,1)}
${A} .tn-work__link:is(:hover,:focus-visible) .tn-tab{translate:7px 0}
[dir="rtl"] ${A} .tn-work__link:is(:hover,:focus-visible) .tn-tab{translate:-7px 0}
${A} .tn-work__text{display:grid;align-content:start;justify-items:start;gap:12px;min-width:0}
${A} .tn-work__title{font-size:clamp(1.5rem,1.2rem + 1.1vw,2.1rem);font-weight:600;line-height:1.08;letter-spacing:-.028em}
${A} .tn-work__summary{max-width:54ch;color:var(--pf-muted);line-height:1.6}
${A} .tn-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .tn-go{display:grid;place-items:center;width:44px;height:44px;margin-top:6px;border-radius:var(--pf-radius);outline:1.5px dashed var(--tn-stitch);color:var(--pf-accent-text);transition:background-color .25s,color .25s}
${A} .tn-go svg{width:18px;height:18px}
${A} .tn-work__link:is(:hover,:focus-visible) .tn-go{background:var(--pf-accent);color:var(--pf-on-accent)}
${A} .tn-works[data-variant="featured-grid"]{gap:clamp(48px,6vw,72px)}
${A} .tn-works[data-variant="featured-grid"] .tn-work__title{font-size:clamp(1.8rem,1.2rem + 2.2vw,3.2rem);letter-spacing:-.036em}
${A} .tn-works[data-variant="featured-grid"] .tn-work__summary{font-size:var(--pf-text-lg);line-height:1.5}
${A} .tn-works[data-variant="grid-2"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(44px,5vw,72px) clamp(36px,4.4vw,64px)}
${A} .tn-works[data-variant="list"]>.tn-work{padding-block:28px;border-top:1.5px dashed var(--tn-stitch)}
${A} .tn-works[data-variant="list"]>.tn-work:last-child{border-bottom:1.5px dashed var(--tn-stitch)}
${A} .tn-works[data-variant="list"] .tn-work__link{grid-template-columns:minmax(0,1fr);align-items:center;gap:20px}

${A} .tn-services{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px;margin:0;padding:0;list-style:none}
${A} .tn-services:not([data-variant="list"]):is(:has(>:nth-child(2):last-child),:has(>:nth-child(4):last-child)){grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
${A} .tn-services:not([data-variant="list"]) .pf-service{display:grid;align-content:start;gap:14px;padding:clamp(30px,3vw,40px);border-radius:var(--pf-radius-lg);background:var(--pf-surface);${STITCH}}
${A} .pf-service__head{display:grid;justify-items:start;gap:12px}
${A} .pf-service h3{display:grid;justify-items:start;gap:26px;font-size:clamp(1.3rem,1.1rem + .6vw,1.65rem);font-weight:600;line-height:1.14;letter-spacing:-.02em}
${A} .pf-service h3 svg{width:40px;height:40px;margin:8px;padding:9px;background:var(--tn-ground);box-shadow:0 0 0 3px var(--tn-gold),0 0 0 7px var(--tn-ground);color:var(--tn-cotton)}
${A} .pf-service__price{color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:600}
${A} .pf-service__desc{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.62}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:36px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:600;text-decoration:none}
${A} .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
${A} .tn-services[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;border-bottom:1.5px dashed var(--tn-stitch)}
${A} .tn-services[data-variant="list"] .pf-service{display:grid;gap:8px 40px;padding-block:26px;border-top:1.5px dashed var(--tn-stitch)}
${A} .tn-services[data-variant="list"] .pf-service h3{display:flex;align-items:center;gap:18px}
${A} .tn-services[data-variant="list"] .pf-service__desc{max-width:62ch}

${A} .tn-sec--cloth{--pf-bg:var(--tn-ground);--pf-surface:color-mix(in oklab,var(--tn-ground) 82%,rgb(0 0 0));--pf-text:var(--tn-cotton);--pf-muted:color-mix(in oklab,var(--tn-cotton) 84%,var(--tn-ground));--pf-border:color-mix(in oklab,var(--tn-cotton) 30%,transparent);--pf-accent-text:var(--tn-gold);--tn-line:color-mix(in oklab,var(--tn-cotton) 30%,transparent);--tn-stitch:color-mix(in oklab,var(--tn-gold) 80%,transparent);isolation:isolate;margin-block-end:64px;padding-block:clamp(120px,11vw,168px) clamp(64px,8vw,120px);color:var(--pf-text)}
${A} .tn-sec--cloth::before{content:"";position:absolute;z-index:-2;inset-block:0;inset-inline:${WIDE};background:${THREADS},linear-gradient(90deg,rgb(0 0 0/.42),transparent 26% 62%,rgb(0 0 0/.46)),var(--tn-ground);box-shadow:0 26px 40px -18px var(--tn-shade)}
${A} .tn-sec--cloth>.tn-edge{position:absolute;inset-block-start:0;inset-inline:${WIDE};height:48px}
${A} .tn-sec--cloth>.tn-fringe{position:absolute;inset-block-start:calc(100% - 1px);inset-inline:${WIDE};height:64px}
${A} .tn-sec--cloth .tn-head{grid-template-columns:minmax(0,1fr)}
${A} .tn-figure{position:absolute;z-index:-1;inset-block-start:50%;inset-inline-end:-7vw;width:clamp(420px,58vw,860px);translate:0 -46%;opacity:.26;-webkit-mask:linear-gradient(to left,black 30%,transparent);mask:linear-gradient(to left,black 30%,transparent)}

${A} .tn-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:36px 26px;margin:0;padding:0;list-style:none}
${A} .tn-quotes .pf-quote{--pf-text:color-mix(in oklab,var(--tn-dark) 92%,rgb(0 0 0));--pf-muted:color-mix(in oklab,var(--tn-dark) 80%,var(--tn-cotton));--pf-accent-text:var(--pf-text);display:grid;align-content:space-between;gap:30px;min-width:0;padding:clamp(34px,3.2vw,46px);border-radius:var(--pf-radius);background:var(--tn-cotton);outline:1.5px dashed color-mix(in oklab,var(--tn-ground) 60%,transparent);outline-offset:-10px;box-shadow:0 2px 3px rgb(0 0 0/.3),0 18px 34px -14px rgb(0 0 0/.6);color:var(--pf-text);rotate:-.8deg;transition:rotate .5s cubic-bezier(.3,1.4,.5,1)}
${A} .tn-quotes .pf-quote:nth-child(even){rotate:.7deg;translate:0 16px}
${A} .tn-quotes .pf-quote:hover{rotate:0deg}
${A} .tn-quotes blockquote{font:600 clamp(1.15rem,1rem + .5vw,1.42rem)/1.42 var(--pf-font-heading);letter-spacing:-.012em}
${A} .tn-quotes>.pf-quote:only-child{padding:clamp(36px,5vw,72px);rotate:0deg}
${A} .tn-quotes>.pf-quote:only-child blockquote{max-width:34ch;font-size:clamp(1.5rem,1.1rem + 1.6vw,2.4rem);line-height:1.24;letter-spacing:-.024em}
${A} .tn-quotes[data-variant="carousel"]{display:flex;gap:26px;margin-inline:-12px ${WIDE};padding:16px 12px 36px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:12px;scrollbar-width:thin;scrollbar-color:var(--tn-gold) transparent}
${A} .tn-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,560px);translate:0 0;scroll-snap-align:start}
${A} .pf-avatar{border-radius:var(--pf-radius);background:var(--tn-ground);color:var(--tn-cotton)}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
${A} .pf-logos{gap:26px clamp(32px,5vw,72px)}
${A} .pf-cvlist{gap:0}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:26px;border-top:1.5px dashed var(--tn-stitch)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem:last-child{border-bottom:1.5px dashed var(--tn-stitch)}
${A} .pf-cvitem__role{font:600 clamp(1.2rem,1.05rem + .5vw,1.5rem)/1.2 var(--pf-font-heading);letter-spacing:-.018em}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md)}
${A} .pf-cvitem__when{font-size:var(--pf-text-xs);font-variant-numeric:normal}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{margin-inline-start:12px;padding-bottom:44px;padding-inline-start:clamp(34px,4vw,56px);border-inline-start:2px solid var(--tn-gold)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0;border-inline-start-color:transparent}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:-9px;top:6px;width:16px;height:16px;border:0;border-radius:1px;background:var(--tn-bright);box-shadow:inset 0 0 0 3px var(--tn-gold),0 0 0 5px var(--pf-bg);rotate:45deg}
${A} .tn-sec--skills .pf-tags[data-variant="chips"]{gap:12px}
${A} .tn-sec--skills .pf-tags[data-variant="chips"] li{padding:12px 20px;border:0;border-radius:var(--pf-radius);background:var(--pf-surface);outline:1.5px dashed var(--tn-stitch);outline-offset:-5px;font-size:var(--pf-text-md)}
${A} .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:36px 0}
${A} .pf-skillgroup{align-content:start;gap:16px;padding-inline:clamp(18px,2vw,28px);border-inline-start:2px solid var(--tn-gold)}
${A} .pf-skillgroup b{font:600 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.015em}

${A} .tn-sec--profiles .pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px}
${A} .tn-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:44px 48px}
${A} .tn-extras .pf-extra__title{margin-bottom:20px;font:600 clamp(1.4rem,1.2rem + .7vw,1.9rem)/1.1 var(--pf-font-heading);letter-spacing:-.024em}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:600}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.tn-name,.tn-headline,.pf-section__title,h3){letter-spacing:0}
${A} .tn-custom{display:grid;justify-items:start;gap:26px}
${A} .tn-custom>*{max-width:100%}
${A} .tn-custom .pf-prose{font-size:clamp(1.15rem,1rem + .6vw,1.4rem);line-height:1.6}
${A} .tn-custom__image{width:100%;border-radius:var(--pf-radius)}

${A} .tn-sec--contact{margin-block-end:0}
${A} .tn-contact{display:grid;justify-items:start;min-width:0}
${A} .tn-contact>*{max-width:100%;margin-bottom:30px}
${A} .tn-contact>:last-child{margin-bottom:0}
${A} .tn-cta{max-width:24ch;font:600 clamp(1.7rem,1.2rem + 2.1vw,3rem)/1.1 var(--pf-font-heading);letter-spacing:-.034em}
${A} .tn-sec--cloth .pf-btn--primary,${A} .tn-sec--cloth .pf-btn--primary:hover{background:var(--tn-cotton);outline-color:color-mix(in oklab,var(--tn-dark) 55%,transparent);color:var(--tn-dark)}
${A} .pf-contact-links{gap:12px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-contact-links a{text-decoration-color:var(--tn-stitch);text-underline-offset:4px}
${A} .pf-contact-links a:hover{text-decoration-color:currentColor}
${A} .pf-loc{width:min(100%,460px);padding:14px;border:0;border-radius:var(--pf-radius-lg);background:var(--pf-surface);box-shadow:0 18px 34px -14px rgb(0 0 0/.6)}
${A} .pf-loc__map{border-radius:var(--pf-radius-sm)}
${A} .pf-loc__body{padding:6px 8px 8px}
${A} .pf-loc .pf-chip{border:0;background:color-mix(in oklab,var(--pf-text) 14%,transparent);color:var(--pf-text)}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border-color:var(--pf-border);background:color-mix(in oklab,var(--pf-bg) 74%,rgb(0 0 0));color:var(--pf-text)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){border:0;background:var(--pf-surface);outline:1.5px dashed var(--tn-stitch);outline-offset:-7px}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):is(:hover,:focus-visible){background:color-mix(in oklab,var(--pf-text) 8%,var(--pf-surface))}
${A} .pf-metric__value{font-variant-numeric:normal;font-weight:600;letter-spacing:-.035em}
${A} li::marker{font-variant-numeric:normal}
${A} .pf-workpage{max-width:1040px;gap:clamp(34px,4.4vw,60px);padding-block:clamp(12px,2vw,24px) clamp(64px,7vw,104px)}
${A} .pf-workpage__back{border:1px solid var(--tn-line)}
${A} .pf-detail__head{gap:18px}
${A} .pf-detail__title{font-size:clamp(2.5rem,1.4rem + 4.6vw,5.4rem);font-weight:600;line-height:.98;letter-spacing:-.045em}
${A} .pf-detail__hero{border-radius:var(--pf-radius-lg)}
${A} .pf-workpage .pf-blocks>.pf-prose{font-size:var(--pf-text-lg);line-height:1.7}
${A} .pf-workpage__more{border-top:1.5px dashed var(--tn-stitch)}
${A} .pf-workpage__step{padding:24px 26px}
${A} .pf-foot{border:0;padding-block:clamp(110px,10vw,140px) var(--pf-space-6)}
${A} .tn-main:not(:has(.tn-sec--contact:last-child))+.pf-foot{padding-top:var(--pf-space-7)}

@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${A} .tn-ribbon{animation:tn-pull linear both;animation-timeline:view();animation-range:entry 0% cover 34%}${A} .tn-works[data-variant="featured-grid"]>.tn-work::before{animation:tn-pull linear both;animation-timeline:view();animation-range:entry 10% cover 46%}${A} .tn-works[data-variant="featured-grid"]>.tn-work:nth-child(even)::before{animation-name:tn-pull-back}}}
@keyframes tn-pull{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px)}}
@keyframes tn-pull-back{from{clip-path:inset(-20px -20px -20px 100%)}to{clip-path:inset(-20px)}}
@media (prefers-reduced-motion:reduce){${A} .tn-work__link:is(:hover,:focus-visible) .tn-tab{translate:none}}
@media (min-width:761px){${A} .tn-works[data-variant="list"] .tn-work[data-image="true"] .tn-work__link{grid-template-columns:clamp(180px,24vw,300px) minmax(0,1fr);gap:clamp(24px,4vw,56px)}${A} .tn-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr) auto;align-items:center}${A} .tn-services[data-variant="list"] .pf-service>*{grid-column:1}${A} .tn-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:1/span 2}}
@media (min-width:961px){${A} .tn-hero:not([data-variant="photo-top"]) .tn-hero__copy{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(40px,6vw,96px)}${A} .tn-hero[data-variant="photo-right"]{grid-template-columns:minmax(0,7fr) minmax(0,5fr);grid-template-rows:auto auto 1fr;column-gap:clamp(48px,6vw,96px)}${A} .tn-hero[data-variant="photo-right"] .tn-loom{--tn-drop:clamp(480px,68svh,680px);grid-area:1/2/4/3;margin-inline:0}${A} .tn-hero[data-variant="photo-right"] .tn-photo{grid-area:1/2/4/3;align-self:center;width:58%;margin-block-end:clamp(44px,5vw,66px)}${A} .tn-hero[data-variant="photo-right"] .tn-hero__name{grid-area:1/1;margin-top:clamp(28px,8vh,96px)}${A} .tn-hero[data-variant="photo-right"] .tn-hero__copy{grid-area:2/1;grid-template-columns:minmax(0,1fr)}${A} .tn-hero[data-variant="photo-right"] .tn-stats{grid-column:1/-1}${A} .tn-works[data-variant="featured-grid"]{--tn-turn:calc(var(--pf-radius-lg) * 9);gap:0}${A} .tn-works[data-variant="featured-grid"]>.tn-work{padding:clamp(52px,5.4vw,80px) clamp(24px,3vw,44px)}${A} .tn-works[data-variant="featured-grid"]>.tn-work+.tn-work{margin-top:-2px}${A} .tn-works[data-variant="featured-grid"]>.tn-work::before{content:"";position:absolute;inset-block:0;inset-inline:var(--tn-turn) 0;border:2px solid var(--tn-gold);border-inline-start:0;border-start-end-radius:calc(var(--pf-radius-lg) * 9);border-end-end-radius:calc(var(--pf-radius-lg) * 9);pointer-events:none}${A} .tn-works[data-variant="featured-grid"]>.tn-work:nth-child(even)::before{inset-inline:0 var(--tn-turn);border-inline:2px solid var(--tn-gold);border-inline-end:0;border-start-start-radius:calc(var(--pf-radius-lg) * 9);border-end-start-radius:calc(var(--pf-radius-lg) * 9);border-start-end-radius:0;border-end-end-radius:0}${A} .tn-works[data-variant="featured-grid"] .tn-work[data-image="true"] .tn-work__link{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:center;gap:clamp(40px,5vw,80px)}${A} .tn-works[data-variant="featured-grid"] .tn-work[data-image="true"]:nth-child(even) .tn-work__link{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}${A} .tn-works[data-variant="featured-grid"] .tn-work:nth-child(even) .tn-work__picture{order:1}${A} .tn-works[data-variant="featured-grid"] .tn-work:nth-child(even) .tn-tab{inset-inline:-15px auto}${A} .tn-works[data-variant="grid-2"]:has(>:nth-child(2))>.tn-work:nth-child(even){translate:0 72px}${A} .tn-works[data-variant="grid-2"]:has(>:nth-child(2))>.tn-work:last-child:nth-child(even){margin-bottom:72px}${A} .tn-contact:has(>.pf-loc,>.pf-form){grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);grid-template-rows:repeat(3,auto) 1fr;column-gap:clamp(32px,6vw,96px)}${A} .tn-contact:has(>.pf-loc,>.pf-form)>*{grid-column:1}${A} .tn-contact:has(>.pf-form)>.pf-form,${A} .tn-contact:not(:has(>.pf-form))>.pf-loc{grid-column:2;grid-row:1/-1;align-self:end;width:100%;max-width:none;margin:0}}
@media (max-width:760px){${A} .tn-figure{opacity:.17}${A} .tn-loom{--tn-drop:clamp(250px,42svh,400px)}${A} .tn-works[data-variant="grid-2"]{grid-template-columns:minmax(0,1fr)}${A} .tn-tab{inset-inline-end:-8px;width:24px}${A} .tn-quotes .pf-quote:nth-child(n){translate:0 0}${A} .tn-hero .pf-btns{width:100%}${A} .tn-hero .pf-btn{flex:1 1 auto}${A} .tn-hero__act{justify-items:stretch}${A} .tn-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .tn-hero[data-variant="big-name"] .tn-photo{width:min(44vw,190px)}${A} .tn-photo__frame{padding:13px;outline-offset:-7px}${A} .pf-contact-links li{display:grid;gap:0}}
@media print{${A} :is(.tn-loom,.tn-ribbon,.tn-edge,.tn-tab,.tn-fringe,.tn-figure),${A} .tn-sec--cloth::before{display:none}${A} .tn-sec{padding-block:24px}${A} .tn-hero .tn-photo{grid-area:auto;margin:0;rotate:0deg}${A} .tn-sec--cloth,${A} .tn-quotes .pf-quote{--pf-bg:inherit;--pf-surface:inherit;--pf-border:inherit;--pf-text:inherit;--pf-muted:inherit;--pf-accent-text:inherit;margin-block-end:0;background:none;box-shadow:none;color:inherit}${A} .tn-photo__frame{box-shadow:none}}
`;
