/**
 * Rancang: the career as a blueprint sheet set. The page is drafting paper (a minor and a major grid) inside a double
 * sheet frame with zone ticks; the header carries a ruler; the intro is the first sheet, with a dimensioned name, a
 * framed photo and a title block; sections are numbered callouts with a hidden-line leader; works are figures in
 * frames with registration marks; the career is a measured axis; skills are a bill of materials. Every colour is mixed
 * from the tokens (the blueprint blue is the dark palette), every corner is a radius token. Scoped to
 * `.pf[data-theme="rancang"]`; prefix `rc-`.
 *
 * `--rc-cross` draws a registration cross on each corner of the element it is laid on (a pseudo-element 8 px larger
 * than its box all round), in the pseudo-element's own colour. Tracking is written as `calc(<em> * var(--rc-track,1))`:
 * right-to-left pages set it to 0, because Arabic and the scripts like it join their letters and spacing pulls words apart.
 */
export const RANCANG_CSS = String.raw`
.pf[data-theme="rancang"]{--pf-max-width:1180px;--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px;--rc-gap:clamp(88px,10vw,144px);--rc-bubble:52px;--rc-indent:calc(var(--rc-bubble) + 18px);--rc-grid:24px;--rc-cross:linear-gradient(currentColor,currentColor) left 0 top 8px/17px 1px no-repeat,linear-gradient(currentColor,currentColor) left 8px top 0/1px 17px no-repeat,linear-gradient(currentColor,currentColor) right 0 top 8px/17px 1px no-repeat,linear-gradient(currentColor,currentColor) right 8px top 0/1px 17px no-repeat,linear-gradient(currentColor,currentColor) left 0 bottom 8px/17px 1px no-repeat,linear-gradient(currentColor,currentColor) left 8px bottom 0/1px 17px no-repeat,linear-gradient(currentColor,currentColor) right 0 bottom 8px/17px 1px no-repeat,linear-gradient(currentColor,currentColor) right 8px bottom 0/1px 17px no-repeat;position:relative;isolation:isolate;background-color:var(--pf-bg);background-image:linear-gradient(var(--rc-major) 1px,transparent 1px),linear-gradient(90deg,var(--rc-major) 1px,transparent 1px),linear-gradient(var(--rc-minor) 1px,transparent 1px),linear-gradient(90deg,var(--rc-minor) 1px,transparent 1px);background-size:calc(var(--rc-grid) * 5) calc(var(--rc-grid) * 5),calc(var(--rc-grid) * 5) calc(var(--rc-grid) * 5),var(--rc-grid) var(--rc-grid),var(--rc-grid) var(--rc-grid);background-position:50% 0}
.pf[data-theme="rancang"],.pf[data-theme="rancang"] .rc-hero{--rc-line:color-mix(in oklab,var(--pf-text) 36%,var(--pf-border));--rc-minor:color-mix(in oklab,var(--pf-border) 32%,transparent);--rc-major:color-mix(in oklab,var(--pf-border) 72%,transparent);--rc-hatch:color-mix(in oklab,var(--pf-text) 16%,transparent);--rc-fill:color-mix(in oklab,var(--pf-bg) 90%,transparent)}
:root[dir="rtl"] .pf[data-theme="rancang"]{--rc-track:0}
.pf[data-theme="rancang"]::before{content:"";position:absolute;inset:10px;z-index:-1;border:1px solid var(--rc-line);box-shadow:inset 0 0 0 5px var(--pf-bg),inset 0 0 0 6px var(--rc-major);pointer-events:none}
.pf[data-theme="rancang"]::after{content:"";position:absolute;inset:16px;z-index:-1;pointer-events:none;background:repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 12.5%) 0 0/100% 7px no-repeat,repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 12.5%) 0 100%/100% 7px no-repeat,repeating-linear-gradient(var(--rc-line) 0 1px,transparent 1px 360px) 0 0/7px 100% no-repeat,repeating-linear-gradient(var(--rc-line) 0 1px,transparent 1px 360px) 100% 0/7px 100% no-repeat}
.pf[data-theme="rancang"] .rc-top{position:relative;padding-block:18px 16px}
.pf[data-theme="rancang"]:not([data-nav]) .rc-top::after{content:"";position:absolute;inset-inline:var(--pf-gutter);bottom:0;height:10px;border-bottom:1px solid var(--rc-line);background:repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 8px) 0 100%/100% 4px no-repeat,repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 40px) 0 100%/100% 10px no-repeat;pointer-events:none}
.pf[data-theme="rancang"] .pf-nav{min-height:52px}
.pf[data-theme="rancang"] .rc-brand{gap:12px;font:700 13px/1.2 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-mark{flex:none;width:26px;height:26px;color:var(--pf-accent-text)}
.pf[data-theme="rancang"] :is(.pf-nav__links,.pf-menu__list){counter-reset:rc-nav}
.pf[data-theme="rancang"] :is(.pf-nav__links,.pf-menu__list)>li{counter-increment:rc-nav}
.pf[data-theme="rancang"] :is(.pf-nav__links,.pf-menu__list) a:not(.pf-btn)::before{content:counter(rc-nav,decimal-leading-zero);content:counter(rc-nav,decimal-leading-zero)/"";margin-inline-end:8px;color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .pf-nav__links{gap:4px;font:400 12px/1.2 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 10px}
.pf[data-theme="rancang"] .pf-nav__links a:not(.pf-btn):is(:hover,[aria-current]){color:var(--pf-text);background:linear-gradient(currentColor,currentColor) 50% calc(100% - 5px)/calc(100% - 20px) 1px no-repeat,linear-gradient(currentColor,currentColor) 10px calc(100% - 2px)/1px 7px no-repeat,linear-gradient(currentColor,currentColor) calc(100% - 10px) calc(100% - 2px)/1px 7px no-repeat}
.pf[data-theme="rancang"] .pf-nav__links a[aria-current]:not(.pf-btn){color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .pf-menu>summary{border-color:var(--rc-line);border-radius:var(--pf-radius-ctl);background:var(--pf-bg);font:400 12px/1 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-menu__list{border-color:var(--rc-line);border-radius:var(--pf-radius);font:400 13px/1.3 var(--pf-font-mono);letter-spacing:calc(.08em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-btn{min-height:46px;padding:.7em 1.3em;border-width:1px;border-radius:var(--pf-radius-ctl);font:700 12.5px/1.2 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-btn--secondary{border-color:var(--rc-line);background:var(--pf-bg)}
.pf[data-theme="rancang"] .pf-btn--secondary:hover{border-color:var(--pf-text);background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px),var(--pf-bg)}
.pf[data-theme="rancang"] .rc-main{display:grid;gap:var(--rc-gap);padding-block:clamp(32px,4.4vw,64px) clamp(72px,8vw,120px);counter-reset:rc-sec}
.pf[data-theme="rancang"] .rc-dim{display:flex;align-items:center;gap:10px;height:15px;padding-inline:6px;color:var(--rc-line);background:linear-gradient(currentColor,currentColor) 6px 50%/1px 15px no-repeat,linear-gradient(currentColor,currentColor) calc(100% - 6px) 50%/1px 15px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) 1px 50%/11px 11px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) calc(100% - 1px) 50%/11px 11px no-repeat;animation:rc-draw 1.2s cubic-bezier(.2,.8,.2,1) .2s both}
.pf[data-theme="rancang"] .rc-dim::before,.pf[data-theme="rancang"] .rc-dim::after{content:"";flex:1;height:1px;background:currentColor}
.pf[data-theme="rancang"] .rc-dim__label{color:var(--pf-accent-text);font:400 11px/1 var(--pf-font-mono);letter-spacing:calc(.14em * var(--rc-track,1))}
@keyframes rc-draw{from{clip-path:inset(0 50%)}}
.pf[data-theme="rancang"] .rc-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,330px);grid-template-rows:auto auto 1fr;grid-template-areas:"title photo" "notes photo" "tb photo";gap:36px clamp(40px,5vw,68px);align-items:start;min-width:0;padding:clamp(28px,4vw,56px);border:1px solid var(--rc-line);border-radius:var(--pf-radius-lg)}
.pf[data-theme="rancang"] .rc-hero::before{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross)}
.pf[data-theme="rancang"] .rc-hero::after{content:"";position:absolute;bottom:22px;inset-inline-start:clamp(28px,4vw,56px);width:160px;height:6px;border:1px solid var(--rc-line);background:repeating-linear-gradient(90deg,var(--rc-line) 0 20px,transparent 20px 40px);pointer-events:none}
.pf[data-theme="rancang"] .rc-hero[data-bg]:not([data-bg="plain"]){background:var(--pf-hero-bg)}
.pf[data-theme="rancang"] .rc-hero[data-variant="photo-left"]{grid-template-columns:minmax(0,320px) minmax(0,1fr);grid-template-rows:auto 1fr auto;grid-template-areas:"photo title" "photo notes" "tb tb"}
.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"]{grid-template-columns:minmax(0,1fr);grid-template-rows:none;grid-template-areas:"title" "notes" "tb"}
.pf[data-theme="rancang"] .rc-hero__title{grid-area:title;display:grid;gap:18px;align-content:start;min-width:0;container-type:inline-size}
.pf[data-theme="rancang"] .rc-hero__measure{display:grid;gap:14px;width:fit-content;max-width:100%}
.pf[data-theme="rancang"] .rc-name{font-size:max(2rem,min(clamp(3rem,1.5rem + 4.6vw,6.25rem),calc(100cqi / (var(--name-word) * .72))));font-weight:700;line-height:.94;letter-spacing:-.005em;text-transform:uppercase}
.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"] .rc-name{font-size:max(2rem,min(clamp(3.5rem,1rem + 8.4vw,11rem),calc(100cqi / (var(--name-word) * .72))));line-height:.9}
.pf[data-theme="rancang"] .rc-headline{display:flex;align-items:baseline;gap:14px;max-width:60ch;color:var(--pf-accent-text);font:400 clamp(.92rem,.84rem + .35vw,1.08rem)/1.55 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-headline::before{content:"";flex:none;align-self:flex-start;width:32px;height:1px;margin-top:.78em;background:currentColor}
.pf[data-theme="rancang"] .rc-photo{grid-area:photo;align-self:stretch;display:grid;grid-template-columns:minmax(0,1fr) 15px;gap:14px;min-width:0}
.pf[data-theme="rancang"] .rc-photo__frame{position:relative;display:block;height:100%;padding:9px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--pf-bg)}
.pf[data-theme="rancang"] .rc-photo__frame::before{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross)}
.pf[data-theme="rancang"] .rc-photo__img{width:100%;height:100%;min-height:360px;object-fit:cover;border-radius:var(--pf-radius-sm);mix-blend-mode:luminosity}
.pf[data-theme="rancang"] .rc-photo__frame:hover .rc-photo__img{mix-blend-mode:normal}
.pf[data-theme="rancang"] .rc-dim--v{flex-direction:column;width:15px;height:auto;padding:6px 0;background:linear-gradient(currentColor,currentColor) 50% 6px/15px 1px no-repeat,linear-gradient(currentColor,currentColor) 50% calc(100% - 6px)/15px 1px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) 50% 1px/11px 11px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) 50% calc(100% - 1px)/11px 11px no-repeat;animation-name:rc-draw-v}
.pf[data-theme="rancang"] .rc-dim--v::before,.pf[data-theme="rancang"] .rc-dim--v::after{width:1px;height:auto}
.pf[data-theme="rancang"] .rc-dim--v .rc-dim__label{writing-mode:vertical-rl}
@keyframes rc-draw-v{from{clip-path:inset(50% 0)}}
.pf[data-theme="rancang"] .rc-tb{grid-area:tb;align-self:end;display:grid;grid-template-columns:84px minmax(0,1fr) minmax(0,1fr) minmax(96px,auto);min-width:0;overflow:hidden;border:1.5px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--pf-bg);counter-reset:rc-cell}
.pf[data-theme="rancang"] .rc-tb>*,.pf[data-theme="rancang"] .rc-tb .pf-chip{box-shadow:1px 0 var(--rc-line),0 1px var(--rc-line),1px 1px var(--rc-line)}
.pf[data-theme="rancang"] .rc-tb .pf-chips{grid-row:1;grid-column:2/4;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0;box-shadow:none}
.pf[data-theme="rancang"] .rc-tb__mark{grid-row:1/3;grid-column:1;display:grid;place-items:center;min-height:76px;color:var(--pf-text);font:700 1.45rem/1 var(--pf-font-heading);letter-spacing:calc(.04em * var(--rc-track,1));background:radial-gradient(circle,transparent 23px,var(--rc-line) 23px 24px,transparent 24px),linear-gradient(var(--rc-major),var(--rc-major)) 50%/1px 100% no-repeat,linear-gradient(var(--rc-major),var(--rc-major)) 50%/100% 1px no-repeat}
.pf[data-theme="rancang"] .rc-tb__cell--year{grid-row:1;grid-column:4}
.pf[data-theme="rancang"] .rc-tb__cell--sheet{grid-row:2;grid-column:4}
.pf[data-theme="rancang"] :is(.rc-tb .pf-chip,.rc-tb__cell){position:relative;counter-increment:rc-cell;display:flex;align-items:center;gap:8px;min-width:0;min-height:60px;padding:22px 14px 10px;border-radius:0;background:none;color:var(--pf-text);font:400 13px/1.35 var(--pf-font-mono)}
.pf[data-theme="rancang"] :is(.rc-tb .pf-chip,.rc-tb__cell)::after{content:"A" counter(rc-cell);content:"A" counter(rc-cell)/"";position:absolute;top:7px;inset-inline-start:10px;color:var(--pf-muted);font:400 9.5px/1 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-tb .pf-chip .pf-icon{color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-tb .pf-chip--open::before{flex:none}
.pf[data-theme="rancang"] .rc-tb .pf-opento{grid-row:2;grid-column:2/4;padding:12px 14px;color:var(--pf-text);font:400 12.5px/1.6 var(--pf-font-mono)}
.pf[data-theme="rancang"] .pf-opento__label{color:var(--pf-accent-text);letter-spacing:calc(.08em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-hero__notes{grid-area:notes;display:grid;gap:28px;justify-items:start;align-content:start;min-width:0}
.pf[data-theme="rancang"] .rc-greeting{max-width:54ch;font-size:clamp(1.08rem,1rem + .35vw,1.25rem);line-height:1.65}
.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"] .rc-hero__notes{grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:56px}
.pf[data-theme="rancang"] .rc-hero+.rc-readouts{margin-top:calc(32px - var(--rc-gap))}
.pf[data-theme="rancang"] .rc-readouts.pf-metrics{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:0;overflow:hidden;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--rc-fill)}
.pf[data-theme="rancang"] .rc-readouts .pf-metric{position:relative;gap:8px;padding:22px 24px 34px;box-shadow:1px 0 var(--rc-line),0 1px var(--rc-line),1px 1px var(--rc-line)}
.pf[data-theme="rancang"] .rc-readouts .pf-metric__value{color:var(--pf-accent-text);font:600 clamp(2rem,1.6rem + 1.4vw,2.9rem)/1 var(--pf-font-heading);letter-spacing:0}
.pf[data-theme="rancang"] .rc-readouts .pf-metric__label{color:var(--pf-muted);font:400 11.5px/1.45 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-readouts .pf-metric::after{content:"";position:absolute;inset-inline:24px;bottom:14px;height:8px;background:repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 6px) 0 100%/100% 4px no-repeat,repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 30px) 0 100%/100% 8px no-repeat}
.pf[data-theme="rancang"] .rc-section{position:relative;display:grid;gap:clamp(30px,3.6vw,48px);min-width:0;padding-inline-start:var(--rc-indent);counter-increment:rc-sec;scroll-margin-top:24px}
.pf[data-theme="rancang"] .rc-section::before{content:"";position:absolute;top:var(--rc-bubble);bottom:0;inset-inline-start:calc(var(--rc-bubble) / 2);border-inline-start:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .rc-section>.pf-section__title{display:flex;align-items:center;gap:18px;margin-inline-start:calc(-1 * var(--rc-indent));font:600 clamp(1.45rem,1.15rem + 1.1vw,2.2rem)/1.1 var(--pf-font-heading);letter-spacing:calc(.03em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-section>.pf-section__title::before{content:counter(rc-sec,decimal-leading-zero);content:counter(rc-sec,decimal-leading-zero)/"";display:grid;place-items:center;flex:none;width:var(--rc-bubble);height:var(--rc-bubble);border:1.5px solid var(--rc-line);border-radius:50%;background:var(--pf-bg);color:var(--pf-accent-text);font:700 14px/1 var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-section>.pf-section__title::after{content:"";flex:1 1 48px;min-width:32px;height:11px;border-inline-end:1px solid var(--rc-line);background:linear-gradient(var(--rc-line),var(--rc-line)) 0 50%/100% 1px no-repeat}
.pf[data-theme="rancang"] .rc-lead{max-width:62ch;font-size:clamp(1.15rem,1.05rem + .45vw,1.4rem);line-height:1.7}
.pf[data-theme="rancang"] .pf-prose a{color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .pf-prose :is(ul,ol)>li::marker{color:var(--pf-accent-text);font-family:var(--pf-font-mono)}
.pf[data-theme="rancang"] .pf-prose blockquote{padding-inline-start:1.1em;border-inline-start:6px solid transparent;border-image:repeating-linear-gradient(-45deg,var(--pf-accent) 0 1.5px,transparent 1.5px 4px) 6;font-size:var(--pf-text-md);font-style:normal}
.pf[data-theme="rancang"] .pf-tags{gap:6px}
.pf[data-theme="rancang"] .pf-tags li{padding:3px 9px;border-color:var(--rc-line);border-radius:var(--pf-radius-xs);background:var(--pf-bg);color:var(--pf-text);font:400 12px/1.5 var(--pf-font-mono);letter-spacing:calc(.02em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-figs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:64px 48px;margin:0;padding:0;list-style:none;counter-reset:rc-fig}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"]{grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 32px}
.pf[data-theme="rancang"] .rc-fig{min-width:0;counter-increment:rc-fig}
.pf[data-theme="rancang"] .rc-fig__link{display:grid;align-content:start;gap:22px;color:inherit;text-decoration:none}
.pf[data-theme="rancang"] .rc-fig__link:focus-visible{outline-offset:10px}
.pf[data-theme="rancang"] .rc-fig__frame{position:relative;display:block;padding:10px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--pf-bg);transition:border-color .2s}
.pf[data-theme="rancang"] .rc-fig__frame::before{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross);transition:inset .25s,color .2s}
.pf[data-theme="rancang"] .rc-fig__link:hover .rc-fig__frame{border-color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-fig__link:hover .rc-fig__frame::before{inset:-12px;color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-fig__cover{--pf-cover-ratio:16/10;border-radius:var(--pf-radius-sm);background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 7px),var(--pf-surface)}
.pf[data-theme="rancang"] .rc-fig__cover img{transition:transform .4s}
.pf[data-theme="rancang"] .rc-fig__link:hover .rc-fig__cover img{transform:scale(1.02)}
.pf[data-theme="rancang"] .rc-fig__text{display:grid;align-content:start;justify-items:start;gap:12px;min-width:0}
.pf[data-theme="rancang"] .rc-fig__text::before{content:"FIG. " counter(rc-fig,decimal-leading-zero);content:"FIG. " counter(rc-fig,decimal-leading-zero)/"";color:var(--pf-accent-text);font:700 12px/1 var(--pf-font-mono);letter-spacing:calc(.16em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-fig[data-image="false"] .rc-fig__text{padding-top:20px;border-top:10px solid transparent;border-image:repeating-linear-gradient(-45deg,var(--rc-line) 0 1px,transparent 1px 6px) 10}
.pf[data-theme="rancang"] .rc-fig__title{font-size:clamp(1.35rem,1.15rem + .7vw,1.75rem);font-weight:600;line-height:1.15;letter-spacing:calc(.005em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-fig__link:hover .rc-fig__title{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.pf[data-theme="rancang"] .rc-fig__summary{max-width:58ch;color:var(--pf-muted);font-size:15.5px;line-height:1.6}
.pf[data-theme="rancang"] .rc-fig__specs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);width:100%;margin-top:4px;border-block:1px solid var(--rc-line)}
.pf[data-theme="rancang"] .rc-spec{display:grid;align-content:start;gap:4px;min-width:0;padding:10px 14px 11px 0;box-shadow:inset -1px 0 var(--rc-major)}
.pf[data-theme="rancang"] .rc-spec+.rc-spec{padding-inline-start:14px}
.pf[data-theme="rancang"] .rc-spec:last-child{box-shadow:none}
.pf[data-theme="rancang"] .rc-spec__label{color:var(--pf-muted);font:400 10.5px/1.3 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-spec__value{font-size:14.5px;font-weight:600;line-height:1.35}
.pf[data-theme="rancang"] .rc-spec--metric .rc-spec__value{color:var(--pf-accent-text);font-family:var(--pf-font-heading);font-size:18px}
.pf[data-theme="rancang"] .rc-fig__tags{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--pf-muted);font:400 11.5px/1.5 var(--pf-font-mono);letter-spacing:calc(.08em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-fig__tags>span::before{content:"+";content:"+"/"";margin-inline-end:6px;color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-fig__title{font-size:1.25rem}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-fig__summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:14.5px}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-fig__cover{--pf-cover-ratio:4/3}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-fig__specs{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr))}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-spec--metric{grid-column:1/-1;padding-inline-start:0;border-top:1px dashed var(--rc-major);box-shadow:none}
.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"] .rc-spec--year{box-shadow:none}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;border-top:1.5px solid var(--rc-line)}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link{grid-template-columns:88px minmax(0,1fr) minmax(0,280px);gap:0 36px;padding:32px 0;border-bottom:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link::before{content:counter(rc-fig,decimal-leading-zero);content:counter(rc-fig,decimal-leading-zero)/"";grid-column:1;grid-row:1;color:transparent;font:600 3rem/.9 var(--pf-font-heading);-webkit-text-stroke:1px var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__text{grid-column:2;grid-row:1}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__text::before{display:none}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__frame{grid-column:3;grid-row:1;align-self:start;padding:7px}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__frame::before{inset:-6px}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig[data-image="false"] .rc-fig__text{padding-top:0;border-top:0}
.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link:hover{background:linear-gradient(90deg,var(--pf-accent-soft),transparent 70%)}
.pf[data-theme="rancang"] .rc-services{display:grid;margin:0;padding:0;list-style:none;counter-reset:rc-svc}
.pf[data-theme="rancang"] .rc-services .pf-service{position:relative;display:grid;align-content:start;gap:10px;min-width:0;counter-increment:rc-svc}
.pf[data-theme="rancang"] .rc-services .pf-service::before{content:counter(rc-svc,decimal-leading-zero);content:counter(rc-svc,decimal-leading-zero)/"";color:var(--pf-accent-text);font:700 12px/1.6 var(--pf-font-mono);letter-spacing:calc(.14em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-service__head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 18px}
.pf[data-theme="rancang"] .pf-service h3{display:flex;align-items:center;gap:12px;font-size:1.35rem;font-weight:600;line-height:1.2}
.pf[data-theme="rancang"] .pf-service h3 .pf-icon{color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .pf-service__price{color:var(--pf-accent-text);font:400 13px/1.4 var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-service__desc{max-width:64ch;color:var(--pf-muted);line-height:1.65}
.pf[data-theme="rancang"] .pf-service__cta{display:inline-flex;align-items:center;gap:10px;width:fit-content;min-height:40px;color:var(--pf-accent-text);font:700 12px/1.3 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase;text-underline-offset:5px}
.pf[data-theme="rancang"] .rc-services[data-variant="list"]{border-top:1.5px solid var(--rc-line)}
.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service{grid-template-columns:44px minmax(0,1fr) auto;column-gap:24px;padding:28px 0;border-bottom:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service::before{grid-column:1;grid-row:1/span 2;font-size:13px}
.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service>*{grid-column:2}
.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service>.pf-service__cta{grid-column:3;grid-row:1/span 2;align-self:center;padding:0 16px;border:1px solid var(--rc-line);border-radius:var(--pf-radius-ctl);text-decoration:none}
.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service>.pf-service__cta:hover{background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px)}
.pf[data-theme="rancang"] .rc-services[data-variant="cards"]{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:36px}
.pf[data-theme="rancang"] .rc-services[data-variant="cards"] .pf-service{padding:24px 24px 22px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px) 0 0/100% 10px no-repeat,var(--rc-fill)}
.pf[data-theme="rancang"] .rc-services[data-variant="cards"] .pf-service::after{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross)}
.pf[data-theme="rancang"] .rc-services[data-variant="cards"] .pf-service__head{flex-direction:column;align-items:flex-start}
.pf[data-theme="rancang"] .rc-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:44px 32px;margin:0;padding:18px 0 0;list-style:none;counter-reset:rc-note}
.pf[data-theme="rancang"] .rc-quotes .pf-quote{position:relative;display:grid;align-content:start;gap:22px;min-width:0;padding:36px 26px 24px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--rc-fill);counter-increment:rc-note}
.pf[data-theme="rancang"] .rc-quotes .pf-quote::before{content:counter(rc-note);content:counter(rc-note)/"";position:absolute;top:-18px;inset-inline-start:22px;display:grid;place-items:center;width:36px;height:36px;border:1.5px solid var(--rc-line);border-radius:50%;background:var(--pf-bg);color:var(--pf-accent-text);font:700 13px/1 var(--pf-font-mono)}
.pf[data-theme="rancang"] .rc-quotes .pf-quote::after{content:"";position:absolute;top:0;inset-inline-start:58px;width:40px;height:1px;background:var(--rc-line)}
.pf[data-theme="rancang"] .rc-quotes blockquote{font-size:1.06rem;line-height:1.7}
.pf[data-theme="rancang"] .pf-person{padding-top:16px;border-top:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .pf-avatar{border:1px solid var(--rc-line);border-radius:var(--pf-radius-sm);font-family:var(--pf-font-mono)}
.pf[data-theme="rancang"] .pf-person__text span{font-family:var(--pf-font-mono);font-size:11.5px;letter-spacing:calc(.06em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-quote__source{color:var(--pf-muted);font:400 11.5px/1.4 var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1));text-underline-offset:3px}
.pf[data-theme="rancang"] .rc-quotes[data-variant="carousel"]{display:flex;overflow-x:auto;padding:20px 2px 16px;scroll-snap-type:x mandatory;scrollbar-color:var(--rc-line) transparent;scrollbar-width:thin}
.pf[data-theme="rancang"] .rc-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(86%,460px);scroll-snap-align:start}
.pf[data-theme="rancang"] .pf-logos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:0;overflow:hidden;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--rc-fill)}
.pf[data-theme="rancang"] .pf-logos>li{display:grid;min-width:0;box-shadow:1px 0 var(--rc-line),0 1px var(--rc-line),1px 1px var(--rc-line)}
.pf[data-theme="rancang"] .pf-logo{justify-content:center;min-height:96px;padding:18px;font:600 15px/1.25 var(--pf-font-heading);letter-spacing:calc(.04em * var(--rc-track,1));text-align:center;text-transform:uppercase}
.pf[data-theme="rancang"] .pf-logo img{height:34px;max-width:100%}
@media screen{:root[data-pf-scheme="dark"] .pf[data-theme="rancang"] .pf-logos[data-variant="grayscale"] .pf-logo img{filter:grayscale(1) invert(1);opacity:.78}:root[data-pf-scheme="dark"] .pf[data-theme="rancang"] .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:grayscale(1) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] .pf[data-theme="rancang"] .pf-logos[data-variant="grayscale"] .pf-logo img{filter:grayscale(1) invert(1);opacity:.78}:root[data-pf-scheme="auto"] .pf[data-theme="rancang"] .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:grayscale(1) invert(1);opacity:1}}
.pf[data-theme="rancang"] .rc-axis{display:grid;margin:0;padding:0;list-style:none}
.pf[data-theme="rancang"] .rc-axis>.rc-stn{display:grid;grid-template-columns:minmax(0,10rem) 24px minmax(0,1fr);column-gap:18px;min-width:0}
.pf[data-theme="rancang"] .rc-stn__when{grid-column:1;grid-row:1;position:relative;padding-top:3px;color:var(--pf-text);font:400 12.5px/1.5 var(--pf-font-mono);letter-spacing:calc(.04em * var(--rc-track,1));text-align:end;unicode-bidi:plaintext}
.pf[data-theme="rancang"] .rc-stn__body{grid-column:3;grid-row:1/span 2;display:grid;align-content:start;gap:6px;min-width:0}
.pf[data-theme="rancang"] .rc-stn__title{font:600 1.2rem/1.3 var(--pf-font-heading);unicode-bidi:plaintext}
.pf[data-theme="rancang"] .rc-stn__org{color:var(--pf-muted);font:400 12.5px/1.5 var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-stn__org a{color:inherit;text-underline-offset:3px}
.pf[data-theme="rancang"] .rc-stn__text{max-width:68ch;margin-top:6px;font-size:15.5px;line-height:1.7}
.pf[data-theme="rancang"] .rc-stn__roles{display:grid;gap:18px;margin:14px 0 0;padding:0;padding-inline-start:20px;border-inline-start:1px dashed var(--rc-line);list-style:none}
.pf[data-theme="rancang"] .rc-role{display:grid;gap:4px}
.pf[data-theme="rancang"] .rc-role__head{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px}
.pf[data-theme="rancang"] .rc-role .rc-stn__title{font-size:1.05rem}
.pf[data-theme="rancang"] .rc-role__when{color:var(--pf-muted);font:400 12px/1.5 var(--pf-font-mono)}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn>.rc-stn__body{padding-bottom:44px}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn:last-child>.rc-stn__body{padding-bottom:4px}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn::before{content:"";grid-column:2;grid-row:1/span 2;justify-self:center;width:15px;background:linear-gradient(var(--rc-line),var(--rc-line)) 50% 0/1px 100% no-repeat,repeating-linear-gradient(var(--rc-line) 0 1px,transparent 1px 12px) 50% 0/8px 100% no-repeat,repeating-linear-gradient(var(--rc-line) 0 1px,transparent 1px 60px) 50% 0/15px 100% no-repeat}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn::after{content:"";grid-column:2;grid-row:1;justify-self:center;align-self:start;width:12px;height:12px;margin-top:6px;border:1.5px solid var(--pf-accent-text);background:var(--pf-bg);rotate:45deg}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn:first-child::after{background:var(--pf-accent)}
.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"] .rc-stn__when::after{content:"";position:absolute;top:13px;inset-inline-end:-26px;width:18px;border-top:1px solid var(--rc-line)}
.pf[data-theme="rancang"] .rc-axis[data-variant="compact"]{border-top:1.5px solid var(--rc-line)}
.pf[data-theme="rancang"] .rc-axis[data-variant="compact"]>.rc-stn{grid-template-columns:minmax(0,10rem) minmax(0,1fr);column-gap:36px;padding:24px 0;border-bottom:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .rc-axis[data-variant="compact"] .rc-stn__when{text-align:start;color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .rc-axis[data-variant="compact"] .rc-stn__body{grid-column:2}
.pf[data-theme="rancang"] .rc-bom{display:grid;margin:0;padding:0;list-style:none;border-top:1.5px solid var(--rc-line);counter-reset:rc-part}
.pf[data-theme="rancang"] .rc-bom__row{display:grid;grid-template-columns:52px minmax(0,13rem) minmax(0,1fr) 44px;column-gap:24px;align-items:baseline;padding:16px 0;border-bottom:1px solid var(--rc-major);counter-increment:rc-part}
.pf[data-theme="rancang"] .rc-bom__row::before{content:counter(rc-part,decimal-leading-zero);content:counter(rc-part,decimal-leading-zero)/"";grid-column:1;color:var(--pf-accent-text);font:700 12px/1.5 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-bom__part{grid-column:2;font:600 1.08rem/1.3 var(--pf-font-heading)}
.pf[data-theme="rancang"] .rc-bom__spec{grid-column:3}
.pf[data-theme="rancang"] .rc-bom__qty{grid-column:4;color:var(--pf-muted);font:400 12px/1.5 var(--pf-font-mono);text-align:end}
.pf[data-theme="rancang"] .rc-parts{gap:10px}
.pf[data-theme="rancang"] .rc-parts li{display:inline-flex;align-items:center;gap:9px;padding:7px 13px 7px 10px;border-color:var(--rc-line);background:var(--rc-fill);font-size:13px}
.pf[data-theme="rancang"] .rc-parts li::before{content:"";flex:none;width:7px;height:7px;border:1px solid var(--pf-accent-text);border-radius:50%}
.pf[data-theme="rancang"] .rc-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:32px;margin-inline-start:var(--rc-indent);counter-increment:rc-sec;counter-reset:rc-sub}
.pf[data-theme="rancang"] .rc-extra{position:relative;display:grid;align-content:start;gap:16px;min-width:0;padding:22px 22px 24px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--rc-fill);counter-increment:rc-sub;scroll-margin-top:24px}
.pf[data-theme="rancang"] .rc-extra::before{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross)}
.pf[data-theme="rancang"] .rc-extra>.pf-extra__title{display:flex;align-items:baseline;gap:10px;margin:0;padding-bottom:12px;border-bottom:1px solid var(--rc-line);font:600 1.05rem/1.25 var(--pf-font-heading);letter-spacing:calc(.06em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .rc-extra>.pf-extra__title::before{content:counter(rc-sec,decimal-leading-zero) "." counter(rc-sub);content:counter(rc-sec,decimal-leading-zero) "." counter(rc-sub)/"";color:var(--pf-accent-text);font:700 11.5px/1 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-extralist{gap:12px}
.pf[data-theme="rancang"] .pf-extralist li b{font-weight:600}
.pf[data-theme="rancang"] .pf-extralist li span{font-family:var(--pf-font-mono);font-size:11.5px;letter-spacing:calc(.04em * var(--rc-track,1))}
.pf[data-theme="rancang"] .rc-custom__image{width:100%;max-height:560px;object-fit:cover;padding:10px;border:1px solid var(--rc-line);border-radius:var(--pf-radius);background:var(--pf-bg)}
.pf[data-theme="rancang"] .rc-contact{position:relative;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;padding:clamp(24px,4vw,48px);border:1.5px solid var(--rc-line);border-radius:var(--pf-radius-lg);background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px) 0 0/100% 12px no-repeat,var(--rc-fill)}
.pf[data-theme="rancang"] .rc-contact::before{content:"";position:absolute;inset:-8px;pointer-events:none;color:var(--rc-line);background:var(--rc-cross)}
.pf[data-theme="rancang"] .rc-contact>*{grid-column:1;margin-bottom:28px}
.pf[data-theme="rancang"] .rc-contact>:last-child{margin-bottom:0}
.pf[data-theme="rancang"] .rc-contact:has(>.pf-loc){grid-template-columns:minmax(0,1fr) minmax(0,340px);grid-template-rows:repeat(4,auto) 1fr;column-gap:clamp(32px,5vw,64px)}
.pf[data-theme="rancang"] .rc-contact>.pf-loc{grid-column:2;grid-row:1/-1;align-self:start;margin-bottom:0}
.pf[data-theme="rancang"] .rc-cta{max-width:24ch;font:600 clamp(1.6rem,1.2rem + 1.6vw,2.6rem)/1.12 var(--pf-font-heading);letter-spacing:calc(.005em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-contact-links{gap:0;border-top:1px solid var(--rc-line);font-size:var(--pf-text-sm)}
.pf[data-theme="rancang"] .pf-contact-links li{display:grid;grid-template-columns:minmax(0,9rem) minmax(0,1fr);gap:4px 16px;padding:12px 0;border-bottom:1px dashed var(--rc-line)}
.pf[data-theme="rancang"] .pf-contact-links span{min-width:0;font:400 11.5px/1.9 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-loc{gap:14px;padding:10px;border-color:var(--rc-line);border-radius:var(--pf-radius);background:var(--pf-bg)}
.pf[data-theme="rancang"] .pf-loc__map{border-radius:var(--pf-radius-sm)}
.pf[data-theme="rancang"] .pf-loc__map::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(var(--pf-accent),var(--pf-accent)) 50% 0/1px 100% no-repeat,linear-gradient(var(--pf-accent),var(--pf-accent)) 0 50%/100% 1px no-repeat;opacity:.55}
.pf[data-theme="rancang"] .pf-loc__pin{z-index:2}
.pf[data-theme="rancang"] .pf-loc__body{padding:4px 6px 6px}
.pf[data-theme="rancang"] .pf-loc__city b{text-transform:uppercase;letter-spacing:calc(.03em * var(--rc-track,1))}
.pf[data-theme="rancang"] :is(.pf-loc__time,.pf-loc__open){font-family:var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-loc .pf-chip{border:1px solid var(--rc-line);border-radius:var(--pf-radius-xs);background:none;font:400 11.5px/1.4 var(--pf-font-mono);letter-spacing:calc(.06em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-form label{font:400 11.5px/1.4 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-form input:not([type=hidden]),.pf[data-theme="rancang"] .pf-form textarea{border-width:1px;border-color:var(--rc-line);border-radius:var(--pf-radius-sm);background:var(--pf-bg);font-size:15px;text-transform:none;letter-spacing:0}
.pf[data-theme="rancang"] .pf-form__note{font-family:var(--pf-font-mono);font-size:11.5px}
.pf[data-theme="rancang"] .pf-metrics:not(.rc-readouts) .pf-metric__value{font-family:var(--pf-font-heading);font-weight:600;letter-spacing:0}
.pf[data-theme="rancang"] .pf-metrics:not(.rc-readouts) .pf-metric__label{font-family:var(--pf-font-mono);font-size:11.5px;letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-metrics[data-variant="kpi"]:not(.rc-readouts) .pf-metric{border-color:var(--rc-line);border-radius:var(--pf-radius);background:var(--rc-fill)}
.pf[data-theme="rancang"] .pf-metrics[data-variant="big"]:not(.rc-readouts) .pf-metric{padding-top:14px;border-top:1px solid var(--rc-line)}
.pf[data-theme="rancang"] .pf-metric__bar i{border-radius:var(--pf-radius-xs);background:repeating-linear-gradient(-45deg,var(--pf-muted) 0 1px,transparent 1px 4px);box-shadow:inset 0 0 0 1px var(--pf-muted)}
.pf[data-theme="rancang"] .pf-metric__bar--after i{background:var(--pf-accent);box-shadow:none}
.pf[data-theme="rancang"] .pf-metric__progress{height:8px;border-radius:var(--pf-radius-xs);background:repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 8px)}
.pf[data-theme="rancang"] :is(.pf-metric__context,.pf-metric__bar){font-family:var(--pf-font-mono)}
.pf[data-theme="rancang"] .pf-trend{border-radius:var(--pf-radius-xs);font-family:var(--pf-font-mono)}
.pf[data-theme="rancang"] .pf-work-metric{border-radius:var(--pf-radius-xs);font-family:var(--pf-font-mono)}
.pf[data-theme="rancang"] :is(.pf-pdf,.pf-link,.pf-embed__open){border-color:var(--rc-line);background:var(--rc-fill)}
.pf[data-theme="rancang"] .pf-video{outline:1px solid var(--rc-line);outline-offset:8px}
.pf[data-theme="rancang"] .pf-video__play>span{border-radius:var(--pf-radius-ctl)}
.pf[data-theme="rancang"] .pf-embed__media{background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 7px),var(--pf-surface)}
.pf[data-theme="rancang"] :is(.pf-link__domain,.pf-pdf__text>span,.pf-embed__note,.pf-embed__action,.pf-embed__provider){font-family:var(--pf-font-mono);letter-spacing:calc(.04em * var(--rc-track,1))}
.pf[data-theme="rancang"] :is(.pf-gallery img,.pf-zoom){border-radius:var(--pf-radius-sm)}
.pf[data-theme="rancang"] .pf-gallery img{outline:1px solid var(--rc-line);outline-offset:5px}
.pf[data-theme="rancang"] .pf-gallery figcaption{font-family:var(--pf-font-mono);letter-spacing:calc(.04em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-workpage{max-width:980px;gap:44px;padding-block:12px 24px}
.pf[data-theme="rancang"] .pf-workpage__back{border-color:var(--rc-line);border-radius:var(--pf-radius-ctl);background:var(--pf-bg);font:400 12px/1 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-workpage__back:hover{border-color:var(--pf-text);background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px),var(--pf-bg)}
.pf[data-theme="rancang"] .pf-detail__head{gap:18px;padding-bottom:4px}
.pf[data-theme="rancang"] .pf-detail__head::before{content:"";order:-1;height:15px;padding-inline:6px;color:var(--rc-line);background:linear-gradient(currentColor,currentColor) 6px 50%/1px 15px no-repeat,linear-gradient(currentColor,currentColor) calc(100% - 6px) 50%/1px 15px no-repeat,linear-gradient(currentColor,currentColor) 50% 50%/calc(100% - 12px) 1px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) 1px 50%/11px 11px no-repeat,linear-gradient(-45deg,transparent 45%,currentColor 45% 55%,transparent 55%) calc(100% - 1px) 50%/11px 11px no-repeat}
.pf[data-theme="rancang"] .pf-detail__title{font-size:clamp(2.4rem,1.6rem + 3.2vw,4.25rem);font-weight:700;line-height:.98;letter-spacing:0;text-transform:uppercase}
.pf[data-theme="rancang"] .pf-detail__summary{max-width:60ch;font-size:clamp(1.1rem,1rem + .4vw,1.3rem);line-height:1.6}
.pf[data-theme="rancang"] .pf-detail__meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:0;border-block:1px solid var(--rc-line);font:400 11px/1.4 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-detail__meta span{display:grid;gap:4px;padding:12px 16px 12px 0;box-shadow:inset -1px 0 var(--rc-major)}
.pf[data-theme="rancang"] .pf-detail__meta span:last-child{box-shadow:none}
.pf[data-theme="rancang"] .pf-detail__meta span+span{padding-inline-start:16px}
.pf[data-theme="rancang"] .pf-detail__meta b{font:600 15px/1.35 var(--pf-font-body);letter-spacing:0;text-transform:none}
.pf[data-theme="rancang"] .pf-detail__hero{margin:10px;outline:1px solid var(--rc-line);outline-offset:9px}
.pf[data-theme="rancang"] .pf-workpage .pf-prose{max-width:70ch;font-size:17px;line-height:1.75}
.pf[data-theme="rancang"] .pf-workpage .pf-prose :is(h2,h3,h4){margin-top:1.8em;font-weight:600;letter-spacing:calc(.03em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-workpage .pf-prose>:is(h2,h3,h4):first-child{margin-top:0}
.pf[data-theme="rancang"] .pf-workpage .pf-prose h2::before{content:"\2014  ";content:"\2014  "/"";color:var(--pf-accent-text)}
.pf[data-theme="rancang"] .pf-workpage__more{gap:0;padding-top:0;border-top:1.5px solid var(--rc-line)}
.pf[data-theme="rancang"] .pf-workpage__step{padding:20px 22px;border:0;border-bottom:1px solid var(--rc-line);border-radius:0;box-shadow:inset -1px 0 var(--rc-major)}
.pf[data-theme="rancang"] .pf-workpage__step:hover{background:repeating-linear-gradient(-45deg,var(--rc-hatch) 0 1px,transparent 1px 6px)}
.pf[data-theme="rancang"] .pf-workpage__step span{color:var(--pf-accent-text);font:400 11.5px/1.4 var(--pf-font-mono);letter-spacing:calc(.12em * var(--rc-track,1))}
.pf[data-theme="rancang"] .pf-workpage__step b{font-size:1.25rem;font-weight:600}
.pf[data-theme="rancang"] .pf-foot{padding-block:28px 44px;background:linear-gradient(var(--rc-line),var(--rc-line)) 50% 0/calc(100% - 2 * var(--pf-gutter)) 1px no-repeat,repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 8px) 50% 0/calc(100% - 2 * var(--pf-gutter)) 5px no-repeat;font:400 11.5px/1.5 var(--pf-font-mono);letter-spacing:calc(.1em * var(--rc-track,1));text-transform:uppercase}
.pf[data-theme="rancang"] .pf-badge{border-color:var(--rc-line);border-radius:var(--pf-radius-ctl);background:var(--pf-bg);letter-spacing:calc(.06em * var(--rc-track,1))}
@media (max-width:960px){.pf[data-theme="rancang"] .rc-hero{grid-template-columns:minmax(0,1fr) minmax(0,280px)}.pf[data-theme="rancang"] .rc-hero[data-variant="photo-left"]{grid-template-columns:minmax(0,260px) minmax(0,1fr)}.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"]{grid-template-columns:minmax(0,1fr)}.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"]{grid-template-columns:repeat(2,minmax(0,1fr))}.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link{grid-template-columns:64px minmax(0,1fr) minmax(0,200px);gap:0 24px}}
@media (max-width:760px){.pf[data-theme="rancang"]{--rc-gap:76px;--rc-bubble:40px;--rc-indent:0px;--rc-grid:20px}.pf[data-theme="rancang"]::before{inset:5px;box-shadow:none}.pf[data-theme="rancang"]::after{inset:5px;background:repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 25%) 0 0/100% 5px no-repeat,repeating-linear-gradient(90deg,var(--rc-line) 0 1px,transparent 1px 25%) 0 100%/100% 5px no-repeat}.pf[data-theme="rancang"] .rc-top{padding-block:10px 12px}.pf[data-theme="rancang"] .rc-main{padding-top:24px}.pf[data-theme="rancang"] .rc-hero,.pf[data-theme="rancang"] .rc-hero[data-variant]{grid-template-columns:minmax(0,1fr);grid-template-rows:none;grid-template-areas:"title" "photo" "notes" "tb";gap:28px;padding:22px 18px}.pf[data-theme="rancang"] .rc-hero::before{inset:-6px}.pf[data-theme="rancang"] .rc-name,.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"] .rc-name{font-size:max(1.6rem,min(3.4rem,calc(100cqi / (var(--name-word) * .7))))}.pf[data-theme="rancang"] .rc-photo{width:min(100%,250px)}.pf[data-theme="rancang"] .rc-headline{gap:10px}.pf[data-theme="rancang"] .rc-headline::before{width:16px}.pf[data-theme="rancang"] .rc-tb{grid-template-columns:60px minmax(0,1fr) minmax(0,1fr)}.pf[data-theme="rancang"] .rc-tb .pf-chips{grid-column:2/-1;grid-auto-flow:row}.pf[data-theme="rancang"] .rc-tb__cell--year{grid-row:2;grid-column:2}.pf[data-theme="rancang"] .rc-tb__cell--sheet{grid-row:2;grid-column:3}.pf[data-theme="rancang"] .rc-tb .pf-opento{grid-row:3;grid-column:1/-1}.pf[data-theme="rancang"] .rc-hero::after{display:none}.pf[data-theme="rancang"] .rc-photo__img{min-height:0;aspect-ratio:4/5}.pf[data-theme="rancang"] .rc-tb__mark{font-size:1.15rem}.pf[data-theme="rancang"] :is(.rc-tb .pf-chip,.rc-tb__cell){min-height:52px;padding:20px 12px 9px;font-size:12.5px}.pf[data-theme="rancang"] .rc-hero[data-variant="big-name"] .rc-hero__notes{grid-template-columns:minmax(0,1fr)}.pf[data-theme="rancang"] .rc-hero__notes .pf-btns{width:100%}.pf[data-theme="rancang"] .rc-hero__notes .pf-btn{flex:1 1 auto}.pf[data-theme="rancang"] .rc-hero+.rc-readouts{margin-top:calc(20px - var(--rc-gap))}.pf[data-theme="rancang"] .rc-readouts.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.pf[data-theme="rancang"] .rc-readouts .pf-metric{padding:16px 16px 28px}.pf[data-theme="rancang"] .rc-readouts .pf-metric::after{inset-inline:16px;bottom:10px}.pf[data-theme="rancang"] .rc-readouts .pf-metric__value{font-size:1.75rem}.pf[data-theme="rancang"] .rc-section::before{display:none}.pf[data-theme="rancang"] .rc-section>.pf-section__title{gap:12px;font-size:1.4rem}.pf[data-theme="rancang"] .rc-section>.pf-section__title::before{font-size:12px}.pf[data-theme="rancang"] .rc-figs,.pf[data-theme="rancang"] .rc-figs[data-variant="grid-3"]{grid-template-columns:minmax(0,1fr);gap:48px}.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link{grid-template-columns:44px minmax(0,1fr);gap:16px 14px;padding:24px 0}.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__link::before{font-size:1.9rem}.pf[data-theme="rancang"] .rc-figs[data-variant="list"] .rc-fig__frame{grid-column:2;grid-row:2}.pf[data-theme="rancang"] .rc-spec{padding-inline-end:10px}.pf[data-theme="rancang"] .rc-spec+.rc-spec{padding-inline-start:10px}.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service{grid-template-columns:36px minmax(0,1fr);column-gap:12px;padding:22px 0}.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service::before{grid-row:1/span 3}.pf[data-theme="rancang"] .rc-services[data-variant="list"] .pf-service>.pf-service__cta{grid-column:2;grid-row:auto;justify-self:start}.pf[data-theme="rancang"] .rc-quotes .pf-quote{padding:32px 20px 20px}.pf[data-theme="rancang"] .pf-logos{grid-template-columns:repeat(2,minmax(0,1fr))}.pf[data-theme="rancang"] .pf-logo{min-height:76px;padding:12px}.pf[data-theme="rancang"] .rc-axis>.rc-stn{grid-template-columns:16px minmax(0,1fr);column-gap:14px}.pf[data-theme="rancang"] .rc-stn__when{grid-column:2;grid-row:1;padding-top:0;text-align:start}.pf[data-theme="rancang"] .rc-stn__body{grid-column:2;grid-row:2}.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn::before{grid-column:1}.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn::after{grid-column:1;margin-top:5px}.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"] .rc-stn__when::after{display:none}.pf[data-theme="rancang"] .rc-axis[data-variant="timeline"]>.rc-stn>.rc-stn__body{padding-bottom:36px}.pf[data-theme="rancang"] .rc-axis[data-variant="compact"]>.rc-stn{grid-template-columns:minmax(0,1fr);row-gap:6px;padding:20px 0}.pf[data-theme="rancang"] .rc-axis[data-variant="compact"] .rc-stn__when,.pf[data-theme="rancang"] .rc-axis[data-variant="compact"] .rc-stn__body{grid-column:1}.pf[data-theme="rancang"] .rc-bom__row{grid-template-columns:36px minmax(0,1fr);row-gap:10px;column-gap:12px}.pf[data-theme="rancang"] .rc-bom__row::before{grid-row:1/span 2}.pf[data-theme="rancang"] .rc-bom__part,.pf[data-theme="rancang"] .rc-bom__spec{grid-column:2}.pf[data-theme="rancang"] .rc-bom__qty{display:none}.pf[data-theme="rancang"] .rc-extras{gap:28px}.pf[data-theme="rancang"] .rc-contact{padding:24px 18px}.pf[data-theme="rancang"] .rc-contact:has(>.pf-loc){grid-template-columns:minmax(0,1fr);grid-template-rows:none}.pf[data-theme="rancang"] .rc-contact>.pf-loc{grid-column:1;grid-row:auto}.pf[data-theme="rancang"] .pf-contact-links li{grid-template-columns:minmax(0,1fr);gap:0}.pf[data-theme="rancang"] .pf-detail__hero{margin:6px;outline-offset:6px}.pf[data-theme="rancang"] .pf-video{outline-offset:5px}}
@media (prefers-reduced-motion:reduce){.pf[data-theme="rancang"] .rc-dim{animation:none}.pf[data-theme="rancang"] .rc-fig__frame::before{transition:none}.pf[data-theme="rancang"] .rc-fig__link:hover .rc-fig__frame::before{inset:-8px}}
@media print{.pf[data-theme="rancang"]{background:none}.pf[data-theme="rancang"]::before,.pf[data-theme="rancang"]::after,.pf[data-theme="rancang"] .rc-section::before{display:none}.pf[data-theme="rancang"] .rc-photo__img{mix-blend-mode:normal}.pf[data-theme="rancang"] :is(.rc-hero,.rc-tb,.rc-fig,.rc-stn,.rc-bom__row,.rc-extra,.pf-quote,.pf-service){break-inside:avoid}.pf[data-theme="rancang"] .rc-dim{animation:none}}
`;
