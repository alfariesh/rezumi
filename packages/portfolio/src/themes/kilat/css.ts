import { ILLUSTRATED_CSS, logosOnDark } from "../illustrated-css";

/** Every Kilat rule is scoped under the theme's root. */
const A = '.pf[data-theme="kilat"]';
/** From the column's edge to the window's, on both sides. */
const WIDE = "calc((100% - 100vw) / 2)";
/** Titles: heavy, narrow, leaning capitals. */
const TITLE_TYPE =
	"font-family:var(--pf-font-heading);font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:-.01em";

/** Page colours for what is drawn over a night painting, in either mode. */
const NIGHT =
	"color:#f4f2ed;color-scheme:dark;--pf-bg:#0b0d11;--pf-surface:#171b22;--pf-text:#f4f2ed;--pf-muted:#c3c6cd;--pf-border:rgb(244 242 237/.3);--pf-accent-text:var(--pf-accent-text-dark);--pf-positive:var(--pf-positive-dark);--pf-negative:var(--pf-negative-dark)";

/** A tile of slanted rain. */
const RAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='340' fill='none' stroke='%23dbe8ff' stroke-linecap='round'%3E%3Cpath stroke-opacity='.34' d='M40 10l-11 58M150 60l-13 70M232 6l-9 48M92 150l-14 74M206 190l-12 64M22 236l-10 54M130 270l-11 58'/%3E%3Cpath stroke-opacity='.18' d='M70 70l-7 38M190 110l-8 42M118 20l-6 32M50 180l-7 36M244 128l-7 38M168 288l-7 38'/%3E%3C/svg%3E")`;

/** Speed lines that rush at the middle of a frame. */
const RUSH =
	"repeating-conic-gradient(from 3deg at 50% 50%,currentColor 0 .7deg,transparent .9deg 3.1deg,currentColor 3.3deg 4.6deg,transparent 4.8deg 9deg)";

/**
 * Kilat ("lightning"): a rain-soaked city at night, or the pale morning after it in light mode, behind a name set like
 * a film title. Frames lean: the photo is a slanted cut, the works are comic panels with slanted gutters.
 */
export const KILAT_CSS =
	ILLUSTRATED_CSS +
	`
${A}{--pf-max-width:1240px;--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px;--kl-k:.7;--kl-t:calc(.52 / var(--kl-k));--kl-lean:clamp(18px,3vw,44px);overflow-x:clip}
${A}[data-font-pair="barlow"]{--kl-k:.52}
${A}[data-font-pair="sofia-instrument"]{--kl-k:.46}
${A}[data-font-pair="archivo"]{--kl-k:.8}
${A} .art-main{padding-block:0 clamp(24px,4vw,56px)}
${A} .kl-brand{${TITLE_TYPE};font-size:1.55rem;line-height:1}
${A} .kl-brand::before{content:"";flex:none;width:13px;height:24px;background:var(--pf-accent);clip-path:polygon(62% 0,0 56%,44% 56%,26% 100%,100% 38%,54% 38%)}
${A}:not([data-nav]) .kl-nav{position:relative;z-index:5}
${A}:not([data-nav]) .kl-nav .pf-nav{min-height:72px}
${A}:not([data-nav]) .kl-nav .pf-nav__links a{font-weight:600}
${A}:not([data-nav]) .kl-nav .pf-nav__links a:is(:hover,[aria-current]){box-shadow:0 6px 0 -3px var(--pf-accent)}
${A}:not([data-nav]) .kl-nav--night{margin-bottom:-72px}
${A}:not([data-nav]) .kl-nav--night :is(.pf-nav__brand,.pf-nav__links a,.pf-menu>summary){color:#f4f2ed}
${A}:not([data-nav]) .kl-nav--night .pf-menu>summary{border-color:rgb(244 242 237/.5)}

${A} .kl-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);align-content:end;gap:32px;min-height:min(880px,96svh);padding-block:130px 92px}
${A} .kl-hero[data-bg="plain"]{${NIGHT}}
${A} .kl-hero[data-bg]:not([data-bg="plain"]){min-height:0;margin-top:12px;padding:clamp(28px,5vw,72px);border-radius:var(--pf-radius);background:var(--pf-hero-bg)}
${A} .kl-scene{position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE};overflow:hidden;background:#0b0d11;clip-path:polygon(0 0,100% 0,100% calc(100% - 5vw),0 100%)}
${A} .kl-city{position:absolute;inset:0;width:100%;max-width:none;height:100%;object-fit:cover;object-position:64% 30%}
${A} .kl-scene::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgb(7 9 13/.93),rgb(7 9 13/.74) 34%,rgb(7 9 13/.12) 66%,transparent),linear-gradient(rgb(7 9 13/.72),transparent 20%,transparent 62%,rgb(7 9 13/.7))}
[dir="rtl"] ${A} .kl-scene::after{background:linear-gradient(270deg,rgb(7 9 13/.95),rgb(7 9 13/.8) 38%,rgb(7 9 13/.25) 70%,transparent),linear-gradient(rgb(7 9 13/.72),transparent 20%,transparent 62%,rgb(7 9 13/.7))}
${A} .kl-glow{position:absolute;inset:0;background:radial-gradient(46% 52% at 73% 22%,rgb(176 208 255/.5),transparent 70%);opacity:.25;mix-blend-mode:screen}
${A} .kl-rain{display:none;position:absolute;inset:-340px 0 0 -60px;background:${RAIN}}
:root[data-pf-scheme="dark"] ${A}{--kl-dip:.14;--kl-fall:330px}
:root[data-pf-scheme="dark"] ${A} .kl-rain{display:block}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A}{--kl-dip:.14;--kl-fall:330px}:root[data-pf-scheme="auto"] ${A} .kl-rain{display:block}}
@media screen and (prefers-reduced-motion:no-preference){
${A} .kl-rain{animation:kl-rain .9s linear infinite}
${A} .kl-glow{animation:kl-glow 11s ease-in-out infinite}
}
@keyframes kl-rain{to{transform:translate3d(-65px,340px,0)}}
@keyframes kl-glow{0%,58%,100%{opacity:.2}72%{opacity:1}84%{opacity:.45}}

${A} .kl-hero .art-copy{position:relative;z-index:1;gap:18px;width:100%;max-width:860px;container-type:inline-size}
${A} .kl-hero .art-name{${TITLE_TYPE};font-size:min(calc(clamp(4rem,11.5vw,10.5rem) * var(--kl-t)),calc(100cqi / (var(--name-word) * var(--kl-k))));line-height:.84;letter-spacing:-.02em;text-wrap:balance}
${A} .kl-hero .art-role{display:inline-block;padding:.32em 1.1em .36em .7em;background:var(--pf-accent);color:var(--pf-on-accent);clip-path:polygon(0 0,100% 0,calc(100% - .7em) 100%,0 100%);font:700 clamp(1.15rem,1.9vw,1.55rem)/1.2 var(--pf-font-heading);text-transform:uppercase;letter-spacing:.02em}
[dir="rtl"] ${A} .kl-hero .art-role{padding:.32em .7em .36em 1.1em;clip-path:polygon(0 0,100% 0,100% 100%,.7em 100%)}
${A} .kl-hero .art-greeting{color:var(--pf-text);font-size:1.12rem;line-height:1.6;max-width:46ch}
${A} .kl-shard{position:relative;justify-self:start;width:min(64vw,260px);aspect-ratio:4/5;margin-bottom:-40px}
${A} .kl-shard::before{content:"";position:absolute;inset:0;translate:-16px 14px;background:var(--pf-accent);clip-path:polygon(22% 0,100% 0,78% 100%,0 100%)}
${A} .kl-shard img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:polygon(22% 0,100% 0,78% 100%,0 100%);filter:grayscale(1) contrast(1.22) brightness(1.04)}
@media(min-width:860px){
${A} .kl-hero:has(.kl-shard){grid-template-columns:minmax(0,1fr) clamp(240px,25vw,350px);align-items:end;gap:3%}
${A} .kl-hero .kl-shard{width:100%;margin-bottom:-56px}
${A} .kl-hero[data-variant="photo-left"]:has(.kl-shard){grid-template-columns:clamp(240px,25vw,350px) minmax(0,1fr)}
${A} .kl-hero[data-variant="photo-left"] .kl-shard{order:-1}
${A} .kl-hero[data-variant="photo-left"]:has(.kl-shard) .kl-scene::after{background:linear-gradient(rgb(7 9 13/.76),rgb(7 9 13/.3) 14%,rgb(7 9 13/.76) 38%,rgb(7 9 13/.88))}
}
@media(max-width:859px){
${A} .kl-hero[data-bg="plain"]{min-height:0;padding-block:min(48vw,230px) 74px}
${A} .kl-hero .art-name{font-size:min(23vw,calc(100cqi / (var(--name-word) * var(--kl-k))))}
${A} .kl-city{object-position:76% 0;height:auto;aspect-ratio:3/4}
${A} .kl-scene::after{background:linear-gradient(rgb(7 9 13/.78),rgb(7 9 13/var(--kl-dip,.36)) 110px,rgb(7 9 13/.72) var(--kl-fall,230px),#07090d 118vw)}
${A} .kl-shard{justify-self:end}
${A} .art-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
}

${A} .art-stats.pf-metrics{margin-top:clamp(56px,6vw,84px);padding:0;border:0;gap:28px}
${A} .art-stats .pf-metric{padding-inline-start:18px;border-inline-start:5px solid var(--pf-accent)}
${A} .art-stats .pf-metric__value{font-size:clamp(3rem,5.4vw,4.6rem);font-weight:800;font-style:italic;line-height:.9;color:var(--pf-text)}
${A} .art-section{margin-top:clamp(72px,9vw,128px);gap:clamp(24px,3vw,40px)}
${A} .art-section .pf-section__title{${TITLE_TYPE};font-size:calc(clamp(3rem,7.2vw,6.4rem) * var(--kl-t));line-height:.86}
${A} .art-section .pf-section__title::after{content:"";display:block;width:clamp(90px,12vw,170px);height:8px;margin-top:16px;background:var(--pf-accent);clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}
[dir="rtl"] ${A} .pf-section__title{font-style:normal}
${A} .kl-body{display:grid;grid-template-columns:minmax(0,1fr);gap:26px;min-width:0}

${A} .kl-panels{display:grid;gap:14px;margin:0;padding:0;list-style:none;grid-template-columns:minmax(0,1fr)}
${A} .kl-panel{position:relative;isolation:isolate;display:grid;align-items:end;min-height:clamp(300px,74vw,400px);height:100%;color:#f4f2ed;text-decoration:none;overflow:hidden;background:#0b0d11;border-radius:var(--pf-radius)}
${A} .kl-panel__art{position:absolute;z-index:-1;inset:0}
${A} .kl-panel__art img{width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
${A} .kl-panel__art::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 12%,rgb(7 9 13/.62) 52%,rgb(7 9 13/.95))}
@media(max-width:759px){${A} .kl-panel__art::after{background:linear-gradient(rgb(7 9 13/.12),rgb(7 9 13/.72) 42%,rgb(7 9 13/.94))}}
${A} .kl-panel__art .kl-lines{color:color-mix(in oklab,var(--pf-accent) 70%,transparent)}
${A} .kl-panel::after{content:"";position:absolute;inset-inline:0;bottom:0;height:7px;background:var(--pf-accent);transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
${A} .kl-panel:is(:hover,:focus-visible)::after{transform:none}
${A} .kl-panel:is(:hover,:focus-visible) img{transform:scale(1.045)}
${A} .kl-panel:focus-visible{outline:4px solid var(--pf-accent-text);outline-offset:-4px}
${A} .kl-panel__text{display:grid;justify-items:start;gap:8px;padding:clamp(18px,2.4vw,32px)}
${A} .kl-panel h3{${TITLE_TYPE};font-size:calc(clamp(1.9rem,3.1vw,3rem) * var(--kl-t));line-height:.92;max-width:18ch}
${A} .kl-panel__meta{font-size:var(--pf-text-sm);font-weight:600}
${A} .kl-panel__summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-width:54ch;color:#d5d7dc;font-size:var(--pf-text-sm);line-height:1.5}
${A} .kl-panel .pf-work-metric{background:rgb(7 9 13/.72);color:#f4f2ed}
${A} .kl-panel .pf-work-metric b{color:var(--pf-accent-text-dark)}
@media(min-width:760px){
${A} .kl-panels[data-variant="grid-2"]{grid-template-columns:repeat(12,minmax(0,1fr));gap:14px 0}
${A} .kl-panels[data-variant="grid-2"] li{grid-column:span 5}
${A} .kl-panels[data-variant="grid-2"] li:is(:nth-child(4n+1),:nth-child(4n)){grid-column:span 7}
${A} .kl-panels[data-variant="grid-2"] li:last-child:nth-child(odd){grid-column:1/-1}
${A} .kl-panels[data-variant="grid-2"] .kl-panel{min-height:clamp(360px,34vw,470px)}
${A} .kl-panels[data-variant="grid-2"] li:nth-child(odd):not(:last-child) .kl-panel{margin-inline-end:calc(7px - var(--kl-lean) / 2);clip-path:polygon(0 0,100% 0,calc(100% - var(--kl-lean)) 100%,0 100%)}
${A} .kl-panels[data-variant="grid-2"] li:nth-child(even) .kl-panel{margin-inline-start:calc(7px - var(--kl-lean) / 2);clip-path:polygon(var(--kl-lean) 0,100% 0,100% 100%,0 100%)}
${A} .kl-panels[data-variant="grid-2"] li:nth-child(even) .kl-panel__text{padding-inline-start:calc(var(--kl-lean) + 18px)}
${A} .kl-panels[data-variant="grid-2"] li:nth-child(odd):not(:last-child) .kl-panel__text{padding-inline-end:calc(var(--kl-lean) + 18px)}
[dir="rtl"] ${A} .kl-panels[data-variant="grid-2"] li:nth-child(odd):not(:last-child) .kl-panel{clip-path:polygon(0 0,100% 0,100% 100%,var(--kl-lean) 100%)}
[dir="rtl"] ${A} .kl-panels[data-variant="grid-2"] li:nth-child(even) .kl-panel{clip-path:polygon(0 0,calc(100% - var(--kl-lean)) 0,100% 100%,0 100%)}
${A} .kl-panels[data-variant="list"] .kl-panel{min-height:clamp(340px,33vw,440px)}
}
${A} .kl-lines{position:absolute;z-index:-1;inset:-20%;background:${RUSH};-webkit-mask:radial-gradient(closest-side,transparent 34%,#000 92%);mask:radial-gradient(closest-side,transparent 34%,#000 92%)}

${A} .kl-about .art-lead{max-width:none;font-size:clamp(1.25rem,2.1vw,1.75rem);line-height:1.5}
${A} .kl-about strong{color:var(--pf-accent-text)}
${A} .art-section :is(.pf-service,.pf-quote){border:0;border-inline-start:5px solid var(--pf-accent)}
${A} .kl-services .art-services[data-variant="list"] .pf-service{padding:24px 0;border:0;border-top:2px solid var(--pf-text)}
${A} .kl-services h3{${TITLE_TYPE};font-size:calc(clamp(1.7rem,2.8vw,2.5rem) * var(--kl-t));line-height:1}
${A} .kl-services .pf-service__price{font:700 1.3rem/1.2 var(--pf-font-heading)}

${A} .kl-testimonials{position:relative;isolation:isolate;padding-block:clamp(84px,10vw,150px);color:var(--pf-on-accent);--pf-text:var(--pf-on-accent);--pf-muted:var(--pf-on-accent);--pf-accent-text:var(--pf-on-accent);--pf-border:color-mix(in srgb,var(--pf-on-accent) 40%,transparent)}
${A} .kl-testimonials::before{content:"";position:absolute;z-index:-2;inset-block:0;inset-inline:${WIDE};background:var(--pf-accent);clip-path:polygon(0 5vw,100% 0,100% calc(100% - 5vw),0 100%)}
${A} .kl-testimonials>.kl-lines{inset-block:0;inset-inline:${WIDE};color:rgb(0 0 0/.2);clip-path:polygon(0 5vw,100% 0,100% calc(100% - 5vw),0 100%)}
${A} .kl-testimonials .pf-section__title::after{background:var(--pf-on-accent)}
${A} .kl-testimonials .pf-quote{border-radius:0;padding:0 0 0 22px;background:none;border-color:var(--pf-on-accent)}
[dir="rtl"] ${A} .kl-testimonials .pf-quote{padding:0 22px 0 0}
${A} .kl-testimonials blockquote{font:700 clamp(1.5rem,2.4vw,2.1rem)/1.18 var(--pf-font-heading);text-wrap:balance}
${A} .kl-testimonials .pf-avatar{background:var(--pf-on-accent);color:var(--pf-accent)}
${A} .kl-testimonials .art-quotes{gap:40px}
${A} .kl-testimonials :focus-visible{outline-color:var(--pf-on-accent)}

${logosOnDark(A)}
${A} .kl-body .pf-cvitem__role{font:700 1.5rem/1.1 var(--pf-font-heading);text-transform:uppercase}
${A} .kl-body .pf-cvitem__when{color:var(--pf-accent-text);font:700 1.2rem/1.2 var(--pf-font-heading)}
${A} .kl-body .pf-cvlist[data-variant="compact"]{gap:0}
${A} .kl-body .pf-cvlist[data-variant="compact"]>.pf-cvitem{padding-block:24px;border-top:1px solid var(--pf-border)}
${A} .kl-body .pf-tags li{padding:4px 12px;color:var(--pf-text);font-size:var(--pf-text-sm)}
${A} .kl-notes{margin-top:clamp(72px,9vw,128px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:40px}
${A} .kl-notes .art-section{margin:0;align-content:start;gap:18px}
${A} .kl-notes .pf-section__title{font-size:calc(2.4rem * var(--kl-t))}
${A} .kl-notes .pf-section__title::after{width:64px;height:6px;margin-top:10px}
@media(min-width:980px){${A} :is(.kl-about,.kl-experience,.kl-education,.kl-skills,.kl-services){grid-template-columns:minmax(34%,min-content) minmax(0,1fr);column-gap:5%}${A} :is(.kl-about,.kl-experience,.kl-education,.kl-skills,.kl-services) .pf-section__title{font-size:calc(clamp(3rem,5vw,4.6rem) * var(--kl-t));overflow-wrap:normal}${A} .kl-notes :is(.kl-about,.kl-experience,.kl-education,.kl-skills,.kl-services){grid-template-columns:minmax(0,1fr)}}

${A} .kl-contact{position:relative;isolation:isolate;padding-block:clamp(96px,12vw,180px) clamp(72px,9vw,130px);${NIGHT}}
${A} .kl-alley{position:absolute;z-index:-2;top:0;left:${WIDE};width:100vw;max-width:none;height:100%;object-fit:cover;object-position:60% 50%;clip-path:polygon(0 0,100% 5vw,100% 100%,0 100%)}
${A} .kl-contact::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE};background:linear-gradient(90deg,rgb(7 9 13/.88),rgb(7 9 13/.62) 55%,rgb(7 9 13/.3));clip-path:polygon(0 0,100% 5vw,100% 100%,0 100%)}
${A} .kl-contact>.kl-body{max-width:640px}
${A} .kl-contact .art-cta{font:700 clamp(1.5rem,2.6vw,2.2rem)/1.2 var(--pf-font-heading)}

${A} .pf-btn{min-height:50px;padding-inline:1.5em;font:700 1.15rem/1 var(--pf-font-heading);letter-spacing:.03em;text-transform:uppercase}
${A} .pf-detail__title{${TITLE_TYPE};font-size:calc(clamp(3rem,7vw,5.6rem) * var(--kl-t));line-height:.88}
@media(prefers-reduced-motion:reduce){${A} .kl-panel:is(:hover,:focus-visible) img{transform:none}}
@media print{${A} :is(.kl-scene,.kl-alley,.kl-lines){display:none}${A} .kl-contact::before,${A} .kl-testimonials::before{display:none}${A} :is(.kl-hero[data-bg="plain"],.kl-contact,.kl-testimonials){color:#121316;--pf-text:#121316;--pf-muted:#54565c;--pf-on-accent:#121316}}
`;
