import { ILLUSTRATED_CSS, logosOnDark } from "../illustrated-css";

/** Every Semilir rule is scoped under the theme's root. */
const A = '.pf[data-theme="semilir"]';
/** From the column's edge to the window's, on both sides. */
const WIDE = "calc((100% - 100vw) / 2)";

/** Text colours over the painted sky, which is deep blue in both modes. */
const ON_SKY =
	"color:#fefcf2;--pf-text:#fefcf2;--pf-muted:#f1f5f7;--pf-border:rgb(255 253 243/.5);--pf-surface:rgb(14 42 82/.62);--pf-accent-text:#ffe3a6;--pf-positive:#a5ecc3";

/** The bottom edge of a painting, uneven as where a wide brush left the paper: a tile that meets itself. */
const BRUSH_EDGE = (turn = "") =>
	`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='44'%3E%3Cpath ${turn}d='M0 0H1200V25l-12-1 -12-3 -12-4 -12-2 -12-3 -12-4 -12 2 -12 5 -12 3 -12 1 -12 5 -12 4 -12-6 -12-6 -12-1 -12 0 -12 1 -12 2 -12 0 -12 1 -12 6 -12 3 -12-6 -12-6 -12 6 -12 7 -12 0 -12 0 -12-3 -12-4 -12-1 -12-1 -12-1 -12-1 -12 1 -12 3 -12-1 -12-2 -12 5 -12 6 -12 1 -12-3 -12 1 -12 1 -12-3 -12-1 -12-1 -12-1 -12 1 -12 2 -12 4 -12 1 -12 0 -12 0 -12 2 -12 2 -12-4 -12-3 -12 3 -12 5 -12-3 -12-3 -12 4 -12 3 -12 0 -12 1 -12 0 -12 1 -12 2 -12 0 -12-3 -12-2 -12 0 -12-3 -12-2 -12-1 -12 0 -12 1 -12 4 -12 1 -12 1 -12 3 -12-3 -12-4 -12-5 -12-4 -12 0 -12 1 -12-2 -12-2 -12 1 -12 0 -12-7 -12-3 -12 5 -12 5 -12 1 -12 0 -12 1 -12 0Z'/%3E%3C/svg%3E")`;
const EDGE_TILE = `${BRUSH_EDGE()} 50% 100%/1200px 44px repeat-x`;
const BRUSHED = `-webkit-mask:linear-gradient(#000 0 0) top/100% calc(100% - 43px) no-repeat,${EDGE_TILE};mask:linear-gradient(#000 0 0) top/100% calc(100% - 43px) no-repeat,${EDGE_TILE}`;
/** The same edge under a painting that fades in from the page above it. */
const FADED = `linear-gradient(transparent,#000 90px) top/100% calc(100% - 43px) no-repeat,${EDGE_TILE}`;
/** A painting with that edge above and below. */
const BRUSHED_TWICE = `linear-gradient(#000 0 0) 0 43px/100% calc(100% - 86px) no-repeat,${EDGE_TILE},${BRUSH_EDGE("transform='rotate(180 600 22)' ")} 50% 0/1200px 44px repeat-x`;
/** Three pennants on a line, the mark over every section. */
const PENNANTS =
	"polygon(0 0,100% 0,100% 14%,97% 14%,85% 100%,73% 14%,62% 14%,50% 100%,38% 14%,27% 14%,15% 100%,3% 14%,0 14%)";

/** The registration holes along the top of a sheet of animation paper: a round one between two slots. */
const PEGS = (hole: string) =>
	`radial-gradient(circle at 50% 50%,${hole} 5px,transparent 5.6px) center/14px 100% no-repeat,linear-gradient(${hole} 0 0) calc(50% - 56px) 50%/26px 7px no-repeat,linear-gradient(${hole} 0 0) calc(50% + 56px) 50%/26px 7px no-repeat`;

/**
 * Semilir ("a light breeze"): a gouache landscape the page opens on, day or night with the mode, and closes at dusk.
 * The photo and the covers are mounted like painted cels, on sheets with registration holes.
 */
export const SEMILIR_CSS =
	ILLUSTRATED_CSS +
	`
${A}{--pf-max-width:1160px;--pf-radius:10px;--sm-paper:#fffdf6;--sm-flag:#3f6fa8;--sm-hole:color-mix(in srgb,var(--pf-text) 22%,var(--sm-paper));overflow-x:clip}
:root[data-pf-scheme="dark"] ${A}{--sm-paper:#22334d;--sm-flag:#8fb4dc;--sm-dusk:brightness(.52) saturate(.9);--sm-dusk-text:#fefcf2;--sm-grass:brightness(.5) saturate(.75) hue-rotate(18deg)}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A}{--sm-paper:#22334d;--sm-flag:#8fb4dc;--sm-dusk:brightness(.52) saturate(.9);--sm-dusk-text:#fefcf2;--sm-grass:brightness(.5) saturate(.75) hue-rotate(18deg)}}
${A} .art-main{padding-block:0 clamp(40px,6vw,80px)}
${A} .art-brand{font-size:1.3rem}
${A}:not([data-nav]) .sm-nav{position:relative;z-index:5;padding-block:10px}
${A}:not([data-nav]) .sm-nav--sky{margin-bottom:-84px}
${A}:not([data-nav]) .sm-nav--sky :is(.pf-nav__brand,.pf-nav__links a,.pf-menu>summary){color:#fefcf2;text-shadow:0 1px 10px rgb(10 34 72/.55)}
${A}:not([data-nav]) .sm-nav--sky .pf-nav__links a:is(:hover,[aria-current]){text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:7px}
${A}:not([data-nav]) .sm-nav--sky .pf-menu>summary{border-color:rgb(255 253 243/.6);background:rgb(14 42 82/.45)}

${A} .sm-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);align-content:center;gap:28px;min-height:min(860px,94svh);padding-block:120px 150px}
${A} .sm-hero[data-bg="plain"]{${ON_SKY}}
${A} .sm-hero[data-bg]:not([data-bg="plain"]){min-height:0;padding:clamp(28px,5vw,64px);margin-top:16px;border-radius:var(--pf-radius);background:var(--pf-hero-bg)}
${A} .sm-hero[data-bg="plain"]::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE};background:radial-gradient(64% 62% at var(--sm-at,22%) 48%,rgb(12 44 92/.67) var(--sm-core,67%),rgb(12 44 92/.4) 82%,transparent),linear-gradient(rgb(12 44 92/.36),transparent 22%);${BRUSHED}}
[dir="rtl"] ${A} .sm-hero{--sm-at:78%}
${A} .sm-scene{position:absolute;z-index:-2;top:0;left:${WIDE};width:100vw;max-width:none;height:100%;object-fit:cover;object-position:62% 78%;${BRUSHED}}
${A} .sm-hero .art-copy{gap:16px;width:100%;max-width:620px;container-type:inline-size}
${A} .sm-hero .art-name{font-weight:700;font-size:min(clamp(3.1rem,7vw,6.2rem),calc(100cqi / (var(--name-word) * .62)));line-height:.98;letter-spacing:-.025em}
${A} .sm-hero[data-bg="plain"] :is(.art-name,.art-role,.art-greeting,.pf-opento){text-shadow:0 1px 14px rgb(10 34 72/.5)}
${A} .sm-hero .art-role{font:700 clamp(1.2rem,2vw,1.6rem)/1.3 var(--pf-font-heading)}
${A} .sm-hero .art-greeting{color:var(--pf-text);font-size:1.12rem;line-height:1.6;max-width:44ch}
${A} .sm-hero[data-bg="plain"] .pf-btn--secondary{background:rgb(14 42 82/.5)}
${A} .sm-cel{position:relative;justify-self:start;width:150px;padding:30px 10px 12px;background:var(--sm-paper);border-radius:min(var(--pf-radius-xs),4px);box-shadow:0 18px 40px -14px rgb(6 24 54/.6);rotate:-3deg}
${A} .sm-cel::before{content:"";position:absolute;inset:0 0 auto;height:30px;background:${PEGS("var(--sm-hole)")}}
${A} .sm-cel img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}
@media(min-width:860px){
${A} .sm-hero:has(.sm-cel):not([data-variant="photo-top"]){grid-template-columns:minmax(0,1fr) clamp(220px,23vw,290px);align-items:center;gap:7%}
${A} .sm-hero[data-variant="photo-left"]:has(.sm-cel){--sm-at:57%;grid-template-columns:clamp(220px,23vw,290px) minmax(0,1fr)}
[dir="rtl"] ${A} .sm-hero[data-variant="photo-left"]:has(.sm-cel){--sm-at:43%}
${A} .sm-hero[data-variant="photo-right"] .sm-cel{order:1}
${A} .sm-hero[data-variant="photo-right"] .sm-cel{rotate:3deg}
${A} .sm-hero:not([data-variant="photo-top"]) .sm-cel{width:100%;padding:44px 16px 20px}
${A} .sm-hero:not([data-variant="photo-top"]) .sm-cel::before{height:44px}
}
@media(min-width:860px) and (max-width:1199px){
${A} .sm-hero{--sm-at:30%;--sm-core:74%}
[dir="rtl"] ${A} .sm-hero{--sm-at:70%}
${A} .sm-hero[data-variant="photo-left"]:has(.sm-cel){--sm-at:66%}
[dir="rtl"] ${A} .sm-hero[data-variant="photo-left"]:has(.sm-cel){--sm-at:34%}
}
@media(max-width:859px){
${A} .sm-hero[data-bg="plain"]{min-height:0;padding-block:104px 190px}
${A} .sm-scene{object-position:78% 100%}
${A} .sm-hero[data-bg="plain"]::before{background:linear-gradient(rgb(12 44 92/.4),rgb(12 44 92/.62) 34%,rgb(12 44 92/.62) 70%,transparent 90%)}
${A} .art-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
}

${A} .sm-drift{position:absolute;z-index:-1;inset-block:0 60px;inset-inline:${WIDE};overflow:hidden;pointer-events:none}
${A} .sm-drift i{position:absolute;left:calc(var(--i) * 12% - 4%);top:calc(18% + var(--i) * 31% - round(down,var(--i) * 31%,70%));width:9px;height:6px;border-radius:50% 0 50% 0;background:#fff8dd;opacity:.85}
${A} .sm-drift i:nth-child(3n){background:#ffd6a1;width:7px;height:5px}
:root[data-pf-scheme="dark"] ${A} .sm-drift i{width:5px;height:5px;top:calc(62% + var(--i) * 3.4%);border-radius:50%;background:#e9ff9a;box-shadow:0 0 12px 4px rgb(214 255 120/.55)}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .sm-drift i{width:5px;height:5px;top:calc(62% + var(--i) * 3.4%);border-radius:50%;background:#e9ff9a;box-shadow:0 0 12px 4px rgb(214 255 120/.55)}}
@media screen and (prefers-reduced-motion:no-preference){
${A} .sm-drift i{animation:sm-drift calc(15s + var(--i) * 1.7s) linear calc(var(--i) * -3.1s) infinite}
${A} .sm-grass{animation:sm-sway 7s ease-in-out infinite alternate;transform-origin:50% 100%}
}
@keyframes sm-drift{0%{transform:translate(-8vw,0) rotate(0);opacity:0}12%{opacity:.85}30%{transform:translate(6vw,-26px) rotate(120deg)}55%{transform:translate(19vw,14px) rotate(210deg)}85%{opacity:.8}100%{transform:translate(38vw,-34px) rotate(400deg);opacity:0}}
@keyframes sm-sway{from{transform:skewX(-.7deg)}to{transform:skewX(1.1deg)}}

${A} .art-section .pf-section__title{font-weight:700;letter-spacing:-.02em;line-height:1.08}
${A} .art-section .pf-section__title::before{content:"";display:block;width:62px;height:18px;margin-bottom:14px;background:linear-gradient(90deg,var(--pf-accent) 33%,#e9b949 33% 67%,var(--sm-flag) 67%);clip-path:${PENNANTS}}
${A} .sm-body{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;min-width:0}
${A} .art-stats.pf-metrics{margin-top:clamp(20px,3vw,36px);padding-block:12px 0;border:0}
${A} .art-stats .pf-metric__value{font-weight:700}

${A} .art-projects .art-cover{overflow:visible;padding:30px 12px 12px;background:var(--sm-paper);border-radius:min(var(--pf-radius-xs),4px);box-shadow:0 1px 0 var(--pf-border),0 16px 34px -20px rgb(20 40 70/.5);transition:rotate .35s,translate .35s}
${A} .art-projects .art-cover::before{content:"";position:absolute;inset:0 0 auto;height:30px;background:${PEGS("var(--sm-hole)")}}
${A} .art-projects[data-variant="grid-2"] li:nth-child(odd) .art-cover{rotate:-1.1deg}
${A} .art-projects[data-variant="grid-2"] li:nth-child(even) .art-cover{rotate:.9deg}
${A} .art-projects[data-variant="grid-2"] a:is(:hover,:focus-visible) .art-cover{rotate:0deg;translate:0 -6px}
${A} .art-projects[data-variant="grid-2"]{gap:52px}
${A} .art-projects[data-variant="grid-2"] .art-info{padding-inline:12px}
${A} .art-projects[data-variant="list"] .art-cover{width:min(30%,220px);padding:18px 8px 8px}
${A} .art-projects[data-variant="list"] .art-cover::before{height:18px;background:radial-gradient(circle,var(--sm-hole) 3px,transparent 3.6px) center/10px 100% no-repeat}
${A} .art-info h3{font-weight:700;letter-spacing:-.015em}
@media(min-width:720px){${A} .art-projects[data-variant="grid-2"]{gap:64px 56px}}
@media(prefers-reduced-motion:reduce){${A} .art-projects .art-cover{translate:none!important}}

${A} .sm-about{position:relative;isolation:isolate;max-width:none;padding:clamp(28px,5vw,64px) clamp(20px,9%,120px) 28%;background:var(--pf-surface);border:1px solid var(--pf-border);border-radius:var(--pf-radius);overflow:hidden}
${A} .sm-about .art-lead{max-width:62ch;font-size:clamp(1.1rem,1.6vw,1.28rem);line-height:1.75}
${A} .sm-about strong{color:var(--pf-accent-text)}
${A} .sm-grass{position:absolute;z-index:-1;inset-inline:-3%;bottom:0;width:106%;max-width:none;height:auto;translate:0 37%;filter:var(--sm-grass,none)}
${A} .sm-services .art-services[data-variant="cards"]{gap:18px}
${A} .sm-services .art-services[data-variant="cards"] .pf-service{border-top:4px solid var(--pf-accent)}
${A} .sm-services .art-services[data-variant="cards"] .pf-service__head{flex-direction:column;align-items:start;gap:4px}
${A} .sm-services h3{font-weight:700;font-size:1.35rem;letter-spacing:-.015em}
${A} .sm-services h3 svg{color:var(--pf-accent-text)}

${A} .sm-testimonials{--sm-flag:#fefcf2;position:relative;isolation:isolate;max-width:none;padding-block:clamp(56px,8vw,104px) clamp(84px,11vw,140px)}
${A} .sm-testimonials>.pf-section__title{color:#fefcf2;text-shadow:0 1px 14px rgb(10 34 72/.5)}
${A} .sm-testimonials::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:${WIDE};background:linear-gradient(100deg,rgb(12 44 92/.42),transparent 70%);-webkit-mask:${BRUSHED_TWICE};mask:${BRUSHED_TWICE}}
${A} .sm-sky{position:absolute;z-index:-2;top:0;left:${WIDE};width:100vw;max-width:none;height:100%;object-fit:cover;object-position:70% 18%;-webkit-mask:${BRUSHED_TWICE};mask:${BRUSHED_TWICE}}
${A} .sm-testimonials .pf-quote{background:var(--sm-paper);border:0;box-shadow:0 20px 40px -22px rgb(6 24 54/.7)}
${A} .sm-testimonials blockquote{font-size:1.2rem;line-height:1.5}

${logosOnDark(A)}
${A} .sm-body .pf-cvitem__role{font:700 1.25rem/1.3 var(--pf-font-heading)}
${A} .sm-body .pf-cvitem__when{color:var(--pf-accent-text);font-weight:600}
${A} .sm-body .pf-cvlist[data-variant="compact"]{gap:0}
${A} .sm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem{padding-block:22px;border-top:1px solid var(--pf-border)}
${A} .sm-notes{margin-top:clamp(56px,7vw,96px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:36px}
${A} .sm-notes .art-section{margin:0;align-content:start;gap:18px}
${A} .sm-notes .pf-section__title{font-size:1.6rem}

${A} .sm-contact{position:relative;isolation:isolate;max-width:none;padding-block:clamp(56px,8vw,110px) clamp(110px,15vw,210px)}
${A} .sm-dusk{position:absolute;z-index:-1;top:0;left:${WIDE};width:100vw;max-width:none;height:100%;object-fit:cover;object-position:30% 100%;filter:var(--sm-dusk,none);-webkit-mask:${FADED};mask:${FADED}}
${A} .sm-contact>.pf-section__title{color:var(--sm-dusk-text,#2b2140)}
${A} .sm-contact>.sm-body{width:min(100%,680px);padding:clamp(22px,4vw,44px);background:var(--sm-paper);border-radius:var(--pf-radius);box-shadow:0 30px 60px -30px rgb(60 20 50/.65)}
${A} .sm-contact .art-cta{font:400 clamp(1.3rem,2.2vw,1.7rem)/1.4 var(--pf-font-heading)}

${A} .art-main.pf-workpage,${A} .art-main:has(>.pf-detail__head){padding-block:var(--pf-space-5) var(--pf-space-7)}
${A} .pf-detail__title{font-weight:700;letter-spacing:-.025em}
@media print{${A} :is(.sm-scene,.sm-sky,.sm-dusk,.sm-grass,.sm-drift){display:none}${A} .sm-hero[data-bg="plain"],${A} :is(.sm-testimonials,.sm-contact)>.pf-section__title{color:#1d3049;--pf-text:#1d3049;--pf-muted:#516072;text-shadow:none}${A} .sm-hero::before,${A} .sm-testimonials::before{display:none}}
`;
