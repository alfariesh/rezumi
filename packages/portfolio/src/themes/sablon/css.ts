import { sceneCss } from "../../scenes/css";

/** Every Sablon rule is scoped under the theme's root. */
const A = '.pf[data-theme="sablon"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="sablon"]:not([data-nav])';

/** From the column's edge to the window's, on both sides. */
const WIDE = "calc((100% - 100vw) / 2)";
/** Titles: heavy, narrow capitals. */
const POSTER_TYPE = "font-family:var(--pf-font-heading);font-weight:900;text-transform:uppercase";
/** A plate of halftone dots in one ink. */
const dots = (ink: string) => `radial-gradient(circle,${ink} 43%,transparent 48%) 0 0/9px 9px`;

/** The featured works: the first one, and the last one when it would sit alone in its row. */
const WIDE_WORK = ".sb-work:is(:first-child,:last-child:nth-child(even))";

/**
 * Sablon: a screen-printed poster that goes on as a page. Two inks: the accent, and `--sb-key`, a deep one turned
 * away from it on the colour wheel (blue for a pink, green for a blue). Fields of either ink (`sb-field`) change the
 * page's own colours to what reads on them. The poster's paper stays paper in both modes.
 */
export const SABLON_CSS = `
${A}{--pf-max-width:1280px;--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px;--sb-k:.425;--sb-paper:oklch(.965 .011 95);--sb-key:color-mix(in oklch,var(--pf-accent) 22%,oklch(.4 .2 268));--sb-ink:var(--pf-text);--sb-edges:linear-gradient(to right,transparent,black 14% 86%,transparent),linear-gradient(black 66%,rgb(0 0 0/.5) 80%);--sb-line-color:color-mix(in oklab,var(--pf-text) 22%,transparent);overflow-x:clip;font-synthesis-weight:none}
${A}[data-font-pair="barlow"]{--sb-k:.52}
${A}[data-font-pair="archivo"]{--sb-k:.6}
${A}:is([data-font-pair="bricolage-onest"],[data-font-pair="space-inter"]){--sb-k:.7}
${A}[data-font-pair="unbounded-albert"]{--sb-k:.92}
@supports (color:oklch(from white l c h)){${A}{--sb-key:oklch(from var(--pf-accent) .4 max(.13,min(.21,c)) calc(h + 268))}}
@supports (color:light-dark(oklch(from white l c h),white)){${A}{--sb-ink:light-dark(var(--sb-key),oklch(from var(--sb-key) .82 .11 h))}}
${A} ::selection{background:var(--sb-key);color:var(--sb-paper)}
${sceneCss(A, ".sb-disc")}
${A} .sb-main{padding-block:0}
${A} .sb-main>*{min-width:0}
${A} .pf-section{scroll-margin-top:72px}
${A} .sb-plates{position:absolute;width:0;height:0;overflow:hidden}
${A} .sb-ink-accent{fill:var(--pf-accent)}
${A} .sb-ink-key{fill:var(--sb-key)}

${A} .sb-mark{position:relative;display:block;flex:none;width:30px;height:22px}
${A} .sb-mark::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:22px;border-radius:50%;background:var(--pf-accent)}
${A} .sb-mark::after{content:"";position:absolute;inset-block:0;inset-inline-end:0;width:22px;border-radius:50%;background:var(--sb-key);mix-blend-mode:multiply}
${A} .sb-brand{gap:12px;${POSTER_TYPE};font-size:1.6rem;line-height:1;letter-spacing:.005em}
${N} .sb-top{position:relative;z-index:30}
${N} .sb-top .pf-nav{min-height:68px}
${A} .pf-nav__links{gap:4px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 12px;transition:background-color .2s,color .2s}
${A} .pf-nav__links a:not(.pf-btn):is(:hover,[aria-current]){background:var(--sb-key);color:var(--sb-paper)}
${A} .pf-head .pf-nav__links li:has(+.sb-navcta){display:none}
${A} .sb-navcta{margin-inline-start:10px}
${A} .sb-navcta .pf-btn{min-height:42px;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border:2px solid var(--pf-text);background:transparent;font-weight:600}

${A} .pf-btn{min-height:54px;padding:0 1.35em;border:2px solid transparent;font:800 1.45rem/1 var(--pf-font-heading);letter-spacing:.015em;text-transform:uppercase;transition:background-color .2s,color .2s,border-color .2s}
${A} .pf-btn svg{width:.82em;height:.82em}
${A} .pf-btn--primary:hover{background:var(--sb-key);color:var(--sb-paper)}
${A} .pf-btn--secondary{border-color:currentColor;background:transparent;color:var(--pf-text)}
${A} .pf-btn--secondary:hover{border-color:var(--pf-text);background:var(--pf-text);color:var(--pf-bg)}
${A} .pf-btn:focus-visible{outline:3px solid var(--sb-ink);outline-offset:3px}
${A} .pf-btns{gap:12px}
${A} .pf-chip{padding:.35em .8em;border:1.5px solid var(--sb-line-color);background:transparent;font-weight:500}
${A} .pf-tags li{padding:5px 11px;border:1.5px solid var(--sb-line-color);color:var(--pf-text)}

${A} .sb-hero{position:relative}
${A} .sb-poster{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);row-gap:28px;min-height:clamp(600px,calc(100svh - 84px),940px);margin-inline:${WIDE};padding:clamp(26px,3.4vw,52px) max(var(--pf-gutter),calc((100vw - var(--pf-max-width)) / 2)) clamp(14px,1.6vw,24px);background:var(--pf-accent);color:var(--pf-text);overflow:hidden}
${A} .sb-poster>*{min-width:0}
${A} .sb-poster[data-bg]:not([data-bg="plain"]){background:var(--pf-hero-bg)}
${A} .sb-poster[data-bg="plain"],${A} .sb-field--accent{--pf-bg:var(--pf-accent);--pf-text:var(--pf-on-accent);--pf-muted:var(--pf-on-accent);--pf-accent-text:var(--pf-on-accent);--sb-ink:var(--pf-on-accent);--sb-line-color:color-mix(in oklab,var(--pf-on-accent) 46%,transparent);--pf-border:color-mix(in oklab,var(--pf-on-accent) 46%,transparent)}
${A} .sb-poster[data-bg="plain"] .pf-btn--primary,${A} .sb-field--accent .pf-btn--primary{background:var(--pf-on-accent);color:var(--pf-accent)}
${A} .sb-poster[data-bg="plain"] .pf-btn--primary:hover,${A} .sb-field--accent .pf-btn--primary:hover{background:var(--sb-key);color:var(--sb-paper)}
${A} .sb-poster[data-bg="plain"] .pf-chip--open::before{background:currentColor;box-shadow:none}
${A} .sb-scene{z-index:-1}
${A} .sb-print{position:absolute;inset-block-end:0;aspect-ratio:1/1.04;width:var(--sb-print);inset-inline-end:var(--sb-side)}
${A} .sb-disc-box{position:absolute;z-index:-2;inset:0;${POSTER_TYPE}}
${A} .sb-disc{position:absolute;inset:3% 5% auto;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle,transparent 50%,color-mix(in oklab,var(--pf-accent) 34%,transparent) 60%,var(--pf-accent) 70.4%),var(--sb-paper)}
${A} .sb-initials{color:var(--sb-key);font-size:min(26rem,48vw);line-height:1;letter-spacing:-.02em}
${A} .sb-photo{position:absolute;z-index:-2;inset:0;overflow:hidden;mix-blend-mode:multiply;animation:pf-scene .3s 1.4s both}
${A} .sb-photo::after{content:"";position:absolute;inset:0;background:var(--sb-key);mix-blend-mode:screen}
${A} .sb-photo__screen{position:absolute;inset:0;overflow:hidden;background:rgb(255 255 255);filter:contrast(9)}
${A} .sb-photo__screen::after{content:"";position:absolute;inset:-30%;background:radial-gradient(circle,rgb(70 70 70),rgb(214 214 214)) 0 0/7px 7px;mix-blend-mode:hard-light;opacity:.62;rotate:15deg}
${A} .sb-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;filter:grayscale(1) contrast(1.15) brightness(1.24);-webkit-mask:var(--sb-edges);mask:var(--sb-edges);-webkit-mask-composite:source-in;mask-composite:intersect}
@media screen{${A}:has(.pf-scene[data-on]) .sb-photo{animation:none;opacity:0}}
${A} .sb-register{position:absolute;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4;opacity:.8}
${A} .sb-register--start-top{inset:14px auto auto 14px}
${A} .sb-register--end-top{inset:14px 14px auto auto}
${A} .sb-register--start-bottom{inset:auto auto 14px 14px}
${A} .sb-register--end-bottom{inset:auto 14px 14px auto}
${A} .sb-patches{position:absolute;inset-block-start:14px;inset-inline-start:50%;display:flex;translate:-50% 0}
[dir="rtl"] ${A} .sb-patches{translate:50% 0}
${A} .sb-patches i{width:22px;height:12px}
${A} .sb-patch-accent{background:color-mix(in oklab,var(--pf-accent) 74%,rgb(0 0 0))}
${A} .sb-patch-key{background:var(--sb-key)}
${A} .sb-patch-both{background:color-mix(in oklab,var(--sb-key) 52%,rgb(0 0 0))}
${A} .sb-patch-half{background:radial-gradient(circle,var(--sb-key) 42%,transparent 50%) 0 0/4px 4px,var(--sb-paper)}
${A} .sb-patch-light{background:var(--sb-paper)}
${A} .sb-hero__copy{display:grid;align-content:start;justify-items:start;gap:18px;max-width:430px;padding-top:14px}
${A} .sb-headline{${POSTER_TYPE};font-weight:800;font-size:clamp(2rem,1.5rem + 1.7vw,3.1rem);line-height:.92;letter-spacing:-.003em;text-wrap:balance}
${A} .sb-greeting{max-width:40ch;font-size:clamp(1.02rem,.98rem + .2vw,1.14rem);font-weight:500;line-height:1.5}
${A} .sb-hero__copy .pf-btns{margin-top:6px}
${A} .sb-hero__name{align-self:end;container-type:inline-size}
${A} .sb-name{${POSTER_TYPE};margin-inline-start:-.03em;padding-block:.04em 0;font-size:min(var(--sb-name-max,24rem),calc(100cqi / (var(--sb-line) * var(--sb-k))));line-height:.8;letter-spacing:-.012em;text-shadow:.028em .022em 0 var(--sb-key);text-wrap:balance}
${A} .sb-hero[data-variant="big-name"]{--sb-print:min(calc((clamp(600px,100svh - 84px,940px)) * .955),56vw,890px);--sb-side:max(var(--pf-gutter),calc((100vw - var(--pf-max-width)) / 2 + 2vw))}
${A} .sb-hero:is([data-variant="photo-right"],[data-variant="photo-left"]){--sb-print:min(84svh,50vw,860px);--sb-side:max(0px,calc((100vw - var(--pf-max-width)) / 2 - 20px))}
${A} .sb-hero[data-variant="photo-left"] .sb-print{inset-inline:var(--sb-side) auto}
${A} .sb-stats.pf-metrics{--pf-metric-value:clamp(3.4rem,2.2rem + 4vw,6.2rem);position:relative;isolation:isolate;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:24px 32px;padding-block:clamp(26px,3vw,44px);color:var(--sb-paper)}
${A} .sb-stats::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE};background:var(--sb-key)}
${A} .sb-stats .pf-metric{gap:4px}
${A} .sb-stats .pf-metric__value{${POSTER_TYPE};color:var(--sb-paper);line-height:.84;letter-spacing:-.01em}
${A} .sb-stats .pf-metric__label{color:var(--sb-paper);font-weight:500}

${A} .sb-sec{position:relative;padding-block:clamp(64px,8vw,124px)}
${A} .pf-section.sb-sec{display:grid;gap:clamp(30px,4vw,60px)}
${A} .sb-sec>*{min-width:0}
${A} .sb-title{${POSTER_TYPE};margin-inline-start:-.02em;font-size:clamp(4rem,2.2rem + 8.4vw,10.5rem);line-height:.78;letter-spacing:-.012em;text-shadow:.034em .026em 0 var(--pf-accent)}
${A} .sb-field{isolation:isolate;margin-block:clamp(64px,7vw,96px)}
${A} .sb-field::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE}}
${A} .sb-field--key{--pf-bg:var(--sb-key);--pf-surface:color-mix(in oklab,var(--sb-key) 84%,rgb(0 0 0));--pf-text:var(--sb-paper);--pf-muted:color-mix(in oklab,var(--sb-paper) 90%,var(--sb-key));--pf-accent-text:var(--sb-paper);--sb-ink:var(--sb-paper);--sb-line-color:color-mix(in oklab,var(--sb-paper) 40%,transparent);--pf-border:color-mix(in oklab,var(--sb-paper) 40%,transparent);color:var(--pf-text)}
${A} .sb-field--key::before{background:var(--sb-key)}
${A} .sb-field--accent{color:var(--pf-text)}
${A} .sb-field--accent::before{background:var(--pf-accent)}
${A} .sb-field--accent .sb-title{text-shadow:.034em .026em 0 var(--sb-key)}
${A} .sb-fade{position:absolute;inset-inline:${WIDE};inset-block-end:calc(100% - 1px);width:100vw;height:63px}
${A} .sb-fade--end{inset-block:calc(100% - 1px) auto;scale:1 -1}

${A} .sb-lead{max-width:none;font-size:clamp(1.1rem,1rem + .4vw,1.3rem);line-height:1.62}
${A} .sb-lead>*{max-width:60ch}
${A} .sb-lead>p:first-child:not(:only-child){max-width:24ch;font:800 clamp(2.3rem,1.4rem + 3.7vw,5rem)/.96 var(--pf-font-heading);letter-spacing:-.008em}
${A} .sb-lead>p:first-child:not(:only-child) strong{font-weight:inherit;color:var(--sb-ink)}

${A} .sb-works{display:grid;margin:0;padding:0;list-style:none}
${A} .sb-work{position:relative;min-width:0}
${A} .sb-work__link{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:26px 20px;color:inherit;text-decoration:none}
${A} .sb-work__picture{position:relative;grid-column:1/-1;display:block;min-width:0;margin-block-end:14px;margin-inline-end:14px}
${A} .sb-work__picture::before{content:"";position:absolute;inset-block:16px -16px;inset-inline:16px -16px;background:${dots("var(--pf-accent)")};transition:translate .4s cubic-bezier(.2,.8,.2,1)}
${A} .sb-work:nth-child(even) .sb-work__picture::before{background:${dots("var(--sb-ink)")}}
${A} .sb-work__link:is(:hover,:focus-visible) .sb-work__picture::before{translate:-16px -16px}
[dir="rtl"] ${A} .sb-work__link:is(:hover,:focus-visible) .sb-work__picture::before{translate:16px -16px}
${A} .sb-work__cover{--pf-cover-ratio:4/3;position:relative;border-radius:var(--pf-radius);transition:translate .4s cubic-bezier(.2,.8,.2,1)}
${A} .sb-work__link:is(:hover,:focus-visible) .sb-work__cover{translate:6px 6px}
${A} .sb-work__text{display:grid;align-content:start;justify-items:start;gap:12px;min-width:0}
${A} .sb-work__title{${POSTER_TYPE};font-weight:900;font-size:clamp(2.3rem,1.7rem + 2vw,3.6rem);line-height:.88;letter-spacing:-.006em;text-wrap:balance}
${A} .sb-work__summary{max-width:52ch;color:var(--pf-muted);line-height:1.55}
${A} .sb-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .sb-go{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--pf-accent);color:var(--pf-on-accent);transition:background-color .25s,color .25s}
${A} .sb-go svg{width:22px;height:22px}
${A} .sb-work__link:is(:hover,:focus-visible) .sb-go{background:var(--sb-key);color:var(--sb-paper)}
${A} .sb-works:is([data-variant="featured-grid"],[data-variant="grid-2"]){grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(52px,6vw,96px) clamp(32px,4.6vw,68px)}
${A} .sb-works[data-variant="list"]{border-bottom:3px solid var(--pf-text)}
${A} .sb-works[data-variant="list"]>.sb-work{padding-block:26px;border-top:3px solid var(--pf-text)}
${A} .sb-works[data-variant="list"] .sb-work__link{align-items:center}

${A} .sb-services{display:grid;margin:0;padding:0;list-style:none}
${A} .pf-service__head{display:grid;justify-items:start;gap:10px}
${A} .pf-service h3{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;${POSTER_TYPE};font-size:clamp(2.4rem,1.7rem + 2.4vw,4.2rem);line-height:.86;letter-spacing:-.006em}
${A} .pf-service h3 svg{width:.8em;height:.8em}
${A} .pf-service__price{font-size:var(--pf-text-md);font-weight:600}
${A} .pf-service__desc{color:var(--pf-muted);line-height:1.58}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:44px;color:var(--pf-text);font-weight:600;text-underline-offset:5px;text-decoration:underline;text-decoration-thickness:2px}
${A} .pf-service__cta:hover{text-decoration-thickness:4px}
${A} .sb-services[data-variant="list"]{border-bottom:3px solid currentColor}
${A} .sb-services[data-variant="list"] .pf-service{display:grid;gap:12px clamp(28px,5vw,80px);padding-block:clamp(22px,2.4vw,34px);border-top:3px solid currentColor}
${A} .sb-services:not([data-variant="list"]){grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:3px;border-block:3px solid currentColor}
${A} .sb-services:not([data-variant="list"]) .pf-service{display:grid;align-content:start;gap:16px;padding:clamp(24px,2.6vw,36px) clamp(20px,2.4vw,32px) clamp(28px,3vw,40px) 0}

${A} .sb-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0;margin:0;padding:0;list-style:none}
${A} .sb-quotes .pf-quote{--pf-bg:var(--pf-accent);--pf-text:var(--pf-on-accent);--pf-muted:var(--pf-on-accent);--pf-accent-text:var(--pf-on-accent);display:grid;align-content:space-between;gap:40px;min-width:0;padding:clamp(28px,3vw,44px);background:var(--pf-bg);color:var(--pf-text)}
${A} .sb-quotes .pf-quote:nth-child(3n+2){--pf-bg:var(--sb-key);--pf-text:var(--sb-paper);--pf-muted:var(--sb-paper);--pf-accent-text:var(--sb-paper)}
${A} .sb-quotes .pf-quote:nth-child(3n){--pf-bg:var(--pf-accent-soft);--pf-text:inherit;--pf-muted:inherit;--pf-accent-text:inherit}
${A} .sb-quotes blockquote{font:800 clamp(1.75rem,1.35rem + 1.3vw,2.6rem)/1 var(--pf-font-heading);letter-spacing:-.004em}
${A} .sb-quotes>.pf-quote:only-child{padding:clamp(36px,6vw,88px)}
${A} .sb-quotes>.pf-quote:only-child blockquote{max-width:22ch;font-size:clamp(2.6rem,1.6rem + 4vw,5.4rem);line-height:.94}
${A} .sb-quotes[data-variant="carousel"]{display:flex;margin-inline-end:${WIDE};overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:var(--sb-ink) transparent}
${A} .sb-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,560px);scroll-snap-align:start}
${A} .pf-avatar{border-radius:50%;background:var(--sb-paper);color:var(--sb-key)}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.7}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.7}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-sm);background:rgb(255 255 255/.92)}}
${A} .pf-logos{gap:26px clamp(32px,5vw,72px)}
${A} .pf-cvlist{gap:0}
${A} .pf-cvlist:not([data-variant="timeline"]){border-bottom:3px solid var(--pf-text)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:26px;border-top:3px solid var(--pf-text)}
${A} .pf-cvitem__role{font:800 clamp(1.8rem,1.45rem + 1.1vw,2.5rem)/.94 var(--pf-font-heading);letter-spacing:-.004em}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-xl)}
${A} .pf-cvitem__when{font:800 1.45rem/1 var(--pf-font-heading);font-variant-numeric:normal;color:var(--sb-ink)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{margin-inline-start:14px;padding-bottom:44px;padding-inline-start:clamp(36px,4vw,60px);border-inline-start:3px solid var(--pf-text)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0;border-inline-start-color:transparent}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:-15px;top:0;width:27px;height:27px;border:0;border-radius:50%;background:var(--pf-accent);box-shadow:none}
${A} .sb-sec--skills .pf-tags[data-variant="chips"]{gap:0 .34em;font:900 clamp(2.6rem,1.6rem + 4.2vw,6rem)/.92 var(--pf-font-heading);letter-spacing:-.008em;text-transform:uppercase}
${A} .sb-sec--skills .pf-tags[data-variant="chips"] li{display:flex;align-items:center;gap:.34em;padding:0;border:0;background:none;font-size:inherit;line-height:inherit}
${A} .sb-sec--skills .pf-tags[data-variant="chips"] li:nth-child(even){color:var(--sb-ink)}
${A} .sb-sec--skills .pf-tags[data-variant="chips"] li:not(:last-child)::after{content:"";flex:none;width:.3em;height:.3em;border-radius:50%;background:var(--pf-accent)}
${A} .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:36px clamp(28px,4vw,56px)}
${A} .pf-skillgroup{align-content:start;gap:16px;padding-top:18px;border-top:3px solid var(--pf-text)}
${A} .pf-skillgroup b{font:800 2rem/.94 var(--pf-font-heading);text-transform:uppercase}

${A} .sb-sec--profiles .pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px}
${A} .sb-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:44px 48px}
${A} .sb-extras .pf-extra__title{margin-bottom:20px;padding-top:18px;border-top:3px solid var(--pf-text);${POSTER_TYPE};font-weight:800;font-size:clamp(2rem,1.6rem + 1.2vw,2.8rem);line-height:.92}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:600}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.sb-name,.sb-headline,.pf-section__title,h3){letter-spacing:0;line-height:1.1}
${A} .sb-custom{display:grid;justify-items:start;gap:26px}
${A} .sb-custom>*{max-width:100%}
${A} .sb-custom .pf-prose{font-size:clamp(1.15rem,1rem + .6vw,1.4rem);line-height:1.56}
${A} .sb-custom__image{width:100%;border-radius:var(--pf-radius)}

${A} .sb-sec--contact{margin-block-end:0}
${A} .sb-contact{display:grid;justify-items:start;min-width:0}
${A} .sb-contact>*{max-width:100%;margin-bottom:30px}
${A} .sb-contact>:last-child{margin-bottom:0}
${A} .sb-cta{max-width:20ch;font:800 clamp(2.3rem,1.5rem + 3.2vw,4.6rem)/.94 var(--pf-font-heading);letter-spacing:-.008em}
${A} .pf-contact-links{gap:10px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-contact-links a{font-weight:600;text-decoration-thickness:2px;text-underline-offset:5px}
${A} .pf-loc{width:min(100%,480px);padding:0;border:0;border-radius:var(--pf-radius);background:var(--sb-key);color:var(--sb-paper);overflow:hidden}
${A} .pf-loc,${A} .pf-form{--pf-text:var(--sb-paper);--pf-muted:var(--sb-paper);--pf-accent-text:var(--sb-paper)}
${A} .pf-loc__map{border-radius:0}
${A} .pf-loc__body{padding:18px 20px 20px}
${A} .pf-loc .pf-chip{border-color:color-mix(in oklab,var(--sb-paper) 46%,transparent);color:var(--sb-paper)}
${A} .pf-form{padding:clamp(22px,2.6vw,34px);background:var(--sb-key);color:var(--sb-paper)}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border:2px solid var(--sb-paper);background:transparent;color:var(--sb-paper)}
${A} .sb-field--accent .pf-form .pf-btn--primary{background:var(--sb-paper);color:var(--sb-key)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){border:3px solid var(--pf-text);background:transparent}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):is(:hover,:focus-visible){background:color-mix(in oklab,var(--pf-text) 8%,transparent)}
${A} .pf-metric__value{font-variant-numeric:normal;font-weight:900;line-height:.86;letter-spacing:-.006em}
${A} li::marker{font-variant-numeric:normal}
${A} .pf-workpage{max-width:1080px;gap:clamp(34px,4.4vw,60px);padding-block:clamp(12px,2vw,24px) clamp(64px,7vw,104px)}
${A} .pf-workpage__back{border:2px solid var(--pf-text)}
${A} .pf-detail__head{gap:18px}
${A} .pf-detail__title{${POSTER_TYPE};font-size:clamp(3.6rem,1.6rem + 8vw,9.4rem);line-height:.8;letter-spacing:-.012em;text-shadow:.034em .026em 0 var(--pf-accent);text-wrap:balance}
${A} .pf-detail__hero{border-radius:var(--pf-radius)}
${A} .pf-workpage .pf-prose :is(h2,h3){${POSTER_TYPE};font-weight:800;font-size:2.3rem;line-height:.94}
${A} .pf-workpage .pf-blocks>.pf-prose{font-size:var(--pf-text-lg);line-height:1.66}
${A} .pf-workpage__more{border-top:3px solid var(--pf-text)}
${A} .pf-workpage__step{padding:24px 26px}
${A} .pf-foot{border:0;padding-block:var(--pf-space-6)}

@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${A} .sb-title{animation:sb-register linear both;animation-timeline:view();animation-range:entry 0% cover 42%}${A} .sb-field--accent .sb-title{animation-name:sb-register-key}}}
@keyframes sb-register{from{text-shadow:.34em .08em 0 var(--pf-accent)}to{text-shadow:.034em .026em 0 var(--pf-accent)}}
@keyframes sb-register-key{from{text-shadow:.34em .08em 0 var(--sb-key)}to{text-shadow:.034em .026em 0 var(--sb-key)}}
@media (prefers-reduced-motion:reduce){${A} .sb-work__link:is(:hover,:focus-visible) :is(.sb-work__cover,.sb-work__picture::before){translate:none}}
@media (min-width:761px){${A} .sb-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}${A} .sb-services[data-variant="list"] .pf-service__head{grid-row:1/span 2}${A} .sb-services[data-variant="list"] .pf-service>:not(.pf-service__head){grid-column:2}${A} .sb-works[data-variant="list"] .sb-work[data-image="true"] .sb-work__link{grid-template-columns:clamp(180px,22vw,280px) minmax(0,1fr) auto;gap:clamp(24px,4vw,56px)}${A} .sb-works[data-variant="list"] .sb-work__picture{grid-column:1;margin-block-end:0}}
@media (min-width:961px){${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK}{grid-column:1/-1}${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK} .sb-work__cover{--pf-cover-ratio:2/1}${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK} .sb-work__title{font-size:clamp(3.4rem,2rem + 5vw,7rem);line-height:.8}${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK} .sb-work__text{grid-template:auto 1fr/minmax(0,7fr) minmax(0,5fr);column-gap:clamp(32px,5vw,80px)}${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK} .sb-work__title{grid-row:1/span 2}${A} .sb-works[data-variant="featured-grid"]>${WIDE_WORK} .sb-work__text>:not(.sb-work__title){grid-column:2}${A} .sb-hero:not([data-variant="big-name"]) .sb-poster{grid-template-rows:1fr auto auto 1fr;align-items:center}${A} .sb-hero:not([data-variant="big-name"]) :is(.sb-hero__name,.sb-hero__copy){width:44%}${A} .sb-hero[data-variant="photo-left"] :is(.sb-hero__name,.sb-hero__copy){justify-self:end}${A} .sb-hero:not([data-variant="big-name"]) .sb-hero__name{grid-row:2;align-self:auto}${A} .sb-hero:not([data-variant="big-name"]) .sb-hero__copy{grid-row:3;padding-top:0}${A} .sb-hero:not([data-variant="big-name"]) .sb-hero__copy{max-width:none}${A} .sb-hero:not([data-variant="big-name"]) .sb-name{--sb-name-max:min(15rem,24vh);font-size:min(var(--sb-name-max),calc(100cqi / (var(--sb-word) * var(--sb-k) * 1.17)))}${A} .sb-contact:has(>.pf-loc,>.pf-form){grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);grid-template-rows:repeat(3,auto) 1fr;column-gap:clamp(32px,6vw,96px)}${A} .sb-contact:has(>.pf-loc,>.pf-form)>*{grid-column:1}${A} .sb-contact:has(>.pf-form)>.pf-form,${A} .sb-contact:not(:has(>.pf-form))>.pf-loc{grid-column:2;grid-row:1/-1;align-self:end;width:100%;max-width:none;margin:0}}
@media (max-width:960px){${A} .sb-poster{row-gap:0}${A}{--sb-edges:linear-gradient(to right,transparent,black 14% 86%,transparent),linear-gradient(black 66%,transparent 96%)}${A} .sb-poster{min-height:0;padding-top:44px}${A} .sb-hero[data-variant]{--sb-print:min(100%,620px)}${A} .sb-hero[data-variant] .sb-print{position:relative;grid-row:1;inset:auto;justify-self:center;margin-block-end:-20%}${A} .sb-hero__name{grid-row:2}${A} .sb-hero__copy{grid-row:3;max-width:none;padding-block:22px 34px}${A} .sb-name{font-size:min(16rem,calc(100cqi / (var(--sb-word) * var(--sb-k) * 1.17)))}}
@media (max-width:760px){${A} .sb-works:is([data-variant="featured-grid"],[data-variant="grid-2"]){grid-template-columns:minmax(0,1fr)}${A} .sb-hero .pf-btns{width:100%}${A} .sb-hero .pf-btn{flex:1 1 auto}${A} .sb-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .pf-contact-links li{display:grid;gap:0}}
@media print{${A} :is(.sb-fade,.sb-register,.sb-patches,.sb-disc-box),${A} .sb-field::before,${A} .sb-stats::before,${A} .sb-work__picture::before{display:none}${A} .sb-poster{display:block;min-height:0;background:none}${A} .sb-print{position:static;width:200px}${A} .sb-photo{position:static;height:200px;mix-blend-mode:normal;animation:none}${A} .sb-photo::after,${A} .sb-photo__screen::after{display:none}${A} .sb-photo__screen,${A} .sb-photo img{filter:none}${A} .sb-sec{padding-block:24px}${A} .sb-poster[data-bg],${A} .sb-field,${A} .sb-quotes .pf-quote:nth-child(n),${A} .pf-loc{--pf-bg:inherit;--pf-surface:inherit;--pf-border:inherit;--pf-text:inherit;--pf-muted:inherit;--pf-accent-text:inherit;margin-block:0;background:none;color:inherit}${A} .sb-stats,${A} .sb-stats :is(.pf-metric__value,.pf-metric__label){color:inherit}${A} :is(.sb-name,.sb-title){text-shadow:none}}
`;
