/**
 * Sisi: a split screen. From 1024 px the home page is two columns: the side panel (`ss-side`, who the person is)
 * sticks while the content (`ss-flow`) scrolls beside a full-height hairline. Up to a 1280 × 760 screen the header
 * stays a sticky bar on top; on a larger one, without a chosen navigation design, the header is laid over the panel's column in the same cell of the page's grid, so its links sit at the panel's foot as a
 * vertical index whose line grows for the section on screen (`aria-current`); the panel keeps room for them
 * (`--ss-navh`, from `--ss-links`). With `data-nav` the shared designs own the header and the panel only clears it.
 * Under 1024 px it is one 720 px column. Small mono labels (`--pf-font-mono`), numbered sections and hairlines carry
 * the rhythm; rows dim their neighbours under the pointer. Scoped entirely to `.pf[data-theme="sisi"]`; prefix `ss-`.
 */
export const SISI_CSS = String.raw`
.pf[data-theme="sisi"]{--pf-max-width:720px;--pf-radius:10px;--pf-radius-xs:4px;--pf-radius-sm:6px;--pf-radius-lg:16px;--pf-radius-ctl:8px;--ss-gutter:clamp(20px,4vw,64px);--ss-gap:clamp(56px,6vw,112px);--ss-track:.07em;--ss-mono:500 12px/1.45 var(--pf-font-mono);--ss-hair:1px solid var(--pf-border);--ss-quiet:color-mix(in oklab,var(--pf-text) 4%,transparent);background:var(--pf-bg)}
.pf[data-theme="sisi"]:dir(rtl){--ss-track:0;--ss-mono:500 12.5px/1.5 var(--pf-font-body)}
.pf[data-theme="sisi"] :is(.ss-head,.ss-main,.pf-foot){max-width:calc(var(--pf-max-width) + 2 * var(--ss-gutter));padding-inline:max(var(--ss-gutter),env(safe-area-inset-left,0px))}
.pf[data-theme="sisi"] .ss-head .pf-nav{min-height:64px;border-bottom:var(--ss-hair)}
.pf[data-theme="sisi"] .ss-brand{gap:12px;font:600 15px/1.2 var(--pf-font-heading);letter-spacing:-.01em}
.pf[data-theme="sisi"] .ss-mono{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:var(--pf-radius-sm);background:var(--pf-text);color:var(--pf-bg);font:600 11px/1 var(--pf-font-mono)}
.pf[data-theme="sisi"] .pf-nav__links{gap:clamp(16px,2.4vw,28px)}
.pf[data-theme="sisi"] .pf-nav__links a{font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-menu>summary{min-height:40px;padding:0 12px;border-radius:var(--pf-radius-ctl);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-menu__list{border-radius:var(--pf-radius);box-shadow:0 18px 48px -12px rgb(0 0 0/.22)}
.pf[data-theme="sisi"] .pf-btn{min-height:44px;padding:.6em 1.15em;border-width:1px;border-radius:var(--pf-radius-ctl);font-size:14.5px}
.pf[data-theme="sisi"] .pf-btn--secondary{background:var(--pf-surface)}
.pf[data-theme="sisi"] .ss-side{display:grid;align-content:start;gap:24px;min-width:0;padding-block:clamp(36px,9vw,64px) clamp(48px,10vw,72px)}
.pf[data-theme="sisi"] .ss-side[data-bg]:not([data-bg="plain"]){margin-top:20px;padding:clamp(24px,6vw,40px);border-radius:var(--pf-radius-lg);background:var(--pf-hero-bg)}
.pf[data-theme="sisi"] .ss-side__body{container-type:inline-size;display:grid;align-content:start;gap:24px;min-width:0}
.pf[data-theme="sisi"] .ss-side__body>*{max-width:100%}
.pf[data-theme="sisi"] .ss-id{display:grid;justify-items:start;gap:12px;min-width:0}
.pf[data-theme="sisi"] .ss-id>*{max-width:100%}
.pf[data-theme="sisi"] .ss-photo{width:72px;height:72px;margin-bottom:12px;border-radius:var(--pf-radius-lg);object-fit:cover;box-shadow:0 0 0 1px color-mix(in oklab,var(--pf-text) 10%,transparent)}
.pf[data-theme="sisi"] .ss-name{font-size:max(1.75rem,min(clamp(2.5rem,1.5rem + 3.4vw,4rem),var(--ss-cap,99rem),calc(100cqi / (var(--name-word) * .58))));font-weight:600;line-height:1;letter-spacing:-.045em}
.pf[data-theme="sisi"] .ss-headline{font-size:clamp(1.0625rem,1rem + .3vw,1.1875rem);font-weight:500;line-height:1.4;letter-spacing:-.01em}
.pf[data-theme="sisi"] .ss-greeting{max-width:40ch;color:var(--pf-muted);line-height:1.6}
.pf[data-theme="sisi"] .ss-status{display:grid;justify-items:start;gap:12px;padding-top:20px;border-top:var(--ss-hair)}
.pf[data-theme="sisi"] .ss-side .pf-chips{gap:8px}
.pf[data-theme="sisi"] .ss-side .pf-chip{padding:5px 10px;border:var(--ss-hair);border-radius:var(--pf-radius-ctl);background:color-mix(in oklab,var(--pf-surface) 70%,transparent);color:var(--pf-muted);font:var(--ss-mono)}
.pf[data-theme="sisi"] .ss-side .pf-chip--open{color:var(--pf-text)}
.pf[data-theme="sisi"] .ss-side .pf-chip--open::before{animation:ss-pulse 2.6s ease-out infinite}
@keyframes ss-pulse{0%{box-shadow:0 0 0 0 color-mix(in oklab,var(--pf-positive) 45%,transparent)}70%,100%{box-shadow:0 0 0 7px color-mix(in oklab,var(--pf-positive) 0%,transparent)}}
.pf[data-theme="sisi"] .ss-side .pf-opento{max-width:48ch}
.pf[data-theme="sisi"] .ss-side .pf-btns{gap:10px}
.pf[data-theme="sisi"] .ss-side[data-variant="photo-left"][data-photo] .ss-id{grid-template-columns:auto minmax(0,1fr);align-items:center;gap:6px 20px}
.pf[data-theme="sisi"] .ss-side[data-variant="photo-left"][data-photo] .ss-photo{grid-row:1/span 2;width:clamp(76px,22cqi,104px);height:auto;aspect-ratio:1;margin:0}
.pf[data-theme="sisi"] .ss-side[data-variant="photo-left"][data-photo] .ss-name{font-size:max(1.5rem,min(clamp(2rem,1.4rem + 2vw,2.75rem),var(--ss-cap,99rem),calc((100cqi - 124px) / (var(--name-word) * .58))))}
.pf[data-theme="sisi"] .ss-side[data-variant="photo-left"][data-photo] .ss-headline{grid-column:2;align-self:start}
.pf[data-theme="sisi"] .ss-side[data-variant="big-name"] .ss-id{grid-template-columns:auto minmax(0,1fr);align-items:center;gap:20px 12px}
.pf[data-theme="sisi"] .ss-side[data-variant="big-name"] .ss-name{grid-column:1/-1;grid-row:1;font-size:max(2rem,min(clamp(3.25rem,1.4rem + 5.2vw,6rem),calc(var(--ss-cap,99rem) * 1.4),calc(100cqi / (var(--name-word) * .56))));line-height:.92;letter-spacing:-.055em}
.pf[data-theme="sisi"] .ss-side[data-variant="big-name"] .ss-photo{grid-row:2;width:44px;height:44px;margin:0;border-radius:50%}
.pf[data-theme="sisi"] .ss-side[data-variant="big-name"] .ss-headline{grid-column:2;grid-row:2}
.pf[data-theme="sisi"] .ss-side[data-variant="big-name"]:not([data-photo]) .ss-headline{grid-column:1/-1}
.pf[data-theme="sisi"] .ss-flow{container-type:inline-size;display:grid;gap:clamp(72px,14vw,112px);min-width:0;padding-block:8px clamp(72px,12vw,112px)}
.pf[data-theme="sisi"] .ss-glance.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:0;overflow:hidden;border-block:var(--ss-hair)}
.pf[data-theme="sisi"] .ss-glance .pf-metric{gap:10px;margin:0 0 -1px -1px;padding:18px 18px 16px;border-inline-start:var(--ss-hair);border-bottom:var(--ss-hair)}
.pf[data-theme="sisi"]:dir(rtl) .ss-glance .pf-metric{margin:0 -1px -1px 0}
.pf[data-theme="sisi"] .ss-glance .pf-metric:nth-child(odd):last-child{grid-column:1/-1}
@container (min-width:540px){.pf[data-theme="sisi"] .ss-glance.pf-metrics{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.pf[data-theme="sisi"] .ss-glance .pf-metric:nth-child(odd):last-child{grid-column:auto}}
.pf[data-theme="sisi"] .ss-glance .pf-metric__row{order:1}
.pf[data-theme="sisi"] .ss-glance .pf-metric__value{color:var(--pf-text);font:500 clamp(1.625rem,1.3rem + 1.3vw,2.25rem)/1 var(--pf-font-heading);letter-spacing:-.04em}
.pf[data-theme="sisi"] .ss-glance .pf-metric__label{order:2;color:var(--pf-muted);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .ss-sec{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:baseline;gap:28px 14px;min-width:0;scroll-margin-top:var(--ss-scroll,32px)}
.pf[data-theme="sisi"] .ss-num{grid-area:1/1;color:var(--pf-accent-text);font:var(--ss-mono);font-variant-numeric:tabular-nums}
.pf[data-theme="sisi"] .ss-sec>.pf-section__title{grid-area:1/2;display:flex;align-items:center;gap:18px;font-size:clamp(1.25rem,1.1rem + .5vw,1.5rem);font-weight:600;letter-spacing:-.025em}
.pf[data-theme="sisi"] .ss-sec>.pf-section__title::after{content:"";flex:1 1 32px;height:1px;background:var(--pf-border)}
.pf[data-theme="sisi"] .ss-body{display:grid;grid-column:1/-1;gap:24px;min-width:0}
.pf[data-theme="sisi"] .ss-lead{max-width:62ch;color:var(--pf-muted)}
.pf[data-theme="sisi"] .ss-lead>p:first-child{color:var(--pf-text);font-size:clamp(1.125rem,1.05rem + .35vw,1.3125rem);line-height:1.55;letter-spacing:-.012em}
.pf[data-theme="sisi"] .ss-lead strong{color:var(--pf-text);font-weight:600}
.pf[data-theme="sisi"] .pf-prose a{color:var(--pf-text);text-decoration-color:var(--pf-accent);text-decoration-thickness:1px;text-underline-offset:4px}
.pf[data-theme="sisi"] .ss-works{display:grid;gap:4px;margin:0;padding:0;list-style:none}
.pf[data-theme="sisi"] .ss-work{min-width:0;transition:opacity .3s}
.pf[data-theme="sisi"] .ss-work__link{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:18px;height:100%;border:1px solid transparent;border-radius:var(--pf-radius);color:inherit;text-decoration:none;transition:background-color .25s,border-color .25s}
.pf[data-theme="sisi"] .ss-works[data-variant="list"] .ss-work__link{padding-block:20px}
.pf[data-theme="sisi"] .ss-works[data-variant="list"] [data-image="true"] .ss-work__link{grid-template-columns:clamp(84px,26%,176px) minmax(0,1fr);gap:clamp(14px,3vw,24px)}
.pf[data-theme="sisi"] .ss-works[data-variant="list"] .ss-work+.ss-work{border-top:var(--ss-hair)}
.pf[data-theme="sisi"] .ss-work__cover{--pf-cover-ratio:4/3;border-radius:var(--pf-radius-sm);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pf-text) 8%,transparent)}
.pf[data-theme="sisi"] .ss-work__cover img{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.pf[data-theme="sisi"] .ss-work__link:is(:hover,:focus-visible) .ss-work__cover img{transform:scale(1.035)}
.pf[data-theme="sisi"] .ss-work__text{display:grid;align-content:start;justify-items:start;gap:8px;min-width:0}
.pf[data-theme="sisi"] .ss-work__meta{color:var(--pf-muted);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .ss-work__title{font-size:1.125rem;font-weight:600;line-height:1.3;letter-spacing:-.015em;transition:color .2s}
.pf[data-theme="sisi"] .ss-arrow{width:.85em;height:.85em;margin-inline-start:.35em;vertical-align:-.06em;rotate:-45deg;transition:translate .25s}
.pf[data-theme="sisi"]:dir(rtl) .ss-arrow{rotate:45deg}
.pf[data-theme="sisi"] .ss-work__link:is(:hover,:focus-visible) .ss-work__title{color:var(--pf-accent-text)}
.pf[data-theme="sisi"] .ss-work__link:is(:hover,:focus-visible) .ss-arrow{translate:3px -3px}
.pf[data-theme="sisi"]:dir(rtl) .ss-work__link:is(:hover,:focus-visible) .ss-arrow{translate:-3px -3px}
.pf[data-theme="sisi"] .ss-work__summary{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.55}
.pf[data-theme="sisi"] .ss-work__tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.pf[data-theme="sisi"] .ss-work__tags>span{padding:2px 8px;border-radius:var(--pf-radius-xs);background:var(--pf-accent-soft);color:var(--pf-accent-text-soft);font:500 11.5px/1.6 var(--pf-font-mono)}
.pf[data-theme="sisi"] .pf-work-metric{margin-top:2px;padding:0;border-radius:0;background:none;color:var(--pf-muted);font-size:13px}
.pf[data-theme="sisi"] .pf-work-metric b{color:var(--pf-text);font:600 15px/1 var(--pf-font-mono)}
.pf[data-theme="sisi"] .ss-works:not([data-variant="list"]){gap:44px 24px}
.pf[data-theme="sisi"] .ss-works:not([data-variant="list"]) [data-image="false"] .ss-work__link{padding:22px;border-color:var(--pf-border);background:var(--pf-surface)}
.pf[data-theme="sisi"] .ss-works[data-variant="featured-grid"]>.ss-work:first-child{grid-column:1/-1}
.pf[data-theme="sisi"] .ss-works[data-variant="featured-grid"]>.ss-work:first-child .ss-work__cover{--pf-cover-ratio:16/9}
.pf[data-theme="sisi"] .ss-works[data-variant="featured-grid"]>.ss-work:first-child .ss-work__title{font-size:clamp(1.375rem,1.2rem + .7vw,1.75rem);letter-spacing:-.025em}
.pf[data-theme="sisi"] .ss-services{display:grid;margin:0;padding:0;list-style:none;counter-reset:ss-service}
.pf[data-theme="sisi"] .pf-service{counter-increment:ss-service;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 18px;padding-block:22px;border-top:var(--ss-hair);transition:opacity .3s}
.pf[data-theme="sisi"] .pf-service:last-child{border-bottom:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-service::before{content:counter(ss-service,decimal-leading-zero);content:counter(ss-service,decimal-leading-zero)/"";grid-row:1/span 3;padding-top:.3em;color:var(--pf-muted);font:var(--ss-mono)}
.pf[data-theme="sisi"] .pf-service>*{grid-column:2}
.pf[data-theme="sisi"] .pf-service__head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px}
.pf[data-theme="sisi"] .pf-service h3{display:flex;align-items:center;gap:10px;font-size:1.0625rem;font-weight:600;letter-spacing:-.01em}
.pf[data-theme="sisi"] .pf-service h3 svg{width:20px;height:20px;color:var(--pf-accent-text)}
.pf[data-theme="sisi"] .pf-service__price{color:var(--pf-text);font:var(--ss-mono);font-variant-numeric:tabular-nums}
.pf[data-theme="sisi"] .pf-service__desc{max-width:60ch;color:var(--pf-muted);font-size:var(--pf-text-sm)}
.pf[data-theme="sisi"] .pf-service__cta{justify-self:start;display:inline-flex;align-items:center;gap:6px;margin-top:2px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:600;text-decoration:none}
.pf[data-theme="sisi"] .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
.pf[data-theme="sisi"] .ss-services[data-variant="cards"]{gap:12px}
.pf[data-theme="sisi"] .ss-services[data-variant="cards"] .pf-service{grid-template-columns:minmax(0,1fr);align-content:start;gap:10px;padding:22px;border:var(--ss-hair);border-radius:var(--pf-radius);background:var(--pf-surface)}
.pf[data-theme="sisi"] .ss-services[data-variant="cards"] .pf-service::before{grid-row:auto;padding:0 0 6px;color:var(--pf-accent-text)}
.pf[data-theme="sisi"] .ss-services[data-variant="cards"] .pf-service>*{grid-column:1}
.pf[data-theme="sisi"] .ss-quotes{display:grid;gap:12px;margin:0;padding:0;list-style:none}
.pf[data-theme="sisi"] .ss-quotes .pf-quote{display:flex;flex-direction:column;gap:22px;padding:24px;border:var(--ss-hair);border-radius:var(--pf-radius-lg);background:var(--pf-surface)}
.pf[data-theme="sisi"] .ss-quotes blockquote{flex:1;font:400 1.0625rem/1.6 var(--pf-font-heading);letter-spacing:-.006em}
.pf[data-theme="sisi"] .ss-quotes blockquote::before{content:"\201C";content:"\201C"/"";display:block;height:.5em;margin-bottom:10px;color:var(--pf-accent-text);font:500 2.5rem/1 var(--pf-font-heading)}
.pf[data-theme="sisi"] .pf-quote__source{align-self:start;margin-top:-12px;color:var(--pf-muted);font:var(--ss-mono);text-underline-offset:3px}
.pf[data-theme="sisi"] .ss-quotes[data-variant="carousel"]{display:flex;gap:12px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;padding-bottom:14px;scrollbar-width:thin}
.pf[data-theme="sisi"] .ss-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(86%,440px);scroll-snap-align:start;background:transparent}
.pf[data-theme="sisi"] .ss-quotes[data-variant="carousel"] blockquote{font-size:1.1875rem;line-height:1.5}
.pf[data-theme="sisi"] .pf-logos{gap:20px clamp(28px,5vw,48px);padding-block:26px;border-block:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-logo{font-size:15px;font-weight:600}
@media screen{:root[data-pf-scheme="dark"] .pf[data-theme="sisi"] .pf-logos[data-variant="grayscale"] .pf-logo img{filter:grayscale(1) invert(1);opacity:.7}:root[data-pf-scheme="dark"] .pf[data-theme="sisi"] .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:grayscale(1) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] .pf[data-theme="sisi"] .pf-logos[data-variant="grayscale"] .pf-logo img{filter:grayscale(1) invert(1);opacity:.7}:root[data-pf-scheme="auto"] .pf[data-theme="sisi"] .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:grayscale(1) invert(1);opacity:1}}
.pf[data-theme="sisi"] .pf-logo img{height:32px;max-width:120px}
.pf[data-theme="sisi"] .pf-cvlist{gap:0}
.pf[data-theme="sisi"] .pf-cvitem{transition:opacity .3s}
.pf[data-theme="sisi"] .pf-cvitem__role{font-size:1.0625rem;font-weight:600;letter-spacing:-.01em}
.pf[data-theme="sisi"] .pf-cvitem__when{color:var(--pf-muted);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-cvitem__org{font-size:var(--pf-text-sm)}
.pf[data-theme="sisi"] .pf-cvitem__org a{color:var(--pf-text);text-decoration-color:var(--pf-border)}
.pf[data-theme="sisi"] .pf-cvitem .pf-prose{max-width:62ch;color:var(--pf-muted)}
.pf[data-theme="sisi"] .pf-cvitem__roles{gap:14px;margin-top:14px;padding-inline-start:16px;border-inline-start:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md);font-weight:500}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem{position:relative;margin:0;padding:0 0 36px;padding-inline-start:28px;border:0}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:0;top:.42em;width:9px;height:9px;border:1.5px solid var(--pf-muted);background:var(--pf-bg)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{border-color:var(--pf-accent);background:var(--pf-accent);box-shadow:0 0 0 4px var(--pf-accent-soft)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem:not(:last-child)::after{content:"";position:absolute;inset-inline-start:4px;top:calc(.42em + 16px);bottom:6px;width:1px;background:var(--pf-border)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>.pf-cvitem__head{flex-direction:column-reverse;align-items:flex-start;gap:4px}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="compact"]>.pf-cvitem{padding-block:18px;border-top:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="compact"]>.pf-cvitem:last-child{border-bottom:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="compact"] .pf-cvitem__role{font-size:var(--pf-text-md)}
.pf[data-theme="sisi"] .pf-cvlist:not([data-variant]) .pf-cvitem+.pf-cvitem{padding-top:20px;border-top:var(--ss-hair);margin-top:20px}
.pf[data-theme="sisi"] .ss-body .pf-tags{gap:8px}
.pf[data-theme="sisi"] .ss-body .pf-tags li{padding:5px 11px;border-color:var(--pf-border);border-radius:var(--pf-radius-ctl);background:var(--pf-surface);color:var(--pf-text);font:500 12.5px/1.4 var(--pf-font-mono)}
.pf[data-theme="sisi"] .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:0 32px}
.pf[data-theme="sisi"] .pf-skillgroup{gap:12px;padding-block:18px;border-top:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-skillgroup>b{color:var(--pf-muted);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .ss-extras.pf-extras{gap:56px 40px}
.pf[data-theme="sisi"] .ss-extras .pf-extra{scroll-margin-top:var(--ss-scroll,32px)}
.pf[data-theme="sisi"] .ss-extras .pf-extra__title{margin-bottom:16px;padding-bottom:12px;border-bottom:var(--ss-hair);color:var(--pf-muted);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-extralist{gap:14px}
.pf[data-theme="sisi"] .pf-extralist li{font-size:15px}
.pf[data-theme="sisi"] .pf-extralist li b{font-weight:600}
.pf[data-theme="sisi"] .pf-extralist li span{font:var(--ss-mono);font-size:11.5px}
.pf[data-theme="sisi"] .ss-sec--custom .ss-body{gap:18px;padding:clamp(22px,4vw,32px);border:var(--ss-hair);border-radius:var(--pf-radius-lg);background:var(--pf-surface)}
.pf[data-theme="sisi"] .ss-custom__image{border-radius:var(--pf-radius-sm)}
.pf[data-theme="sisi"] .ss-sec--custom .pf-btns{justify-self:start}
.pf[data-theme="sisi"] .ss-contact{display:grid;justify-items:start;gap:28px;min-width:0}
.pf[data-theme="sisi"] .ss-contact>*{max-width:100%}
.pf[data-theme="sisi"] .ss-cta{max-width:22ch;font:600 clamp(1.625rem,1.25rem + 1.6vw,2.375rem)/1.12 var(--pf-font-heading);letter-spacing:-.035em}
.pf[data-theme="sisi"] .pf-contact-links{width:100%;gap:0;border-top:var(--ss-hair);font-size:15px}
.pf[data-theme="sisi"] .pf-contact-links li{display:grid;grid-template-columns:minmax(88px,9rem) minmax(0,1fr);gap:4px 16px;align-items:baseline;padding-block:13px;border-bottom:var(--ss-hair)}
.pf[data-theme="sisi"] .pf-contact-links span{min-width:0;font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-contact-links a{text-decoration:none}
.pf[data-theme="sisi"] .pf-contact-links a:hover{color:var(--pf-accent-text);text-decoration:underline;text-underline-offset:4px}
.pf[data-theme="sisi"] .pf-loc{width:100%;max-width:460px;background:var(--pf-surface)}
.pf[data-theme="sisi"] .pf-loc .pf-chip{border:var(--ss-hair);border-radius:var(--pf-radius-ctl);background:var(--pf-bg);font:var(--ss-mono)}
.pf[data-theme="sisi"] .pf-form{max-width:none}
.pf[data-theme="sisi"] .pf-metrics[data-variant="kpi"] .pf-metric{background:var(--pf-surface)}
.pf[data-theme="sisi"] .pf-metric__label{font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-foot{background:linear-gradient(var(--pf-border),var(--pf-border)) content-box top/100% 1px no-repeat;font:var(--ss-mono)}
.pf[data-theme="sisi"] .pf-workpage{padding-block:clamp(24px,5vw,48px) clamp(56px,8vw,96px)}
.pf[data-theme="sisi"] .pf-workpage__back{border-radius:var(--pf-radius-ctl);font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-detail__head{gap:16px}
.pf[data-theme="sisi"] .pf-detail__title{font-weight:600;letter-spacing:-.04em}
.pf[data-theme="sisi"] .pf-detail__summary{color:var(--pf-muted);font-size:clamp(1.0625rem,1rem + .3vw,1.25rem);line-height:1.55}
.pf[data-theme="sisi"] .pf-detail__meta{gap:6px 20px;font:var(--ss-mono);letter-spacing:var(--ss-track);text-transform:uppercase}
.pf[data-theme="sisi"] .pf-detail__meta b{font-weight:600}
.pf[data-theme="sisi"] .pf-workpage .pf-tags li{border-radius:var(--pf-radius-xs);font:500 12px/1.5 var(--pf-font-mono)}
.pf[data-theme="sisi"] .pf-workpage__step{border-radius:var(--pf-radius);background:var(--pf-surface)}
.pf[data-theme="sisi"] .pf-workpage__step span{font:var(--ss-mono)}
@media (max-width:639px){.pf[data-theme="sisi"] .ss-side .pf-btn{flex:1 1 auto}.pf[data-theme="sisi"] .pf-contact-links li{grid-template-columns:minmax(0,1fr);gap:2px}}
@media (min-width:640px){.pf[data-theme="sisi"] .ss-works:not([data-variant="list"]){grid-template-columns:repeat(2,minmax(0,1fr))}.pf[data-theme="sisi"] :is(.ss-works[data-variant="grid-2"]>.ss-work:nth-child(odd):last-child,.ss-works[data-variant="featured-grid"]>.ss-work:nth-child(even):last-child){grid-column:1/-1}.pf[data-theme="sisi"] :is(.ss-works[data-variant="grid-2"]>.ss-work:nth-child(odd):last-child,.ss-works[data-variant="featured-grid"]>.ss-work:nth-child(even):last-child)[data-image="true"] .ss-work__link{grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:24px}.pf[data-theme="sisi"] :is(.ss-quotes,.ss-services)[data-variant="cards"]{grid-template-columns:repeat(2,minmax(0,1fr))}.pf[data-theme="sisi"] :is(.ss-quotes,.ss-services)[data-variant="cards"]>:nth-child(odd):last-child{grid-column:1/-1}.pf[data-theme="sisi"] .ss-works[data-variant="list"] .ss-work__link{padding:22px;margin-inline:-22px}}
@media (min-width:761px){
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem{display:grid;grid-template-columns:9.75rem minmax(0,1fr);column-gap:28px;row-gap:4px;padding-inline-start:0}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>*{grid-column:2}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>.pf-cvitem__head{display:contents}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__role{grid-column:2;grid-row:1}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__when{grid-column:1;grid-row:1/span 2;padding-top:.3em}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:calc(9.75rem + 10px)}
.pf[data-theme="sisi"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem:not(:last-child)::after{inset-inline-start:calc(9.75rem + 14px)}
}
@media (hover:hover) and (min-width:1024px){.pf[data-theme="sisi"] :is(.ss-works[data-variant="list"],.ss-services:not([data-variant="cards"]),.pf-cvlist[data-variant="timeline"]):has(>li:is(:hover,:focus-within))>li:not(:hover,:focus-within){opacity:.5}.pf[data-theme="sisi"] .ss-works[data-variant="list"] .ss-work__link:is(:hover,:focus-visible){border-color:color-mix(in oklab,var(--pf-border) 70%,transparent);background:var(--ss-quiet)}.pf[data-theme="sisi"] .ss-works[data-variant="list"] :is(.ss-work:is(:hover,:focus-within),.ss-work:is(:hover,:focus-within)+.ss-work){border-top-color:transparent}}
@media (min-width:1024px){
.pf[data-theme="sisi"]{--pf-max-width:1200px;--ss-cols:minmax(0,5fr) minmax(0,7fr);--ss-pad-top:clamp(32px,10vh,120px);--ss-foot:clamp(24px,5.5vh,52px)}
.pf[data-theme="sisi"][data-split] .ss-main{display:grid;grid-template-columns:var(--ss-cols);column-gap:calc(var(--ss-gap) / 2);align-items:start}
.pf[data-theme="sisi"][data-split] .ss-side{position:sticky;top:var(--ss-top,0px);display:flex;flex-direction:column;height:calc(100dvh - var(--ss-top,0px) - var(--ss-bottom,0px));padding-block:var(--ss-pad-top) var(--ss-navh,32px)}
.pf[data-theme="sisi"][data-split] .ss-side__body{gap:clamp(16px,2.6vh,24px);flex:0 1 auto;min-height:0;margin:-4px;padding:4px 4px 28px;-webkit-mask-image:linear-gradient(to bottom,rgb(0 0 0/1) calc(100% - 28px),rgb(0 0 0/0));mask-image:linear-gradient(to bottom,rgb(0 0 0/1) calc(100% - 28px),rgb(0 0 0/0));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--pf-border) transparent}
.pf[data-theme="sisi"][data-split] .ss-side>.pf-btns{flex:none;margin-top:-4px}
.pf[data-theme="sisi"][data-split] .ss-side{--ss-cap:7.2vh}
.pf[data-theme="sisi"][data-split] .ss-side[data-variant="photo-top"] .ss-photo{width:clamp(52px,8vh,72px);height:auto;aspect-ratio:1}
.pf[data-theme="sisi"][data-split] .ss-side[data-bg]:not([data-bg="plain"]){top:calc(var(--ss-top,0px) + 16px);height:calc(100dvh - var(--ss-top,0px) - var(--ss-bottom,0px) - var(--ss-navh,0px) - 32px);margin-top:16px;padding:clamp(24px,4vh,40px) clamp(24px,2.6vw,40px)}
.pf[data-theme="sisi"][data-split] .ss-flow{align-content:start;gap:clamp(96px,12vh,136px);padding-block:var(--ss-pad-top) clamp(96px,14vh,160px);padding-inline-start:calc(var(--ss-gap) / 2);border-inline-start:var(--ss-hair)}
.pf[data-theme="sisi"][data-split]:not([data-nav]){--ss-top:64px;--ss-scroll:96px}
.pf[data-theme="sisi"][data-split]:not([data-nav])>.ss-head{position:sticky;top:0;z-index:20;background:var(--pf-bg)}
.pf[data-theme="sisi"][data-split][data-nav="bar"]{--ss-top:64px;--ss-scroll:96px}
.pf[data-theme="sisi"][data-split][data-nav="floating"]{--ss-top:84px;--ss-scroll:104px}
.pf[data-theme="sisi"][data-split][data-nav="dock"]{--ss-bottom:88px}
.pf[data-theme="sisi"] .pf-workpage{grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:var(--ss-gap);row-gap:0;max-width:none;align-items:start}
.pf[data-theme="sisi"] .pf-workpage>*{grid-column:2;margin-bottom:40px}
.pf[data-theme="sisi"] .pf-workpage>.pf-workpage__back{grid-column:1/-1;grid-row:1}
.pf[data-theme="sisi"] .pf-workpage>.pf-detail__head{position:sticky;top:32px;grid-column:1;grid-row:2/span 4}
.pf[data-theme="sisi"]:is([data-nav="bar"],[data-nav="floating"]) .pf-workpage>.pf-detail__head{top:104px}
.pf[data-theme="sisi"] .pf-workpage>:last-child{margin-bottom:0}
.pf[data-theme="sisi"] .pf-workpage .pf-detail__title{font-size:clamp(2rem,1.2rem + 1.6vw,2.875rem)}
}
@media (min-width:1280px) and (min-height:760px){
.pf[data-theme="sisi"][data-split]:not([data-nav]){--ss-top:0px;--ss-scroll:40px;display:grid;grid-template-columns:minmax(0,1fr);align-items:start}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-side{--ss-navh:calc(var(--ss-links,0) * 34px + 20px + var(--ss-foot))}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-side[data-bg]:not([data-bg="plain"]){padding-bottom:clamp(24px,4vh,40px)}
.pf[data-theme="sisi"][data-split]:not([data-nav])>.ss-head{grid-area:1/1;position:sticky;top:0;z-index:3;background:none;display:grid;grid-template-columns:var(--ss-cols);column-gap:calc(var(--ss-gap) / 2);width:100%;height:100dvh;pointer-events:none}
.pf[data-theme="sisi"][data-split]:not([data-nav])>.ss-main{grid-area:1/1}
.pf[data-theme="sisi"][data-split]:not([data-nav])>.pf-foot{grid-area:2/1}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav{grid-column:1;align-self:end;display:block;min-height:0;padding-block:20px var(--ss-foot);border:0}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links{display:grid;gap:0;width:max-content;max-width:100%;pointer-events:auto}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a{display:block;overflow:hidden;color:var(--pf-muted);line-height:34px;text-overflow:ellipsis;transition:color .2s}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a::before{content:"";display:inline-block;width:24px;height:1px;margin-inline-end:16px;vertical-align:middle;background:currentColor;opacity:.55;transition:width .35s cubic-bezier(.2,.8,.2,1),opacity .2s,background-color .2s}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a:is(:hover,:focus-visible){color:var(--pf-text)}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a:is(:hover,:focus-visible)::before{width:44px;opacity:1}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a[aria-current]{color:var(--pf-text);font-weight:600}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-head .pf-nav__links a[aria-current]::before{width:64px;height:2px;background:var(--pf-accent);opacity:1}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-brand:not(:focus-visible){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.pf[data-theme="sisi"][data-split]:not([data-nav]) .ss-brand:focus-visible{position:absolute;top:16px;z-index:4;padding:6px 14px 6px 6px;border-radius:var(--pf-radius-ctl);background:var(--pf-bg);box-shadow:0 8px 24px -8px rgb(0 0 0/.25);pointer-events:auto}
}
@media (prefers-reduced-motion:reduce){.pf[data-theme="sisi"] .ss-work__link:is(:hover,:focus-visible) .ss-arrow{translate:none}}
@media print{.pf[data-theme="sisi"] :is(.ss-main,.pf-workpage){display:block!important}.pf[data-theme="sisi"] .ss-side{position:static!important;height:auto!important;padding-block:0 32px!important}.pf[data-theme="sisi"] .ss-side__body{overflow:visible!important}.pf[data-theme="sisi"] .ss-flow{padding:0!important;border:0!important}.pf[data-theme="sisi"] :is(.ss-work,.pf-service,.pf-cvitem,.pf-quote){break-inside:avoid}.pf[data-theme="sisi"] .ss-arrow{display:none}.pf[data-theme="sisi"] .pf-workpage>*{margin-bottom:24px}}
`;
