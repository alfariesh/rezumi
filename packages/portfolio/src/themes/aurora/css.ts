/** Every Aurora rule is scoped under the theme's root. */
const A = '.pf[data-theme="aurora"]';
/** The theme's own header, when the person keeps it (the navigation designs restyle `.pf-head` themselves). */
const N = '.pf[data-theme="aurora"]:not([data-nav])';
/** Glass: a translucent surface that blurs and saturates what passes behind it, with a lit top edge and a hairline. */
const GLASS =
	"background:var(--au-glass);-webkit-backdrop-filter:var(--au-blur);backdrop-filter:var(--au-blur);box-shadow:var(--au-lift)";
/** Film grain over the blooms (an SVG noise tile), so wide soft gradients don't band. */
const GRAIN =
	"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Aurora: frosted glass over light. The page's ground is a quiet field lit by three soft blooms drawn from the accent
 * (the accent, and two neighbours on the colour wheel where relative colours work), fixed behind the content on the
 * root's `::before`, with a faint grain on `::after`. Content sits on glass: translucent surface, blur and saturation,
 * a lit top edge and a hairline ring drawn as inset shadows. The blooms are radial gradients, not blurred layers, so
 * the page paints them once; their slow drift moves the layer by transform only and stops for reduced motion.
 *
 * The header's glass sits on its `::before` (a filter on the header would trap the phone drawer). Mode-dependent
 * values (the lit edge, shadows) use `light-dark()` where supported, so the light scheme is milky glass over pastel
 * blooms, not a washed-out copy of the dark one. Printing drops the blooms and draws solid surfaces with borders.
 */
export const AURORA_CSS = String.raw`
${A}{--pf-max-width:1180px;--pf-radius:22px;--pf-radius-xs:8px;--pf-radius-sm:14px;--pf-radius-lg:30px;--pf-radius-ctl:999px;--au-k:.62;--au-a:color-mix(in oklab,var(--pf-accent) 34%,transparent);--au-b:color-mix(in oklab,var(--pf-accent-text) 24%,transparent);--au-c:color-mix(in oklab,var(--pf-accent) 20%,transparent);--au-hue:var(--pf-accent-hover);--au-glow:color-mix(in oklab,var(--pf-accent) 55%,transparent);overflow-x:clip;font-synthesis-weight:none}
${A},${A} [data-bg="image"]{--au-glass:color-mix(in oklab,var(--pf-surface) 56%,transparent);--au-glass-strong:color-mix(in oklab,var(--pf-surface) 82%,transparent);--au-tint:color-mix(in oklab,var(--pf-text) 5%,transparent);--au-line:color-mix(in oklab,var(--pf-text) 12%,transparent);--au-hair:color-mix(in oklab,var(--pf-text) 9%,transparent);--au-shine:rgb(255 255 255/.1);--au-drop:rgb(0 0 0/.45);--au-blur:blur(24px) saturate(1.6);--au-ring:inset 0 1px 0 var(--au-shine),inset 0 0 0 1px var(--au-line);--au-lift:var(--au-ring),0 24px 48px -28px var(--au-drop)}
@supports (color:light-dark(white,black)){${A},${A} [data-bg="image"]{--au-glass:light-dark(color-mix(in oklab,var(--pf-surface) 50%,transparent),color-mix(in oklab,var(--pf-surface) 56%,transparent));--au-shine:light-dark(rgb(255 255 255/.8),rgb(255 255 255/.1));--au-drop:light-dark(color-mix(in oklab,var(--pf-text) 16%,transparent),rgb(0 0 0/.5))}}
@supports (color:oklch(from red l c h)){${A}{--au-a:oklch(from var(--pf-accent) clamp(.5,l,.78) max(c,.12) h/.42);--au-b:oklch(from var(--pf-accent) clamp(.52,l,.8) max(c,.13) calc(h - 50)/.34);--au-c:oklch(from var(--pf-accent) clamp(.48,l,.76) max(c,.11) calc(h + 35)/.28);--au-hue:oklch(from var(--pf-accent) l c calc(h - 50))}}
${A}[data-font-pair="sora-dm"]{--au-k:.66}
${A}[data-font-pair="outfit"]{--au-k:.56}
${A}[data-font-pair="unbounded-albert"]{--au-k:.84}
${A}[data-font-pair="instrument"]{--au-k:.46}
${A}[data-font-pair="instrument"] :is(.au-name,.au-head .pf-section__title,.au-cta,.pf-detail__title){font-weight:400;letter-spacing:-.02em}
${A}::before,${A}::after{content:"";position:fixed;z-index:-1;pointer-events:none}
${A}::before{inset:-10vmax;background:radial-gradient(46vmax 34vmax at 22% 16%,var(--au-a),transparent 70%),radial-gradient(40vmax 32vmax at 84% 24%,var(--au-b),transparent 70%),radial-gradient(54vmax 38vmax at 56% 90%,var(--au-c),transparent 72%)}
${A}::after{inset:0;opacity:.07;background:${GRAIN} 0 0/180px 180px}
${A} ::selection{background:color-mix(in oklab,var(--pf-accent) 42%,transparent)}
${A} .au-main{display:grid;gap:clamp(96px,11vw,160px);padding-block:clamp(40px,7vw,88px) clamp(72px,9vw,120px)}
${A} .pf-section{scroll-margin-top:100px}

${A} .au-orb{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 30% 22%,rgb(255 255 255/.42),transparent 56%),linear-gradient(140deg,var(--pf-accent),var(--au-hue));color:var(--pf-on-accent);font:700 12px/1 var(--pf-font-body);letter-spacing:.02em;box-shadow:0 0 0 1px var(--au-line),0 6px 22px -6px var(--au-glow)}
${A} .au-brand{gap:12px;font:600 var(--pf-text-md)/1.2 var(--pf-font-heading);letter-spacing:-.01em}
${N} .au-top{position:sticky;top:12px;z-index:40;margin-top:14px}
${N} .au-top::before{content:"";position:absolute;z-index:-1;inset-block:0;inset-inline:max(8px,calc(var(--pf-gutter) - 8px));border-radius:var(--pf-radius-ctl);background:var(--au-glass-strong);-webkit-backdrop-filter:var(--au-blur);backdrop-filter:var(--au-blur);box-shadow:var(--au-lift)}
${N} .au-top .pf-nav{min-height:60px;padding-inline:10px 2px}
${A} .pf-nav__links{gap:2px}
${A} .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:var(--pf-radius-ctl);transition:background-color .2s,color .2s,box-shadow .2s}
${A} .pf-nav__links a:not(.pf-btn):hover{background:var(--au-tint);color:var(--pf-text)}
${A} .pf-nav__links a[aria-current]:not(.pf-btn){background:color-mix(in oklab,var(--pf-accent) 16%,transparent);color:var(--pf-text);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pf-accent) 34%,transparent),0 0 22px -6px var(--au-glow)}
${A} .pf-head .pf-nav__links li:has(+.au-navcta){display:none}
${A} .au-navcta{margin-inline-start:8px}
${A} .au-navcta .pf-btn{min-height:44px;padding:0 1.2em;color:var(--pf-on-accent)}
${A} .pf-menu>summary{border:0;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-line)}
${A}:not([data-menu]) .pf-menu__list{border:0;border-radius:var(--pf-radius);background:var(--au-glass-strong);-webkit-backdrop-filter:var(--au-blur);backdrop-filter:var(--au-blur);box-shadow:var(--au-ring),0 24px 60px -20px var(--au-drop)}

${A} .pf-btn{min-height:48px;padding:0 1.35em;border:0;letter-spacing:-.005em;transition:background-color .2s,box-shadow .3s,color .2s}
${A} .pf-btn--primary,${A} .pf-btn--primary:hover{background:linear-gradient(180deg,rgb(255 255 255/.18),rgb(255 255 255/0) 60%),var(--pf-accent);box-shadow:inset 0 0 0 1px var(--pf-accent-edge),inset 0 1px 0 rgb(255 255 255/.3),0 10px 30px -10px var(--au-glow)}
${A} .pf-btn--primary:is(:hover,:focus-visible){background-color:var(--pf-accent-hover);box-shadow:inset 0 0 0 1px var(--pf-accent-edge),inset 0 1px 0 rgb(255 255 255/.3),0 14px 44px -8px var(--au-glow),0 0 0 4px color-mix(in oklab,var(--pf-accent) 18%,transparent)}
${A} .pf-btn--secondary{background:var(--au-glass);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:var(--au-ring);color:var(--pf-text)}
${A} .pf-btn--secondary:hover{background:var(--au-glass-strong);box-shadow:var(--au-ring),0 12px 32px -14px var(--au-glow)}
${A} .pf-chip{padding:.4em .9em;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair);color:var(--pf-text)}
${A} .pf-chip--open::before{box-shadow:0 0 0 3px color-mix(in oklab,var(--pf-positive) 24%,transparent),0 0 14px 2px color-mix(in oklab,var(--pf-positive) 70%,transparent)}
${A} .pf-tags li{padding:3px 10px;border:0;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair)}

${A} .au-sec{display:grid;gap:clamp(28px,3.5vw,44px);min-width:0}
${A} .au-head{display:grid;justify-items:start;gap:16px}
${A} .au-eyebrow{display:inline-flex;align-items:center;gap:10px;padding:5px 12px 5px 10px;border-radius:var(--pf-radius-ctl);background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair);color:var(--pf-accent-text);font:600 var(--pf-text-xs)/1.2 var(--pf-font-body);letter-spacing:.12em}
${A} .au-eyebrow::before,${A} .au-extras .pf-extra__title::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:var(--pf-accent-text);box-shadow:0 0 0 3px color-mix(in oklab,var(--pf-accent) 22%,transparent),0 0 12px 2px var(--au-glow)}
${A} .au-head .pf-section__title{font-size:clamp(2.1rem,1.4rem + 2.6vw,3.75rem);font-weight:600;line-height:1.02;letter-spacing:-.04em}

${A} .au-hero{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;min-width:0;align-items:start}
${A} .au-hero>*{min-width:0}
${A} .au-hero[data-bg]:not([data-bg="plain"]){--pf-hero-ground:var(--au-glass);padding:clamp(24px,5vw,56px);border-radius:var(--pf-radius-lg);box-shadow:var(--au-ring);background:var(--pf-hero-bg)}
${A} .au-hero__lede{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
${A} .au-hero__lede .pf-chip{padding:.5em 1.05em .5em .9em;background:var(--au-glass);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:var(--au-ring);font-size:var(--pf-text-sm)}
${A} .au-avatar{width:48px;height:48px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px color-mix(in oklab,var(--pf-bg) 50%,transparent),0 0 0 4px var(--au-line),0 10px 30px -8px var(--au-glow)}
${A} .au-hero__name{container-type:inline-size}
${A} .au-hero__name .au-name{text-align:match-parent}
${A} .au-name{padding-block:.04em .1em;font-size:max(1.75rem,min(var(--au-name-max,6.75rem),calc(100cqi / (var(--name-word) * var(--au-k)))));font-weight:600;line-height:.98;letter-spacing:-.045em}
${A} .au-hero__copy{display:grid;justify-items:start;gap:18px}
${A} .au-hero__copy>*{max-width:100%}
${A} .au-headline{font:500 clamp(1.25rem,1.05rem + .8vw,1.75rem)/1.3 var(--pf-font-heading);letter-spacing:-.015em;color:color-mix(in oklab,var(--pf-text) 88%,var(--pf-bg))}
${A} .au-greeting{max-width:44ch;color:color-mix(in oklab,var(--pf-text) 76%,var(--pf-bg));font-size:clamp(1.05rem,1rem + .25vw,1.2rem);line-height:1.6}
${A} .au-hero .pf-btns{margin-top:10px;gap:12px}
${A} .au-card{position:relative;display:grid;align-content:start;gap:16px;padding:12px;border-radius:var(--pf-radius-lg);${GLASS},0 40px 100px -40px var(--au-glow)}
${A} .au-card>:not(.au-card__photo){margin-inline:10px}
${A} .au-card>:last-child:not(.au-card__photo){margin-bottom:10px}
${A} .au-card>:first-child:not(.au-card__photo){margin-top:10px}
${A} .au-card__photo{position:relative;overflow:hidden;border-radius:calc(var(--pf-radius-lg) * .7)}
${A} .au-card__photo img{width:100%;aspect-ratio:4/5;object-fit:cover}
${A} .au-card__photo .pf-chips{position:absolute;inset-inline-start:12px;bottom:12px;max-width:calc(100% - 24px)}
${A} .au-card__photo .pf-chip{background:color-mix(in oklab,var(--pf-bg) 58%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px rgb(255 255 255/.16);font-size:var(--pf-text-sm)}
${A} .au-card .pf-opento{font-size:var(--pf-text-sm)}
${A} .au-stats.pf-metrics{--pf-metric-value:clamp(1.6rem,1.3rem + 1vw,2.1rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr));gap:8px}
${A} .au-stats .pf-metric{gap:4px;padding:14px 16px;border-radius:var(--pf-radius-sm);background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair)}
${A} .au-stats .pf-metric__value{font-weight:600;letter-spacing:-.03em}
${A} .au-stats .pf-metric__label{color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .au-hero[data-variant="photo-top"]{justify-items:center;text-align:center}
${A} .au-hero[data-variant="photo-top"] :is(.au-hero__lede,.au-hero__lede .pf-chips,.pf-btns){justify-content:center}
${A} .au-hero[data-variant="photo-top"] .au-hero__lede{flex-direction:column;gap:20px}
${A} .au-hero[data-variant="photo-top"] .au-avatar{width:120px;height:120px;box-shadow:0 0 0 5px color-mix(in oklab,var(--pf-bg) 50%,transparent),0 0 0 6px var(--au-line),0 24px 70px -12px var(--au-glow)}
${A} .au-hero[data-variant="photo-top"] .au-hero__name{width:100%}
${A} .au-hero[data-variant="photo-top"] .au-hero__copy{justify-items:center}
${A} .au-hero[data-variant="photo-top"] .au-card{width:100%;margin-top:20px;padding:12px;text-align:start}
${A} .au-hero[data-variant="big-name"]{--au-name-max:min(16rem,17vw)}
${A} .au-hero[data-variant="big-name"] .au-name{line-height:.92;letter-spacing:-.055em}

${A} .au-lead{max-width:none;padding:clamp(28px,4.5vw,64px);border-radius:var(--pf-radius-lg);${GLASS};font-size:clamp(1.1rem,1rem + .4vw,1.3rem);line-height:1.65}
${A} .au-lead>*{max-width:62ch}
${A} .au-lead>p:first-child:not(:only-child){max-width:30ch;font:500 clamp(1.5rem,1.15rem + 1.4vw,2.35rem)/1.25 var(--pf-font-heading);letter-spacing:-.025em}
${A} .au-lead>p:first-child:not(:only-child) strong{font-weight:inherit}
${A} .pf-prose a{color:var(--pf-accent-text)}
${A} .pf-prose blockquote{border-inline-start-color:var(--pf-accent);font-style:normal}

${A} .au-works{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,2vw,24px);margin:0;padding:0;list-style:none}
${A} .au-works[data-variant="grid-3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
${A} .au-work{display:grid;min-width:0}
${A} .au-work__link{display:grid;align-content:start;padding:10px;border-radius:var(--pf-radius);${GLASS};color:inherit;text-decoration:none;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
${A} .au-work__link:is(:hover,:focus-visible){transform:translateY(-4px);box-shadow:var(--au-ring),0 0 0 1px color-mix(in oklab,var(--pf-accent) 32%,transparent),0 36px 72px -28px var(--au-glow)}
${A} .au-work__frame{position:relative;display:block;overflow:hidden;border-radius:calc(var(--pf-radius) * .62)}
${A} .au-work__frame::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgb(255 255 255/.12);pointer-events:none}
${A} .au-work__cover{--pf-cover-ratio:16/10}
${A} .au-work__cover img{transition:transform .7s cubic-bezier(.2,.8,.2,1)}
${A} .au-work__link:is(:hover,:focus-visible) .au-work__cover img{transform:scale(1.04)}
${A} .au-work__tags{position:absolute;inset-inline-start:12px;top:12px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 24px)}
${A} .au-work__tags>span{padding:4px 10px;border-radius:var(--pf-radius-ctl);background:color-mix(in oklab,var(--pf-bg) 58%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px rgb(255 255 255/.14);color:var(--pf-text);font-size:var(--pf-text-xs);font-weight:600;line-height:1.4}
${A} .au-work__text{display:grid;align-content:start;gap:8px;min-width:0;padding:16px 10px 10px}
${A} .au-work[data-image="false"] .au-work__text{padding:18px 16px 16px}
${A} .au-work__row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
${A} .au-work__title{font-size:clamp(1.15rem,1.05rem + .35vw,1.35rem);font-weight:600;line-height:1.25;letter-spacing:-.02em}
${A} .au-go{display:grid;place-items:center;flex:none;width:34px;height:34px;margin-top:-4px;border-radius:50%;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair);color:var(--pf-text);transition:background-color .25s,color .25s,box-shadow .25s}
${A} .au-go svg{width:16px;height:16px}
${A} .au-work__link:is(:hover,:focus-visible) .au-go{background:var(--pf-accent);color:var(--pf-on-accent);box-shadow:0 0 22px -2px var(--au-glow)}
${A} .au-work__summary{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.55}
${A} .au-work__meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:4px;color:var(--pf-muted);font-size:var(--pf-text-xs)}
${A} .pf-work-metric{background:color-mix(in oklab,var(--pf-accent) 14%,transparent);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pf-accent) 28%,transparent)}
${A} .au-works[data-variant="grid-3"] .au-work__cover{--pf-cover-ratio:4/3}
${A} .au-works[data-variant="grid-3"] .au-work__title{font-size:var(--pf-text-lg)}
${A} .au-work--lead,${A} .au-works[data-variant="featured-grid"]>.au-work:last-child:nth-child(even),${A} .au-works[data-variant="grid-2"]>.au-work:last-child:nth-child(odd){grid-column:1/-1}
${A} .au-work--lead .au-work__title{font-size:clamp(1.6rem,1.15rem + 1.5vw,2.5rem);line-height:1.1;letter-spacing:-.035em}
${A} .au-work--lead .au-work__summary{font-size:var(--pf-text-md)}
${A} .au-work--lead .au-go{width:44px;height:44px}

${A} .au-services{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:0;padding:0;list-style:none}
${A} .au-services:not([data-variant="list"]):is(:has(>:nth-child(2):last-child),:has(>:nth-child(4):last-child)){grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
${A} .au-services:not([data-variant="list"]) .pf-service{display:grid;align-content:start;gap:14px;padding:clamp(22px,2.4vw,30px);border-radius:var(--pf-radius);${GLASS}}
${A} .pf-service__head{display:grid;justify-items:start;gap:12px}
${A} .pf-service h3{display:grid;justify-items:start;gap:20px;font-size:clamp(1.2rem,1.1rem + .35vw,1.4rem);font-weight:600;line-height:1.2;letter-spacing:-.02em}
${A} .pf-service h3 svg{width:46px;height:46px;padding:11px;border-radius:var(--pf-radius-sm);background:color-mix(in oklab,var(--pf-accent) 16%,transparent);color:var(--pf-accent-text);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pf-accent) 32%,transparent),0 10px 28px -10px var(--au-glow)}
${A} .pf-service__price{padding:4px 12px;border-radius:var(--pf-radius-ctl);background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair);color:var(--pf-accent-text);font-size:var(--pf-text-xs);font-weight:600}
${A} .pf-service__desc{color:var(--pf-muted);font-size:var(--pf-text-sm);line-height:1.6}
${A} .pf-service__cta{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:36px;color:var(--pf-accent-text);font-size:var(--pf-text-sm);font-weight:600;text-decoration:none}
${A} .pf-service__cta:hover{text-decoration:underline;text-underline-offset:4px}
${A} .au-services[data-variant="list"]{grid-template-columns:minmax(0,1fr);gap:0;padding:6px clamp(20px,3vw,40px);border-radius:var(--pf-radius-lg);${GLASS}}
${A} .au-services[data-variant="list"] .pf-service{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 40px;padding-block:26px;border-top:1px solid var(--au-hair)}
${A} .au-services[data-variant="list"] .pf-service:first-child{border-top:0}
${A} .au-services[data-variant="list"] .pf-service>*{grid-column:1}
${A} .au-services[data-variant="list"] .pf-service__cta{grid-column:2;grid-row:1/span 2;padding:0 18px;border-radius:var(--pf-radius-ctl);background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-line);min-height:42px}
${A} .au-services[data-variant="list"] .pf-service__head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
${A} .au-services[data-variant="list"] .pf-service h3{display:flex;align-items:center;gap:16px}
${A} .au-services[data-variant="list"] .pf-service h3 svg{width:40px;height:40px;padding:9px}
${A} .au-services[data-variant="list"] .pf-service__desc{max-width:64ch}
${A} .au-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:56px}

${A} .au-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:0;padding:0;list-style:none}
${A} .au-quotes .pf-quote{display:grid;align-content:space-between;gap:28px;min-width:0;padding:clamp(24px,2.6vw,34px);border-radius:var(--pf-radius);${GLASS}}
${A} .au-quotes blockquote{font:500 clamp(1.1rem,1rem + .4vw,1.3rem)/1.5 var(--pf-font-heading);letter-spacing:-.01em}
${A} .au-quotes blockquote::before{content:"\201C";content:"\201C"/"";display:block;height:.5em;margin-bottom:18px;color:var(--pf-accent-text);font:600 3.6em/1 var(--pf-font-heading);text-shadow:0 0 28px var(--au-glow)}
${A} .au-quotes>.pf-quote:only-child{justify-items:center;padding:clamp(32px,6vw,80px);text-align:center}
${A} .au-quotes>.pf-quote:only-child blockquote{max-width:30ch;font-size:clamp(1.5rem,1.1rem + 1.6vw,2.4rem);line-height:1.3;letter-spacing:-.025em}
${A} .au-quotes[data-variant="carousel"]{display:flex;gap:16px;margin-inline:-8px calc((100% - 100vw) / 2);padding:8px 8px 20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:8px;scrollbar-width:thin;scrollbar-color:var(--au-line) transparent}
${A} .au-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(88%,620px);scroll-snap-align:start}
${A} .au-quotes[data-variant="carousel"] blockquote{font-size:clamp(1.25rem,1.05rem + .8vw,1.6rem);line-height:1.4;letter-spacing:-.015em}
${A} .pf-avatar{box-shadow:0 0 0 2px color-mix(in oklab,var(--pf-bg) 60%,transparent),0 0 0 3px color-mix(in oklab,var(--pf-accent) 45%,transparent)}
${A} .pf-quote__source{color:var(--pf-muted);font-size:var(--pf-text-xs);text-underline-offset:3px}

@media screen{:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="dark"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
@media screen and (prefers-color-scheme:dark){:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo img{filter:brightness(0) invert(1);opacity:.62}:root[data-pf-scheme="auto"] ${A} .pf-logos[data-variant="grayscale"] .pf-logo:is(:hover,:focus-visible) img{filter:brightness(0) invert(1);opacity:1}}
${A} .au-sec--clients .pf-logos{justify-content:center;gap:24px clamp(32px,5vw,72px);padding:clamp(24px,3vw,40px);border-radius:var(--pf-radius-lg);${GLASS}}
${A} .au-sec .pf-cvlist{gap:0;padding:8px clamp(20px,3vw,40px);border-radius:var(--pf-radius-lg);${GLASS}}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem{padding-block:24px;border-top:1px solid var(--au-hair)}
${A} .pf-cvlist:not([data-variant="timeline"])>.pf-cvitem:first-child{border-top:0}
${A} .pf-cvitem__head{align-items:center;gap:8px 16px}
${A} .pf-cvitem__role{font:600 var(--pf-text-lg)/1.3 var(--pf-font-heading);letter-spacing:-.015em}
${A} .pf-cvitem__roles .pf-cvitem__role{font-size:var(--pf-text-md)}
${A} .pf-cvitem__when{padding:3px 10px;border-radius:var(--pf-radius-ctl);background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-hair);font-size:var(--pf-text-xs);font-variant-numeric:normal}
${A} .pf-cvitem__roles{border-inline-start-color:var(--au-line)}
${A} .pf-cvitem .pf-prose{color:color-mix(in oklab,var(--pf-text) 80%,var(--pf-bg))}
${A} .au-sec .pf-cvlist[data-variant="timeline"]{padding:clamp(28px,3.5vw,44px)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem{padding-bottom:36px;padding-inline-start:32px;border-inline-start-color:var(--au-line)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:last-child{padding-bottom:0;border-inline-start-color:transparent}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem::before{top:5px;width:14px;height:14px;border:0;background:var(--pf-bg);box-shadow:inset 0 0 0 2px var(--pf-accent-text)}
${A} .pf-cvlist[data-variant="timeline"]>.pf-cvitem:first-child::before{background:var(--pf-accent-text);box-shadow:0 0 0 4px color-mix(in oklab,var(--pf-accent) 24%,transparent),0 0 18px 2px var(--au-glow)}
${A} .au-sec--skills .pf-tags[data-variant="chips"]{gap:10px}
${A} .au-sec--skills .pf-tags[data-variant="chips"] li{padding:10px 18px;background:var(--au-glass);box-shadow:var(--au-ring);color:var(--pf-text);font-size:var(--pf-text-md);font-weight:500}
${A} .pf-skillgroups{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
${A} .pf-skillgroup{align-content:start;gap:16px;padding:clamp(20px,2.4vw,28px);border-radius:var(--pf-radius);${GLASS}}
${A} .pf-skillgroup b{font:600 var(--pf-text-lg)/1.2 var(--pf-font-heading);letter-spacing:-.015em}
${A} .pf-skillgroup .pf-tags li{color:var(--pf-text)}

${A} .au-sec--profiles>.pf-extralist{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:20px 32px;padding:clamp(24px,3vw,40px);border-radius:var(--pf-radius-lg);${GLASS}}
${A} .au-panel{min-width:0;border-radius:var(--pf-radius-lg);${GLASS}}
${A} .au-extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:36px 44px;padding:clamp(28px,4vw,52px)}
${A} .au-extras .pf-extra__title{display:flex;align-items:center;gap:10px;margin-bottom:18px;color:var(--pf-accent-text);font:600 var(--pf-text-xs)/1.4 var(--pf-font-body);letter-spacing:.14em;text-transform:uppercase}
${A} .pf-extralist{gap:14px}
${A} .pf-extralist li b{font-weight:600}
${A}:is(:lang(ar),:lang(fa),:lang(ur)) :is(.au-eyebrow,.au-extras .pf-extra__title){letter-spacing:0}
${A} .au-panel.au-custom{display:grid;justify-items:start;gap:22px;padding:clamp(28px,4.5vw,60px);background:radial-gradient(70% 110% at 100% 0%,color-mix(in oklab,var(--pf-accent) 18%,transparent),transparent 62%),var(--au-glass)}
${A} .au-custom>*{max-width:100%}
${A} .au-custom .pf-prose{font-size:var(--pf-text-lg);line-height:1.6}
${A} .au-custom__image{width:100%;border-radius:calc(var(--pf-radius) * .8)}

${A} .au-sec--contact{padding:clamp(28px,5.5vw,80px);border-radius:var(--pf-radius-lg);${GLASS};background:radial-gradient(70% 90% at 100% 0%,color-mix(in oklab,var(--pf-accent) 24%,transparent),transparent 65%),radial-gradient(60% 80% at 0% 100%,var(--au-b),transparent 70%),var(--au-glass)}
${A} .au-contact{display:grid;justify-items:start;gap:28px;min-width:0}
${A} .au-contact>*{max-width:100%}
${A} .au-cta{max-width:22ch;font:600 clamp(1.6rem,1.2rem + 1.6vw,2.6rem)/1.12 var(--pf-font-heading);letter-spacing:-.035em}
${A} .pf-contact-links{gap:12px;font-size:var(--pf-text-md)}
${A} .pf-contact-links span{min-width:104px}
${A} .pf-contact-links a{text-decoration-color:var(--au-line);text-underline-offset:4px}
${A} .pf-contact-links a:hover{text-decoration-color:currentColor}
${A} .pf-loc{width:min(100%,460px);padding:12px;border:0;border-radius:var(--pf-radius);background:var(--au-glass-strong);box-shadow:var(--au-ring)}
${A} .pf-loc__map{border-radius:calc(var(--pf-radius) * .62)}
${A} .pf-loc__body{padding:4px 8px 8px}
${A} .pf-form input:not([type=hidden]),${A} .pf-form textarea{border:0;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-line)}
${A} .pf-form input:focus-visible,${A} .pf-form textarea:focus-visible{outline:0;box-shadow:inset 0 0 0 1.5px var(--pf-accent-text),0 0 0 4px color-mix(in oklab,var(--pf-accent) 20%,transparent)}

${A} :is(.pf-pdf,.pf-link,.pf-embed__open,.pf-workpage__step){border:0;background:var(--au-glass);-webkit-backdrop-filter:var(--au-blur);backdrop-filter:var(--au-blur);box-shadow:var(--au-ring);transition:box-shadow .3s}
${A} :is(.pf-link,.pf-embed__open,.pf-workpage__step):hover{background:var(--au-glass-strong);box-shadow:var(--au-ring),0 24px 50px -24px var(--au-glow)}
${A} .pf-pdf .pf-btn{min-height:40px;background:var(--au-tint)}
${A} .pf-metrics[data-variant="kpi"] .pf-metric{border:0;background:var(--au-glass);box-shadow:var(--au-ring)}
${A} .pf-workpage{max-width:1040px;gap:clamp(32px,4vw,48px);padding-block:clamp(16px,3vw,32px) 24px}
${A} .pf-workpage__back{border:0;background:var(--au-glass);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:var(--au-ring)}
${A} .pf-workpage__back:hover{background:var(--au-glass-strong)}
${A} .pf-detail__head{gap:18px}
${A} .pf-detail__title{font-size:clamp(2.5rem,1.5rem + 4vw,5rem);font-weight:600;line-height:1;letter-spacing:-.045em}
${A} .pf-detail__summary{max-width:46ch;color:color-mix(in oklab,var(--pf-text) 80%,var(--pf-bg))}
${A} .pf-detail__hero{padding:10px;border-radius:var(--pf-radius-lg);${GLASS},0 50px 120px -50px var(--au-glow)}
${A} .pf-detail__hero img{border-radius:calc(var(--pf-radius-lg) * .7)}
${A} .pf-workpage .pf-blocks>.pf-prose{max-width:none;padding:clamp(24px,4.5vw,56px);border-radius:var(--pf-radius-lg);${GLASS};font-size:var(--pf-text-lg);line-height:1.7}
${A} .pf-workpage .pf-blocks>.pf-prose>*{max-width:64ch}
${A} .pf-workpage__more{border-top:0;padding-top:0}
${A} .pf-workpage__step{padding:22px 24px}
${A} .pf-gallery img,${A} .pf-zoom{border-radius:var(--pf-radius-sm)}
${A} .pf-foot{border-top:1px solid var(--au-hair)}
${A} .pf-badge{border:0;background:var(--au-tint);box-shadow:inset 0 0 0 1px var(--au-line)}

@media (prefers-reduced-motion:no-preference){${A}::before{animation:au-drift 34s ease-in-out infinite alternate}${A} .pf-chip--open::before{animation:au-breathe 2.8s ease-in-out infinite}}
@keyframes au-drift{to{transform:translate3d(-3vmax,2vmax,0) rotate(5deg) scale(1.08)}}
@keyframes au-breathe{50%{opacity:.5}}
@media (prefers-reduced-motion:reduce){${A} .au-work__link:is(:hover,:focus-visible){transform:none}}
@media (min-width:961px){${A} .au-hero[data-variant="photo-right"]:not([data-solo]){grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);grid-template-rows:1fr auto auto auto 1fr;grid-template-areas:". card" "lede card" "name card" "copy card" ". card";column-gap:clamp(40px,6vw,96px);row-gap:22px}${A} .au-hero[data-variant="big-name"]:not([data-solo]){grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);grid-template-areas:"lede lede" "name name" "copy card";column-gap:clamp(40px,6vw,96px)}${A} .au-hero:not([data-solo]):not([data-variant="photo-top"]) .au-hero__lede{grid-area:lede}${A} .au-hero:not([data-solo]):not([data-variant="photo-top"]) .au-hero__name{grid-area:name}${A} .au-hero:not([data-solo]):not([data-variant="photo-top"]) .au-hero__copy{grid-area:copy}${A} .au-hero:not([data-solo]):not([data-variant="photo-top"]) .au-card{grid-area:card}${A} .au-hero[data-variant="big-name"] .au-card{margin-top:8px}${A} .au-hero[data-variant="photo-top"] .au-card:has(.au-stats){grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;column-gap:28px}${A} .au-hero[data-variant="photo-top"] .au-card:has(.au-stats)>:not(.au-stats){grid-column:1}${A} .au-hero[data-variant="photo-top"] .au-card .au-stats{grid-column:2;grid-row:1/span 3;margin:0}${A} .au-contact:has(>.pf-loc){grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);column-gap:clamp(40px,5vw,80px);row-gap:0;align-items:start}${A} .au-contact:has(>.pf-loc)>*{grid-column:1;margin-bottom:28px}${A} .au-contact>.pf-loc{grid-column:2;grid-row:1/span 6;justify-self:end;margin:0}${A} .au-work--lead[data-image="true"] .au-work__link,${A} .au-works[data-variant="featured-grid"]>.au-work:last-child:nth-child(even)[data-image="true"] .au-work__link,${A} .au-works[data-variant="grid-2"]>.au-work:last-child:nth-child(odd)[data-image="true"] .au-work__link{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);align-items:center}${A} .au-work--lead .au-work__text{gap:14px;padding:24px clamp(20px,3vw,44px)}${A} .au-works:is([data-variant="featured-grid"],[data-variant="grid-2"])>.au-work:last-child:not(.au-work--lead)[data-image="true"] .au-work__text{padding:20px clamp(20px,3vw,40px)}}
@media (min-width:1025px){${A} :is(.au-sec--about,.au-sec--experience,.au-sec--education,.au-sec--volunteer,.au-sec--skills,.au-sec--profiles,.au-sec--custom,.au-sec--resume){grid-template-columns:minmax(0,.72fr) minmax(0,2fr);column-gap:clamp(40px,5vw,72px);align-items:start}${A} :is(.au-sec--about,.au-sec--experience,.au-sec--education,.au-sec--volunteer,.au-sec--skills,.au-sec--profiles,.au-sec--custom,.au-sec--resume)>.au-head{position:sticky;top:104px}${A} :is(.au-sec--about,.au-sec--experience,.au-sec--education,.au-sec--volunteer,.au-sec--skills,.au-sec--profiles,.au-sec--custom,.au-sec--resume)>.au-head .pf-section__title{font-size:clamp(2rem,1rem + 1.7vw,2.75rem)}}
@media (max-width:960px){${A} .au-works[data-variant="grid-3"]{grid-template-columns:repeat(2,minmax(0,1fr))}${A} .au-card__photo img{aspect-ratio:1}${A} .au-hero[data-variant="photo-right"] .au-hero__copy{margin-bottom:12px}}
@media (max-width:760px){${A} .au-main{gap:96px}${A} .au-works,${A} .au-works[data-variant="grid-3"]{grid-template-columns:minmax(0,1fr)}${A} .au-works[data-variant="grid-3"] .au-work__cover{--pf-cover-ratio:16/10}${A} .au-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr)}${A} .au-services[data-variant="list"] .pf-service__cta{grid-column:1;grid-row:auto;justify-self:start}${A} .au-services[data-variant="list"] .pf-service:has(h3>svg) .pf-service__desc{padding-inline-start:0}${A} .au-hero .pf-btns{width:100%}${A} .au-hero .pf-btn{flex:1 1 auto}${A} .pf-contact-links li{display:grid;gap:0}}
@media print{${A}::before,${A}::after,${N} .au-top::before{display:none}${A} :is(.au-card,.au-panel,.au-lead,.au-work__link,.au-services:not([data-variant="list"]) .pf-service,.au-services[data-variant="list"],.au-quotes .pf-quote,.au-sec .pf-cvlist,.pf-skillgroup,.au-sec--clients .pf-logos,.au-sec--profiles>.pf-extralist,.au-sec--contact,.pf-loc,.pf-pdf,.pf-link,.pf-embed__open,.pf-detail__hero,.pf-workpage .pf-blocks>.pf-prose,.pf-btn--secondary){border:1px solid var(--pf-border);background:var(--pf-surface);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}${A} .au-name{-webkit-text-fill-color:currentColor;background:none}${A} .au-work__link{transform:none}${A} .au-main{gap:48px}}
`;
