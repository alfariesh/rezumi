/**
 * Galeri: an exhibition. Pictures large, words few, space generous; hairlines instead of boxes. A thin serif set very
 * large (the name, room titles, About as a pull quote, quotations) beside a small, widely tracked sans in capitals for
 * labels, like a museum's wall text. Works hang as plates in a staggered rhythm (`gl-plates`), each with a gallery
 * label: number, italic title, role and year, one metric. Sections are rooms numbered in roman numerals; the CV is a
 * catalogue with years in italic old-style figures. Square by default (all five radius tokens are 0), and drawn from
 * tokens so 12 or 28 px corners still sit right. Labels lose their tracking on right-to-left pages, whose scripts join
 * their letters. Scoped to `.pf[data-theme="galeri"]`; prefix `gl-`.
 */
export const GALERI_CSS = String.raw`
.pf[data-theme="galeri"]{--pf-max-width:1280px;--pf-radius:0px;--pf-radius-xs:0px;--pf-radius-sm:0px;--pf-radius-lg:0px;--pf-radius-ctl:0px;--gl-col:clamp(16px,2.6vw,40px);--gl-gap:clamp(104px,12vw,200px);--gl-track:.24em;--gl-dir:1;--gl-label:400 11px/1.6 var(--pf-font-body);--gl-ease:cubic-bezier(.22,.61,.36,1);background:var(--pf-bg);font-synthesis-style:none}
[dir="rtl"] .pf[data-theme="galeri"]{--gl-track:0em;--gl-dir:-1;--gl-label:400 13px/1.6 var(--pf-font-body)}
.pf[data-theme="galeri"] .pf-nav{min-height:88px;gap:var(--gl-col)}
.pf[data-theme="galeri"] .gl-brand{font:500 15px/1.2 var(--pf-font-heading);letter-spacing:calc(var(--gl-track) * 1.2);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-nav__links{gap:clamp(18px,2.6vw,40px)}
.pf[data-theme="galeri"] .pf-nav__links a{display:inline-flex;align-items:center;min-height:44px;color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase;background:linear-gradient(currentColor,currentColor) no-repeat 0 calc(50% + 11px)/0 1px;transition:color .3s,background-size .5s var(--gl-ease)}
.pf[data-theme="galeri"] .pf-nav__links a:is(:hover,[aria-current]){color:var(--pf-text);background-size:100% 1px}
[dir="rtl"] .pf[data-theme="galeri"] .pf-nav__links a{background-position-x:100%}
.pf[data-theme="galeri"] .pf-menu>summary{gap:10px;padding:0 4px;border:0;font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-menu__list{padding:10px 0;border-color:var(--pf-border);border-radius:var(--pf-radius);box-shadow:0 24px 48px -28px rgb(0 0 0/.35)}
.pf[data-theme="galeri"] .pf-menu__list a{padding:10px 22px;border-radius:0;font:400 21px/1.3 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-menu__list a[aria-current]{font-style:italic}
.pf[data-theme="galeri"] .pf-btns{gap:12px}
.pf[data-theme="galeri"] .pf-btn{min-height:50px;padding-block:0;padding-inline:2.1em calc(2.1em - var(--gl-track));border-width:1px;border-radius:var(--pf-radius-ctl);font:400 11.5px/1.2 var(--pf-font-body);letter-spacing:var(--gl-track);text-transform:uppercase;transition:background-color .35s,border-color .35s,color .35s}
.pf[data-theme="galeri"] .pf-btn .pf-icon{display:none}
.pf[data-theme="galeri"] .pf-btn--secondary{border-color:color-mix(in oklab,var(--pf-text) 38%,transparent)}
.pf[data-theme="galeri"] .pf-btn--secondary:hover{border-color:var(--pf-text);background:var(--pf-text);color:var(--pf-bg)}
.pf[data-theme="galeri"] .gl-main{display:grid;gap:var(--gl-gap);padding-block:clamp(24px,4vw,64px) var(--gl-gap)}
.pf[data-theme="galeri"] .gl-main>*{min-width:0}
.pf[data-theme="galeri"] .gl-hero{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:clamp(32px,4vw,56px);align-items:start;min-width:0}
.pf[data-theme="galeri"] .gl-hero>*{min-width:0}
.pf[data-theme="galeri"] .gl-hero[data-bg]:not([data-bg="plain"]){padding:clamp(28px,5vw,72px);background:var(--pf-hero-bg)}
.pf[data-theme="galeri"] .gl-hero__head{grid-column:1/-1;container-type:inline-size;display:grid;gap:clamp(14px,1.6vw,24px);padding-bottom:clamp(28px,3.4vw,52px);border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-headline{max-width:46ch;font:italic 400 clamp(1.2rem,1rem + .8vw,1.75rem)/1.3 var(--pf-font-heading)}
.pf[data-theme="galeri"] .gl-name{margin-inline-start:-.035em;font-size:max(2.25rem,min(clamp(3.75rem,.5rem + 15.5vw,17rem),calc(100cqi / (var(--name-word) * .5))));font-weight:300;line-height:.9;letter-spacing:-.03em}
.pf[data-theme="galeri"] .gl-hero__body{grid-column:1/span 7;display:grid;justify-items:start;gap:24px}
.pf[data-theme="galeri"] .gl-hero__body>*{max-width:100%}
.pf[data-theme="galeri"] .gl-statement{max-width:30ch;font:300 clamp(1.5rem,1.1rem + 1.2vw,2.35rem)/1.28 var(--pf-font-heading);letter-spacing:-.005em}
.pf[data-theme="galeri"] .gl-hero .pf-chips{gap:8px 0}
.pf[data-theme="galeri"] .gl-hero .pf-chip{padding:0;border-radius:0;background:none;color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .gl-hero .pf-chip .pf-icon{display:none}
.pf[data-theme="galeri"] .gl-hero .pf-chip--open{color:var(--pf-text)}
.pf[data-theme="galeri"] .gl-hero .pf-chip--open::before{width:6px;height:6px;box-shadow:none}
.pf[data-theme="galeri"] .gl-hero .pf-opento{max-width:56ch;font-size:14px}
.pf[data-theme="galeri"] .pf-opento__label{font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .gl-portrait{padding:clamp(10px,1.1vw,16px);border:1px solid var(--pf-border);border-radius:var(--pf-radius);background:var(--pf-surface);box-shadow:0 30px 60px -36px rgb(0 0 0/.45)}
.pf[data-theme="galeri"] .gl-portrait img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:var(--pf-radius-sm)}
.pf[data-theme="galeri"] .gl-hero[data-variant="big-name"] .gl-portrait{grid-column:10/-1;grid-row:2/span 2}
.pf[data-theme="galeri"] .gl-stats.pf-metrics{grid-column:1/span 8;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0;padding-top:22px;border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-hero:not([data-photo]) .gl-stats.pf-metrics{grid-column:9/-1;grid-row:2;grid-auto-flow:row;padding-top:0;border-top:0}
.pf[data-theme="galeri"] .gl-stats .pf-metric{gap:8px;padding-inline:0 20px}
.pf[data-theme="galeri"] .gl-stats .pf-metric+.pf-metric{padding-inline-start:20px;border-inline-start:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-hero:not([data-photo]) .gl-stats .pf-metric{padding:18px 0;border-inline-start:0;border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-stats .pf-metric__value{color:var(--pf-accent-text);font:italic 300 clamp(2.4rem,1.7rem + 2vw,3.75rem)/1 var(--pf-font-heading);letter-spacing:-.02em;font-variant-numeric:oldstyle-nums proportional-nums}
.pf[data-theme="galeri"] .gl-stats .pf-metric__label{color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo]{grid-template-rows:minmax(0,1fr) auto auto;row-gap:clamp(24px,2.8vw,40px)}
.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo] .gl-portrait{grid-row:1/span 3}
.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo] .gl-portrait img{aspect-ratio:4/5}
.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo] .gl-name{font-size:max(2.25rem,min(clamp(3.25rem,1rem + 7.4vw,9rem),calc(100cqi / (var(--name-word) * .5))))}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-left"][data-photo] .gl-portrait{grid-column:1/span 5}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-left"][data-photo]>:not(.gl-portrait){grid-column:7/-1}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-left"][data-photo] .gl-hero__head{align-self:end}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo]{grid-template-rows:auto auto minmax(0,1fr)}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo] .gl-portrait{grid-column:7/-1;margin-top:clamp(40px,6vw,96px)}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo]>:not(.gl-portrait){grid-column:1/span 6}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo] .gl-hero__head{grid-row:1}
.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo] .gl-stats.pf-metrics{align-self:end}
.pf[data-theme="galeri"] .gl-room{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;scroll-margin-top:24px}
.pf[data-theme="galeri"] .gl-room__no{grid-row:1;display:flex;align-items:center;gap:18px;margin-bottom:clamp(12px,1.4vw,20px);color:var(--pf-accent-text);font:italic 400 1.4rem/1 var(--pf-font-heading);letter-spacing:.04em}
.pf[data-theme="galeri"] .gl-room__no::after{content:"";width:56px;height:1px;background:currentColor;opacity:.45}
.pf[data-theme="galeri"] .gl-room__title{grid-row:2;margin-bottom:clamp(40px,5vw,80px);font-size:clamp(2.6rem,1.6rem + 3.2vw,4.75rem);font-weight:300;line-height:.98;letter-spacing:-.025em}
.pf[data-theme="galeri"] .gl-room__body{grid-row:3;min-width:0}
.pf[data-theme="galeri"] .gl-room--contact:has(.gl-cta){grid-template-columns:auto minmax(0,1fr);column-gap:18px;align-items:center}
.pf[data-theme="galeri"] .gl-room--contact:has(.gl-cta)>.gl-room__no{grid-column:1;grid-row:1;margin:0}
.pf[data-theme="galeri"] .gl-room--contact:has(.gl-cta)>.gl-room__title{grid-column:2;grid-row:1;margin:0;color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .gl-room--contact:has(.gl-cta)>.gl-room__body{grid-column:1/-1;grid-row:2;margin-top:clamp(28px,3vw,44px)}
.pf[data-theme="galeri"] .gl-plates{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:clamp(64px,8vw,136px);margin:0;padding:0;list-style:none}
.pf[data-theme="galeri"] .gl-plate{min-width:0}
.pf[data-theme="galeri"] .gl-plate__link{display:grid;gap:20px;color:inherit;text-decoration:none}
.pf[data-theme="galeri"] .gl-plate__frame{--pf-cover-ratio:var(--gl-ratio,4/3);border-radius:var(--pf-radius)}
.pf[data-theme="galeri"] .gl-plate__frame img{transition:transform 1.6s var(--gl-ease)}
.pf[data-theme="galeri"] .gl-plate__link:is(:hover,:focus-visible) .gl-plate__frame img{transform:scale(1.04)}
.pf[data-theme="galeri"] .gl-plate__blank{position:absolute;inset:0;display:grid;place-items:center;border:1px solid var(--pf-border);border-radius:inherit;background:var(--pf-surface)}
.pf[data-theme="galeri"] .gl-plate__blank>span{color:var(--pf-accent-text);font:italic 300 clamp(4rem,2rem + 7vw,9rem)/1 var(--pf-font-heading);letter-spacing:-.04em;font-variant-numeric:oldstyle-nums;transition:transform 1.6s var(--gl-ease)}
.pf[data-theme="galeri"] .gl-plate__link:is(:hover,:focus-visible) .gl-plate__blank>span{transform:scale(1.06)}
.pf[data-theme="galeri"] .gl-plate__label{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:clamp(14px,1.6vw,24px);align-items:baseline}
.pf[data-theme="galeri"] .gl-plate__no{color:var(--pf-accent-text);font:var(--gl-label);letter-spacing:.16em;white-space:nowrap}
.pf[data-theme="galeri"] .gl-plate__text{display:grid;justify-items:start;gap:9px;min-width:0}
.pf[data-theme="galeri"] .gl-plate__title{font:italic 400 clamp(1.35rem,1.15rem + .6vw,1.8rem)/1.15 var(--pf-font-heading);letter-spacing:-.005em}
.pf[data-theme="galeri"] .gl-plate__title>span{background:linear-gradient(currentColor,currentColor) no-repeat 0 100%/0 1px;transition:background-size .8s var(--gl-ease);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.pf[data-theme="galeri"] .gl-plate__link:is(:hover,:focus-visible) .gl-plate__title>span{background-size:100% 1px}
[dir="rtl"] .pf[data-theme="galeri"] .gl-plate__title>span{background-position-x:100%}
.pf[data-theme="galeri"] .gl-plate__meta{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 16px;color:var(--pf-muted);font:var(--gl-label);letter-spacing:calc(var(--gl-track) * .6);text-transform:uppercase}
.pf[data-theme="galeri"] .gl-plate__summary{max-width:46ch;color:var(--pf-muted);font-size:14.5px;line-height:1.6}
.pf[data-theme="galeri"] .gl-plate__meta .pf-work-metric{gap:7px;padding:0;border-radius:0;background:none;color:inherit;font:inherit;letter-spacing:inherit}
.pf[data-theme="galeri"] .gl-plate__meta .pf-work-metric b{color:var(--pf-accent-text);font:italic 400 17px/1 var(--pf-font-heading);letter-spacing:0;text-transform:none}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+1){grid-column:1/span 8;--gl-ratio:3/2}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+2){grid-column:10/span 3;align-self:end;--gl-ratio:3/4}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+3){grid-column:2/span 4;--gl-ratio:4/5}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+4){grid-column:7/span 6;margin-top:clamp(64px,11vw,200px);--gl-ratio:4/3}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n){grid-column:4/span 6;--gl-ratio:16/10}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+1):last-child{grid-column:3/span 8}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+3):last-child{grid-column:4/span 6;--gl-ratio:3/2}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:only-child{grid-column:1/-1;--gl-ratio:16/9}
.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:first-child .gl-plate__title{font-size:clamp(1.75rem,1.2rem + 1.5vw,2.75rem);line-height:1.08}
.pf[data-theme="galeri"] .gl-plates[data-variant="grid-2"]{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(24px,6vw,104px);align-items:start;--gl-ratio:4/5}
.pf[data-theme="galeri"] .gl-plates[data-variant="grid-2"]>.gl-plate:nth-child(even){margin-top:clamp(72px,12vw,220px)}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"]{grid-template-columns:minmax(0,1fr);row-gap:0;border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"]>.gl-plate{border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__link{grid-template-columns:minmax(0,1fr) clamp(120px,19vw,248px);align-items:center;gap:var(--gl-col);padding-block:clamp(20px,2.4vw,32px)}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__frame{order:2;--gl-ratio:4/3}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__label{column-gap:clamp(20px,4vw,72px)}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__title{font-size:clamp(1.7rem,1.1rem + 2vw,3.25rem);font-style:normal;font-weight:300;line-height:1.05;letter-spacing:-.02em}
.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__blank>span{font-size:clamp(2rem,1rem + 3vw,3.5rem)}
.pf[data-theme="galeri"] .gl-lead{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:1.15em;max-width:none}
.pf[data-theme="galeri"] .gl-lead>*{grid-column:6/span 6;margin:0;font-size:17px;line-height:1.75}
.pf[data-theme="galeri"] .gl-lead>:first-child{grid-column:1/span 11;margin-bottom:.5em;font:300 clamp(1.85rem,1.1rem + 2.2vw,3rem)/1.18 var(--pf-font-heading);letter-spacing:-.012em}
.pf[data-theme="galeri"] .gl-lead>:first-child strong{font-weight:400;font-style:italic}
.pf[data-theme="galeri"] .pf-prose a{text-decoration-color:var(--pf-accent-text);text-decoration-thickness:1px;text-underline-offset:4px}
.pf[data-theme="galeri"] .pf-prose blockquote{padding:0;border:0;font:italic 300 clamp(1.5rem,1.1rem + 1.3vw,2.4rem)/1.25 var(--pf-font-heading)}
.pf[data-theme="galeri"] .gl-services{display:grid;margin:0;padding:0;list-style:none}
.pf[data-theme="galeri"] .pf-service h3{font:400 clamp(1.5rem,1.2rem + .9vw,2.15rem)/1.12 var(--pf-font-heading);letter-spacing:-.01em}
.pf[data-theme="galeri"] .pf-service h3 .pf-icon{display:none}
.pf[data-theme="galeri"] .pf-service__price{color:var(--pf-accent-text);font:italic 400 1.2rem/1.3 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-service__desc{max-width:52ch;color:var(--pf-muted);font-size:15.5px;line-height:1.65}
.pf[data-theme="galeri"] .pf-service__cta{display:inline-flex;align-items:center;gap:10px;width:fit-content;min-height:40px;color:var(--pf-text);font:var(--gl-label);letter-spacing:var(--gl-track);text-decoration:underline;text-decoration-color:var(--pf-border);text-decoration-thickness:1px;text-transform:uppercase;text-underline-offset:7px;transition:text-decoration-color .35s}
.pf[data-theme="galeri"] .pf-service__cta:hover{text-decoration-color:var(--pf-accent-text)}
.pf[data-theme="galeri"] .pf-service__cta .pf-icon{width:13px;height:13px;transition:translate .45s var(--gl-ease)}
.pf[data-theme="galeri"] .pf-service__cta:hover .pf-icon{translate:calc(5px * var(--gl-dir)) 0}
.pf[data-theme="galeri"] .gl-services[data-variant="list"]{border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,5fr) minmax(0,2fr);column-gap:var(--gl-col);row-gap:12px;align-items:baseline;padding-block:clamp(26px,3vw,44px);border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__head{display:contents}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service h3{grid-column:1;grid-row:1/span 2}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__desc{grid-column:2;grid-row:1}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__price{grid-column:3;grid-row:1;text-align:end}
.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:2}
.pf[data-theme="galeri"] .gl-services[data-variant="cards"]{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:var(--gl-col)}
.pf[data-theme="galeri"] .gl-services[data-variant="cards"] .pf-service{display:grid;grid-row:span 3;grid-template-rows:subgrid;gap:18px;padding:clamp(28px,3vw,44px);border:1px solid var(--pf-border);border-radius:var(--pf-radius-lg);background:var(--pf-surface)}
.pf[data-theme="galeri"] .gl-services[data-variant="cards"] .pf-service__head{display:grid;align-content:start;gap:12px;padding-bottom:20px;border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .gl-quotes{display:grid;margin:0;padding:0;list-style:none}
.pf[data-theme="galeri"] .pf-quote{display:grid;align-content:start;justify-items:start;gap:26px;min-width:0}
.pf[data-theme="galeri"] .pf-quote blockquote{font:300 clamp(1.6rem,1.1rem + 1.8vw,2.85rem)/1.2 var(--pf-font-heading);letter-spacing:-.012em;text-wrap:pretty}
.pf[data-theme="galeri"] .pf-quote blockquote::before{content:"\201C";content:"\201C"/"";display:block;height:.46em;color:var(--pf-accent-text);font:italic 300 2.6em/1 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-person{gap:14px}
.pf[data-theme="galeri"] .pf-avatar{width:42px;height:42px;border:1px solid var(--pf-border);background:var(--pf-surface);color:var(--pf-text);font:italic 400 15px/1 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-avatar img{filter:grayscale(1)}
.pf[data-theme="galeri"] .pf-person__text b{font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-person__text span{color:var(--pf-muted);font:italic 400 16px/1.4 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-quote__source{color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase;text-underline-offset:5px}
.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:clamp(64px,8vw,128px)}
.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote{grid-column:1/span 9}
.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote:nth-child(even){grid-column:4/span 9}
.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote:only-child{grid-column:2/span 10;justify-items:center;text-align:center}
.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"]{display:flex;overflow-x:auto;padding-bottom:24px;scroll-snap-type:x mandatory;scrollbar-color:var(--pf-border) transparent;scrollbar-width:thin}
.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"]>.pf-quote{flex:0 0 min(84%,600px);margin-inline-end:clamp(28px,4vw,64px);padding-inline-end:clamp(28px,4vw,64px);border-inline-end:1px solid var(--pf-border);scroll-snap-align:start}
.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"]>.pf-quote:last-child{margin-inline-end:0;padding-inline-end:0;border-inline-end:0}
.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"] blockquote{font-size:clamp(1.4rem,1.1rem + 1vw,2.1rem)}
.pf[data-theme="galeri"] .pf-logos{justify-content:center;gap:28px clamp(36px,5vw,80px);padding-block:clamp(32px,4vw,56px);border-block:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-logo{gap:10px;font:400 13px/1.2 var(--pf-font-body);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-logo svg{width:20px;height:20px}
.pf[data-theme="galeri"] .pf-logo img{height:30px}
.pf[data-theme="galeri"] .pf-cvlist{gap:0}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"]){border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{grid-template-columns:minmax(0,3fr) minmax(0,9fr);column-gap:var(--gl-col);row-gap:8px;align-items:baseline;padding-block:clamp(26px,3vw,40px);border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>*{grid-column:2}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head{display:contents}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__role{grid-column:2;grid-row:1}
.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__when{grid-column:1;grid-row:1}
.pf[data-theme="galeri"] .pf-cvitem__role{font:400 clamp(1.4rem,1.15rem + .7vw,1.85rem)/1.18 var(--pf-font-heading);letter-spacing:-.005em}
.pf[data-theme="galeri"] .pf-cvitem__roles .pf-cvitem__role{font-size:1.25rem}
.pf[data-theme="galeri"] .pf-cvitem__when{color:var(--pf-muted);font:italic 400 clamp(1.05rem,.95rem + .3vw,1.25rem)/1.3 var(--pf-font-heading);font-variant-numeric:oldstyle-nums}
.pf[data-theme="galeri"] .pf-cvitem__org{color:var(--pf-muted);font:var(--gl-label);letter-spacing:calc(var(--gl-track) * .7);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-cvitem .pf-prose{max-width:64ch;margin-top:8px;font-size:15.5px;line-height:1.7}
.pf[data-theme="galeri"] .pf-cvitem .pf-prose ul{padding:0;list-style:none}
.pf[data-theme="galeri"] .pf-cvitem .pf-prose ul>li{position:relative;padding-inline-start:24px}
.pf[data-theme="galeri"] .pf-cvitem .pf-prose ul>li::before{content:"";position:absolute;inset-inline-start:0;top:.85em;width:11px;height:1px;background:var(--pf-muted)}
.pf[data-theme="galeri"] .pf-cvitem__roles{gap:18px;margin-top:16px;padding-inline-start:22px;border-inline-start:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem{margin-inline-start:4px;padding-bottom:clamp(32px,3.6vw,48px);padding-inline-start:clamp(28px,3vw,44px);border-inline-start-width:1px}
.pf[data-theme="galeri"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{inset-inline-start:-5px;top:.6em;width:9px;height:9px;border-width:1px;background:var(--pf-bg)}
.pf[data-theme="galeri"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{background:var(--pf-accent)}
.pf[data-theme="galeri"] .pf-cvlist[data-variant="timeline"]>.pf-cvitem>.pf-cvitem__head{flex-direction:column-reverse;align-items:flex-start;gap:4px}
.pf[data-theme="galeri"] .pf-tags{gap:8px}
.pf[data-theme="galeri"] .pf-tags li{padding:7px 14px;border-color:var(--pf-border);border-radius:var(--pf-radius-ctl);color:var(--pf-text);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:44px var(--gl-col)}
.pf[data-theme="galeri"] .pf-skillgroup{align-content:start;gap:18px;padding-top:18px;border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-skillgroup b{color:var(--pf-accent-text);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-skillgroup .pf-tags{display:grid;gap:4px}
.pf[data-theme="galeri"] .pf-skillgroup .pf-tags li{padding:0;border:0;font:400 clamp(1.2rem,1.05rem + .4vw,1.45rem)/1.35 var(--pf-font-heading);letter-spacing:0;text-transform:none}
.pf[data-theme="galeri"] .gl-colophon{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:48px var(--gl-col);padding-top:clamp(28px,3vw,40px);border-top:1px solid var(--pf-text)}
.pf[data-theme="galeri"] .gl-colophon__item{min-width:0;scroll-margin-top:24px}
.pf[data-theme="galeri"] .gl-colophon .pf-extra__title{margin-bottom:22px;color:var(--pf-accent-text);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-extralist{gap:18px}
.pf[data-theme="galeri"] .pf-extralist li{gap:3px}
.pf[data-theme="galeri"] .pf-extralist li b{font:400 1.35rem/1.25 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-extralist li span{font-size:13.5px}
.pf[data-theme="galeri"] .gl-room .pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:28px var(--gl-col)}
.pf[data-theme="galeri"] .gl-custom{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:28px;align-items:start}
.pf[data-theme="galeri"] .gl-custom>*{grid-column:1/span 8;min-width:0}
.pf[data-theme="galeri"] .gl-custom__image{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--pf-radius)}
.pf[data-theme="galeri"] .gl-custom .pf-prose{font:300 clamp(1.3rem,1.1rem + .6vw,1.65rem)/1.45 var(--pf-font-heading)}
.pf[data-theme="galeri"] .gl-closing{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);grid-template-rows:repeat(4,auto) minmax(0,1fr);column-gap:clamp(32px,7vw,128px);align-items:start}
.pf[data-theme="galeri"] .gl-closing>*{grid-column:1;min-width:0;margin-bottom:36px}
.pf[data-theme="galeri"] .gl-closing>.gl-cta{grid-column:1/-1;max-width:17ch;margin-bottom:clamp(48px,6vw,96px);font:300 clamp(2.6rem,1.2rem + 4.6vw,6.5rem)/1.02 var(--pf-font-heading);letter-spacing:-.03em}
.pf[data-theme="galeri"] .gl-closing>.pf-loc{grid-column:2;grid-row:2/-1;margin:0}
.pf[data-theme="galeri"] .gl-closing:not(:has(>.gl-cta))>.pf-loc{grid-row:1/-1}
.pf[data-theme="galeri"] .pf-contact-links{gap:0;max-width:600px}
.pf[data-theme="galeri"] .pf-contact-links li{display:grid;grid-template-columns:minmax(0,9rem) minmax(0,1fr);gap:4px 20px;align-items:baseline;padding-block:14px;border-bottom:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-contact-links li:first-child{border-top:1px solid var(--pf-border)}
.pf[data-theme="galeri"] .pf-contact-links span{min-width:0;color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-contact-links a{font:400 1.25rem/1.3 var(--pf-font-heading);text-decoration-color:var(--pf-border);text-decoration-thickness:1px;text-underline-offset:5px}
.pf[data-theme="galeri"] .pf-contact-links a:hover{text-decoration-color:var(--pf-accent-text)}
.pf[data-theme="galeri"] .pf-loc{padding:14px;border-color:var(--pf-border);border-radius:var(--pf-radius);background:var(--pf-surface)}
.pf[data-theme="galeri"] .pf-loc__map{border-radius:var(--pf-radius-sm)}
.pf[data-theme="galeri"] .pf-loc__map img{filter:grayscale(1)}
.pf[data-theme="galeri"] .pf-loc__city b{font-weight:400;font-size:1.5rem}
.pf[data-theme="galeri"] .pf-loc .pf-chip{border:1px solid var(--pf-border);background:none;font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-loc__open{color:var(--pf-text);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase;text-underline-offset:5px}
.pf[data-theme="galeri"] .pf-form label{color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-form input:not([type=hidden]),.pf[data-theme="galeri"] .pf-form textarea{border-width:1px;border-color:var(--pf-border);border-radius:var(--pf-radius-sm);background:var(--pf-surface);font-size:16px}
.pf[data-theme="galeri"] :is(.pf-pdf,.pf-link,.pf-embed__open){border-color:var(--pf-border);background:var(--pf-surface)}
.pf[data-theme="galeri"] :is(.pf-pdf b,.pf-link b){font:400 1.3rem/1.25 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-embed__provider{font-weight:300;font-style:italic}
.pf[data-theme="galeri"] .pf-gallery{gap:var(--gl-col)}
.pf[data-theme="galeri"] .pf-gallery figure{gap:10px}
.pf[data-theme="galeri"] .pf-gallery figcaption{font:italic 400 16px/1.4 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-metrics:not(.gl-stats) .pf-metric__value{font-style:italic;font-weight:300;letter-spacing:-.02em;font-variant-numeric:oldstyle-nums proportional-nums}
.pf[data-theme="galeri"] .pf-metrics:not(.gl-stats) .pf-metric__label{font-size:13.5px}
.pf[data-theme="galeri"] .pf-metrics[data-variant="kpi"] .pf-metric{background:var(--pf-surface)}
.pf[data-theme="galeri"] .pf-workpage{max-width:var(--pf-max-width);gap:clamp(44px,5vw,88px);padding-block:8px 24px}
.pf[data-theme="galeri"] .pf-workpage__back{min-height:44px;padding:0;border:0;color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-workpage__back:hover{background:none;color:var(--pf-text)}
.pf[data-theme="galeri"] .pf-detail__head{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:28px;align-items:start}
.pf[data-theme="galeri"] .pf-detail__head>*{grid-column:1/-1;min-width:0}
.pf[data-theme="galeri"] .pf-detail__title{font:italic 300 clamp(2.75rem,1.2rem + 5.2vw,7.5rem)/.98 var(--pf-font-heading);letter-spacing:-.03em}
.pf[data-theme="galeri"] .pf-detail__head>.pf-detail__summary{grid-column:1/span 7;color:var(--pf-text);font:300 clamp(1.3rem,1.05rem + .8vw,1.9rem)/1.35 var(--pf-font-heading)}
.pf[data-theme="galeri"] .pf-detail__head>.pf-detail__meta{grid-column:9/-1;display:grid;gap:14px}
.pf[data-theme="galeri"] .pf-detail__meta>span{display:grid;gap:4px;padding-top:12px;border-top:1px solid var(--pf-border);color:var(--pf-muted);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-detail__meta b{color:var(--pf-text);font:italic 400 1.35rem/1.3 var(--pf-font-heading);letter-spacing:0;text-transform:none}
.pf[data-theme="galeri"] .pf-workpage .pf-blocks{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gl-col);row-gap:clamp(40px,4.5vw,72px)}
.pf[data-theme="galeri"] .pf-workpage .pf-blocks>*{grid-column:3/span 8}
.pf[data-theme="galeri"] .pf-workpage .pf-blocks>:is(.pf-gallery,.pf-video,.pf-embed[data-shape="wide"]){grid-column:1/-1}
.pf[data-theme="galeri"] .pf-workpage .pf-prose{max-width:none;font-size:17.5px;line-height:1.8}
.pf[data-theme="galeri"] .pf-workpage .pf-prose :is(h2,h3,h4){margin-top:1.5em;font:300 clamp(1.7rem,1.2rem + 1.2vw,2.5rem)/1.12 var(--pf-font-heading);letter-spacing:-.012em}
.pf[data-theme="galeri"] .pf-workpage .pf-prose>:is(h2,h3,h4):first-child{margin-top:0}
.pf[data-theme="galeri"] .pf-workpage>.pf-btns{justify-content:center}
.pf[data-theme="galeri"] .pf-workpage__more{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--gl-col);padding-top:clamp(28px,3vw,44px)}
.pf[data-theme="galeri"] .pf-workpage__step{gap:12px;padding:0;border:0;border-radius:0}
.pf[data-theme="galeri"] .pf-workpage__step:hover{background:none}
.pf[data-theme="galeri"] .pf-workpage__step span{color:var(--pf-accent-text);font:var(--gl-label);letter-spacing:var(--gl-track)}
.pf[data-theme="galeri"] .pf-workpage__step b{font:italic 300 clamp(1.7rem,1.2rem + 1.5vw,2.75rem)/1.08 var(--pf-font-heading);letter-spacing:-.015em}
.pf[data-theme="galeri"] .pf-workpage__step:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
.pf[data-theme="galeri"] .pf-foot{width:calc(100% - 2 * var(--pf-gutter));max-width:var(--pf-max-width);padding:28px 0 44px;border-top:1px solid var(--pf-border);font:var(--gl-label);letter-spacing:var(--gl-track);text-transform:uppercase}
.pf[data-theme="galeri"] .pf-badge{letter-spacing:.08em}
@media (min-width:761px){.pf[data-theme="galeri"] .gl-hero .pf-chip+.pf-chip{margin-inline-start:18px;padding-inline-start:18px;border-inline-start:1px solid var(--pf-border)}.pf[data-theme="galeri"] .gl-custom:has(>.gl-custom__image){grid-template-rows:minmax(0,1fr) auto auto}.pf[data-theme="galeri"] .gl-custom>.gl-custom__image{grid-column:1/span 7;grid-row:1/span 3}.pf[data-theme="galeri"] .gl-custom:has(>.gl-custom__image)>.pf-prose{grid-column:9/-1;grid-row:2}.pf[data-theme="galeri"] .gl-custom:has(>.gl-custom__image)>.pf-btns{grid-column:9/-1;grid-row:3}}
@media (max-width:900px){.pf[data-theme="galeri"] .gl-hero[data-variant="big-name"] .gl-portrait{grid-column:9/-1}.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__price{grid-column:1;grid-row:3;text-align:start}}
@media (max-width:760px){.pf[data-theme="galeri"]{--gl-gap:104px}.pf[data-theme="galeri"] .pf-nav{min-height:68px}.pf[data-theme="galeri"] .gl-hero .pf-chips{flex-direction:column;align-items:flex-start;gap:8px}.pf[data-theme="galeri"] .gl-main{padding-top:16px}.pf[data-theme="galeri"] .gl-hero,.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo]{grid-template-columns:minmax(0,1fr);grid-template-rows:none;row-gap:32px}.pf[data-theme="galeri"] .gl-hero>*,.pf[data-theme="galeri"] .gl-hero[data-photo]>*,.pf[data-theme="galeri"] .gl-hero:not([data-photo]) .gl-stats.pf-metrics{grid-column:1/-1!important;grid-row:auto!important;margin-top:0}.pf[data-theme="galeri"] .gl-hero[data-variant="big-name"] .gl-portrait{width:min(66%,300px);justify-self:end}.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo] .gl-portrait{order:-1}.pf[data-theme="galeri"] .gl-hero[data-variant="photo-right"][data-photo] .gl-portrait{width:88%;justify-self:end}.pf[data-theme="galeri"] .gl-name,.pf[data-theme="galeri"] .gl-hero:is([data-variant="photo-left"],[data-variant="photo-right"])[data-photo] .gl-name{font-size:max(2rem,min(4.75rem,calc(100cqi / (var(--name-word) * .5))))}.pf[data-theme="galeri"] .gl-hero:not([data-photo]) .gl-stats.pf-metrics{grid-auto-flow:column;padding-top:22px;border-top:1px solid var(--pf-border)}.pf[data-theme="galeri"] .gl-hero:not([data-photo]) .gl-stats .pf-metric{padding:0 14px 0 0;border-top:0}.pf[data-theme="galeri"] .gl-stats .pf-metric{padding-inline:0 12px}.pf[data-theme="galeri"] .gl-stats .pf-metric+.pf-metric{padding-inline-start:12px}.pf[data-theme="galeri"] .gl-stats .pf-metric__value{font-size:clamp(1.9rem,1rem + 4vw,2.4rem)}.pf[data-theme="galeri"] .gl-stats .pf-metric__label{letter-spacing:calc(var(--gl-track) * .5)}.pf[data-theme="galeri"] .gl-room__title{margin-bottom:36px}.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate{grid-column:1/-1!important;margin-top:0!important}.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+2){width:74%;justify-self:end}.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n+3){width:86%}.pf[data-theme="galeri"] .gl-plates[data-variant="featured-grid"]>.gl-plate:nth-child(5n){width:86%;justify-self:end}.pf[data-theme="galeri"] .gl-plates{row-gap:64px}.pf[data-theme="galeri"] .gl-plates[data-variant="grid-2"]{grid-template-columns:minmax(0,1fr)}.pf[data-theme="galeri"] .gl-plates[data-variant="grid-2"]>.gl-plate:nth-child(even){margin-top:0;margin-inline-start:14%}.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__link{grid-template-columns:minmax(0,1fr) 96px;gap:16px}.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__label{grid-template-columns:minmax(0,1fr);row-gap:8px}.pf[data-theme="galeri"] .gl-plates[data-variant="list"] .gl-plate__summary{display:none}.pf[data-theme="galeri"] .gl-lead>*,.pf[data-theme="galeri"] .gl-lead>:first-child{grid-column:1/-1}.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr)}.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service>*,.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service h3,.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__price,.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__desc,.pf[data-theme="galeri"] .gl-services[data-variant="list"] .pf-service__cta{grid-column:1;grid-row:auto}.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote,.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote:nth-child(even),.pf[data-theme="galeri"] .gl-quotes[data-variant="cards"]>.pf-quote:only-child{grid-column:1/-1}.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{grid-template-columns:minmax(0,1fr)}.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>*,.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__role,.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__when{grid-column:1;grid-row:auto}.pf[data-theme="galeri"] .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem>.pf-cvitem__head>.pf-cvitem__when{order:-1}.pf[data-theme="galeri"] .gl-custom>*{grid-column:1/-1}.pf[data-theme="galeri"] .gl-closing{grid-template-columns:minmax(0,1fr);grid-template-rows:none}.pf[data-theme="galeri"] .gl-closing>*,.pf[data-theme="galeri"] .gl-closing>.pf-loc,.pf[data-theme="galeri"] .gl-closing:not(:has(>.gl-cta))>.pf-loc{grid-column:1;grid-row:auto}.pf[data-theme="galeri"] .pf-contact-links li{grid-template-columns:minmax(0,1fr)}.pf[data-theme="galeri"] .pf-detail__head>*,.pf[data-theme="galeri"] .pf-detail__head>.pf-detail__summary,.pf[data-theme="galeri"] .pf-detail__head>.pf-detail__meta{grid-column:1/-1}.pf[data-theme="galeri"] .pf-workpage .pf-blocks>*{grid-column:1/-1}.pf[data-theme="galeri"] .pf-workpage__more{grid-template-columns:minmax(0,1fr)}.pf[data-theme="galeri"] .pf-foot{justify-content:center;text-align:center}}
@media (prefers-reduced-motion:reduce){.pf[data-theme="galeri"] .gl-plate__link:is(:hover,:focus-visible) .gl-plate__blank>span,.pf[data-theme="galeri"] .pf-service__cta:hover .pf-icon{transform:none;translate:none}}
@media print{.pf[data-theme="galeri"]{--gl-gap:48px}.pf[data-theme="galeri"] .gl-name{font-size:4rem!important}.pf[data-theme="galeri"] .gl-portrait{box-shadow:none}.pf[data-theme="galeri"] .gl-plates>.gl-plate{margin-top:0!important}.pf[data-theme="galeri"] :is(.gl-plate,.pf-quote,.pf-cvitem,.pf-service,.gl-portrait){break-inside:avoid}.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"]{display:grid;gap:32px;overflow:visible}.pf[data-theme="galeri"] .gl-quotes[data-variant="carousel"]>.pf-quote{margin:0;padding:0;border:0}}
`;
