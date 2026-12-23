import { ILLUSTRATED_CSS } from "../illustrated-css";
export const TAMAN_CSS =
	ILLUSTRATED_CSS +
	String.raw`
.pf[data-theme="taman"]{--pf-max-width:1350px;--pf-radius:24px}
.art-main{padding-top:8px}
.art-brand{font:600 1.35rem var(--pf-font-heading)}
.tm-hero{position:relative;isolation:isolate;display:grid;justify-items:center;gap:20px;padding:48px 18% max(180px,14%);text-align:center;border-radius:var(--pf-radius);overflow:hidden}
.tm-hero[data-bg]:not([data-bg="plain"]){padding:60px 8%;background:var(--pf-hero-bg)}
.tm-garden{position:absolute;inset:0;width:100%;height:100%;max-height:min(750px,58vw);top:auto;mask-image:linear-gradient(transparent,#000 10%);z-index:-1}
.tm-hero[data-bg="plain"]{background:#fff2d4;color:#193f33;--pf-text:#193f33;--pf-muted:#445841;--pf-bg:#fff2d4;--pf-surface:#fff9ea;--pf-border:#c9c8a6;--pf-accent-text:#28583e;--pf-positive:#265b37}
.tm-photo{width:112px;height:134px;object-fit:cover;border-radius:50%;outline:1px solid currentColor;outline-offset:5px}
.tm-hero[data-variant="big-name"] .tm-photo{order:1;width:80px;height:80px}
.tm-hero .art-copy{justify-items:center;gap:14px;max-width:100%}
.tm-hero .art-name{font-weight:400;font-size:min(clamp(3rem,5.1vw,4.5rem),calc(100vw / var(--name-word)));line-height:1.04;letter-spacing:-.055em}
.tm-hero :is(.pf-btns,.pf-chips){justify-content:center}
.art-section,.art-stats.pf-metrics{max-width:1000px;margin-inline:auto}
.art-stats.pf-metrics{text-align:center}
.art-section .pf-section__title{text-align:center;font-weight:400}
.art-section .pf-section__title:before{content:"✽";display:block;color:var(--pf-accent-text);font-size:24px;margin-bottom:12px}
.art-lead{margin-inline:auto}
.art-projects[data-variant="grid-2"] .art-cover{border-radius:50% 50% var(--pf-radius) var(--pf-radius);--pf-cover-ratio:1.15}
.art-projects[data-variant="grid-2"] .art-info{justify-items:center;text-align:center}
.art-info h3{font-weight:400}
@media(min-width:720px){.art-projects[data-variant="grid-2"]{gap:64px}.art-projects[data-variant="grid-2"] li:nth-child(even){margin-top:72px}}
@media(max-width:840px){.tm-hero{padding:36px 6% 126px}.tm-garden{height:148px;mask-image:linear-gradient(transparent,#000 40%)}.tm-photo{width:84px;height:100px}.tm-hero .art-name{font-size:min(12vw,calc(121vw / var(--name-word)))}}
.tm-nav{padding-block:8px}
.pf:not([data-nav]) .tm-nav .art-brand:before{content:"✽";color:var(--pf-accent-text);font-size:1.6rem}
.pf:not([data-nav]) .tm-nav .pf-nav__links{padding:10px 22px;border:1px solid var(--pf-border);border-radius:var(--pf-radius-ctl);background:var(--pf-surface)}
.art-stats.pf-metrics{border:0;max-width:820px}
.art-stats.pf-metrics .pf-metric,.art-stats.pf-metrics .pf-metric__row{align-items:center}
.tm-clients .pf-logos{justify-content:center;background:#fffaed;color:#193f33;padding:20px;border-radius:var(--pf-radius)}
@media(max-width:640px){.art-stats.pf-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}
.art-stats .pf-metric__value{font-weight:400;font-size:clamp(2.5rem,5vw,4rem)}
.tm-body{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;min-width:0}
.tm-bloom{width:min(50%,220px);height:auto;margin-inline:auto}
.tm-about{align-items:center;max-width:920px}
.tm-about .art-lead{font-size:clamp(1.1rem,1.7vw,1.3rem);line-height:1.75}
.tm-about strong{font:400 clamp(1.55rem,3vw,2.25rem)/1.24 var(--pf-font-heading);display:block;margin-bottom:20px;letter-spacing:-.03em}
.tm-services .art-services[data-variant="list"]{gap:0;border-block:1px solid var(--pf-border)}
.tm-services .art-services[data-variant="list"] .pf-service{padding:32px 0;align-items:center}
.tm-services .art-services[data-variant="list"] .pf-service:first-child{border-top:0}
.tm-services .pf-service h3{font:400 1.8rem/1.14 var(--pf-font-heading);letter-spacing:-.025em}
.tm-services .pf-service__head{display:grid;gap:8px}
.tm-services .pf-service__cta{justify-self:start;text-underline-offset:5px}
.tm-services .pf-service__price{font-size:var(--pf-text-sm)}
.tm-testimonials{max-width:1100px;padding:clamp(24px,6vw,76px);background:color-mix(in srgb,var(--pf-accent) 8%,var(--pf-bg));border-radius:var(--pf-radius);text-align:center}
.tm-testimonials .art-quotes[data-variant="cards"]{display:grid;grid-template-columns:minmax(0,1fr);gap:36px}
.tm-testimonials .pf-quote{background:none;border:0;padding:0;justify-items:center}
.tm-testimonials blockquote{font-size:clamp(1.5rem,3vw,2.4rem);line-height:1.27;letter-spacing:-.025em;text-wrap:balance;max-width:36ch}
.tm-testimonials .art-quotes[data-variant="cards"] .pf-quote+.pf-quote:before{content:"❧";font-size:32px;color:var(--pf-accent-text)}
.tm-body .pf-cvitem__role{font:400 1.55rem/1.25 var(--pf-font-heading)}
.tm-body .pf-cvitem__head{display:grid;gap:10px}
.tm-body .pf-cvitem__when{order:-1;letter-spacing:.04em;font-size:var(--pf-text-xs);color:var(--pf-accent-text)}
.tm-body .pf-cvlist[data-variant="compact"]{position:relative;gap:32px}
.tm-body .pf-cvlist[data-variant="compact"]:before{content:"";position:absolute;inset-block:0;inset-inline-start:8px;border-inline-start:1px solid var(--pf-border)}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem{position:relative;padding-inline-start:36px}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem:before{content:"";position:absolute;inset-inline-start:1px;top:3px;width:15px;height:15px;rotate:-18deg;border-radius:50% 0 50% 0;background:var(--pf-accent)}
.tm-notes{max-width:1000px;margin:72px auto 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:28px}
.tm-notes .art-section{margin:0;align-content:start;border-top:1px solid var(--pf-border);padding-top:24px;text-align:center}
.tm-notes .pf-section__title{font-size:1.85rem}
.tm-notes .pf-section__title:before{display:none}
.tm-contact{position:relative;background:var(--pf-surface);padding:clamp(28px,6vw,72px);border:1px solid var(--pf-border);outline:1px solid var(--pf-border);outline-offset:-10px;border-radius:var(--pf-radius)}
.tm-contact .tm-bloom{width:min(100%,130px);rotate:14deg}
.tm-contact .pf-section__title:before,.tm-about .pf-section__title:before{display:none}
.tm-contact .art-cta{font:400 clamp(1.5rem,3vw,2.2rem)/1.3 var(--pf-font-heading)}
.tm-contact .pf-contact-links{gap:12px}
.tm-contact .pf-contact-links a{text-decoration-color:var(--pf-accent-text)}
.pf[data-theme="taman"] .pf-foot{flex-direction:column;justify-content:center;font-size:var(--pf-text-sm)}
.pf[data-theme="taman"] .pf-foot:before{content:"❦";font:400 2.5rem var(--pf-font-heading);color:var(--pf-accent-text)}
.art-main.pf-workpage .pf-detail__title{text-align:center;font-weight:400}
.art-main.pf-workpage .pf-detail__hero{border-radius:var(--pf-radius)}
@media(min-width:760px){
.tm-about,.tm-contact{grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:24px 7%}
.tm-about .tm-bloom,.tm-contact .tm-bloom{grid-column:1;grid-row:1/3;width:100%;align-self:center}
.tm-about .pf-section__title,.tm-contact .pf-section__title{grid-column:2;text-align:start}
.tm-services .art-services[data-variant="list"] .pf-service{grid-template-columns:32% minmax(0,1fr) 18%;gap:4%}
.tm-services .art-services[data-variant="list"] .pf-service__cta{justify-self:end;text-align:end}
.tm-body .pf-cvlist[data-variant="compact"]:before{inset-inline-start:50%}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem{width:50%;padding-inline-start:44px;justify-self:end}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem:before{inset-inline-start:-7px}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem:nth-child(odd){justify-self:start;padding-inline:0 44px;text-align:end}
.tm-body .pf-cvlist[data-variant="compact"]>.pf-cvitem:nth-child(odd):before{inset-inline-start:auto;inset-inline-end:-8px;rotate:18deg}
.tm-body .pf-cvitem__head{justify-content:stretch}
}
`;
