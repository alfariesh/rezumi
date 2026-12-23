import { ILLUSTRATED_CSS } from "../illustrated-css";
export const IRAMA_CSS =
	ILLUSTRATED_CSS +
	String.raw`
.pf[data-theme="irama"]{--pf-max-width:1160px;--pf-radius:12px;--pf-radius-ctl:8px}
.ir-hero{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);align-items:center;gap:5%}
.ir-hero[data-bg]:not([data-bg="plain"]){padding:clamp(20px,4vw,52px);border-radius:var(--pf-radius);background:var(--pf-hero-bg)}
.ir-deck{position:relative;aspect-ratio:1;overflow:hidden;border-radius:calc(2.5 * var(--pf-radius));box-shadow:0 20px 40px #0003}
.ir-deck>img:first-child{display:block;width:100%;height:100%}
.ir-label{position:absolute;top:31%;left:28.35%;width:28%;height:28%;object-fit:cover;border-radius:50%}
.ir-hero .art-name{font-size:min(clamp(3rem,7.8vw,7rem),calc(79vw / var(--name-word)));letter-spacing:-.06em;line-height:.94;font-weight:800}
.ir-hero .art-role,.ir-track,.ir-arrow{color:var(--pf-accent-text)}
.ir-hero .art-copy:before,.art-brand:before{content:"";display:inline-block;background:currentColor;color:var(--pf-accent-text);width:44px;height:26px;clip-path:polygon(0 35%,8% 35%,8% 65%,0 65%,0 50%,15% 50%,15% 16%,23% 16%,23% 84%,15% 84%,15% 50%,30% 50%,30% 26%,38% 26%,38% 74%,30% 74%,30% 50%,45% 50%,45% 0,53% 0,53% 100%,45% 100%,45% 50%,60% 50%,60% 20%,68% 20%,68% 80%,60% 80%,60% 50%,75% 50%,75% 10%,83% 10%,83% 90%,75% 90%,75% 50%,90% 50%,90% 35%,98% 35%,98% 65%,90% 65%,90% 50%,0 50%)}
.art-brand:before{width:28px;height:20px}
.ir-track{font:600 1rem monospace}
.ir-arrow{margin-inline-start:auto;font-size:1.8rem}
.art-projects[data-variant="grid-2"] .ir-arrow{display:none}
.art-projects[data-variant="list"]{gap:0}

@media(min-width:761px){.ir-hero[data-variant="photo-right"] .ir-deck{order:1}}
@media(max-width:760px){.ir-hero{grid-template-columns:minmax(0,1fr);gap:28px}.ir-deck{width:min(100%,360px);justify-self:center}.ir-hero .art-name{font-size:min(14vw,calc(135vw / var(--name-word)))}.ir-hero .art-copy:before,.ir-arrow{display:none}}
.pf:not([data-nav]) .ir-nav{border-bottom:1px solid var(--pf-border);padding-block:8px}
.pf:not([data-nav]) .ir-nav .pf-nav__links{counter-reset:nav}
.pf:not([data-nav]) .ir-nav li{counter-increment:nav}
.pf:not([data-nav]) .ir-nav .pf-nav__links a:before{content:counter(nav,decimal-leading-zero);font:11px monospace;color:var(--pf-accent-text);margin-inline-end:6px;vertical-align:super}
.art-stats.pf-metrics{background:var(--pf-surface);padding:26px;border-radius:var(--pf-radius);border:1px solid var(--pf-border)}
.art-stats .pf-metric{border-inline-start:4px solid var(--pf-accent);padding-inline-start:20px}
.ir-band{border-top:1px solid var(--pf-border);padding-top:20px;row-gap:18px}
.ir-index{grid-row:1;display:flex;align-items:center;gap:14px;color:var(--pf-accent-text);font:600 .9rem monospace}
.ir-index i{width:66px;height:12px;background:repeating-linear-gradient(110deg,currentColor 0 3px,transparent 3px 6px)}
.ir-body{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;min-width:0}
.ir-band .pf-section__title{line-height:1;font-weight:800;letter-spacing:-.05em}
.ir-tape{width:min(86%,320px);height:auto;rotate:-7deg;margin:20px auto;filter:drop-shadow(0 16px 12px #0003)}
.ir-about .art-lead{font-size:clamp(1.2rem,2vw,1.65rem);line-height:1.5;letter-spacing:-.02em}
.ir-about strong{color:var(--pf-accent-text)}
.ir-work .art-cover{--pf-cover-ratio:1}
.ir-work .art-projects[data-variant="list"] li:first-child{border:0;padding-top:0}
.ir-work .art-projects[data-variant="list"] a{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:clamp(10px,1.6vw,26px)}
.ir-work .art-projects[data-variant="list"] a:has(.art-cover){grid-template-columns:24px min(18%,120px) minmax(0,1fr) auto}
.ir-work .art-projects[data-variant="list"] .art-cover{width:100%;max-width:120px}
.ir-track{white-space:nowrap}
.ir-arrow{border:1px solid var(--pf-border);border-radius:50%;width:48px;line-height:46px;flex:none;text-align:center}
.ir-work a:is(:hover,:focus-visible) .ir-arrow{background:var(--pf-accent);color:var(--pf-on-accent)}
.ir-clients .pf-logos{background:#fff9ef;color:#191817;padding:24px;border-radius:var(--pf-radius);justify-content:space-around}
.ir-services .art-services{counter-reset:channel;gap:12px}
.ir-services .art-services .pf-service{counter-increment:channel;position:relative;padding:24px;padding-inline-start:68px;background:var(--pf-surface);border:1px solid var(--pf-border);border-radius:var(--pf-radius)}
.ir-services .pf-service:before{content:counter(channel,decimal-leading-zero);position:absolute;inset-inline-start:18px;top:24px;color:var(--pf-accent-text);font:600 1rem monospace}
.ir-services .pf-service:after{content:"";position:absolute;inset-block:54px 20px;inset-inline-start:24px;width:10px;background:linear-gradient(var(--pf-accent) 0 0) center 35%/100% 12px no-repeat,repeating-linear-gradient(var(--pf-border) 0 2px,transparent 2px 6px)}
.ir-services .pf-service__head h3{font-size:1.45rem;letter-spacing:-.03em}
.ir-services .pf-service__price,.ir-body .pf-cvitem__when{font:600 .86rem/1.5 monospace;color:var(--pf-accent-text)}
.ir-testimonials .pf-quote{border:0;background:none;padding:0 0 0 22px;border-inline-start:2px solid var(--pf-accent);border-radius:0}
.ir-testimonials blockquote{font-size:clamp(1.3rem,2.3vw,2rem);line-height:1.28;letter-spacing:-.03em;font-weight:600}
.ir-body .pf-cvlist[data-variant="compact"]>.pf-cvitem{padding-block-end:20px;border-bottom:1px dashed var(--pf-border)}
.ir-body .pf-cvitem__role{font-size:1.3rem;letter-spacing:-.03em}
.ir-body .pf-extralist{gap:0}
.ir-body .pf-extralist li,.ir-body .pf-contact-links li{border-bottom:1px solid var(--pf-border);padding-block:12px}
.ir-contact{background:var(--pf-surface);border-radius:var(--pf-radius);padding:clamp(20px,4vw,52px);border-top:6px solid var(--pf-accent)}
.ir-contact .pf-section__title{font-size:clamp(2.75rem,6vw,5rem)}
.ir-contact .pf-contact-links li{justify-content:space-between;gap:6px 24px}
.ir-contact .art-cta{font:700 clamp(1.5rem,3vw,2.3rem)/1.16 var(--pf-font-heading);letter-spacing:-.04em}
.pf[data-theme="irama"] .pf-foot{border-top:1px solid var(--pf-border);font-family:monospace}
.pf[data-theme="irama"] .pf-foot:before{content:"";height:26px;width:88px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 4px,currentColor 4px 8px,transparent 8px 10px,currentColor 10px 12px,transparent 12px 14px)}
.art-main.pf-workpage .pf-detail__title{letter-spacing:-.05em;font-weight:800;border-inline-start:6px solid var(--pf-accent);padding-inline-start:20px}
@media(min-width:920px){
.ir-band{grid-template-columns:minmax(0,30%) minmax(0,1fr);grid-template-rows:auto auto 1fr;column-gap:5%}
.ir-index,.ir-band .pf-section__title,.ir-tape{grid-column:1}
.ir-band .pf-section__title{grid-row:2;font-size:clamp(2.25rem,3.5vw,3rem);position:sticky;top:108px;align-self:start}
.ir-tape{grid-row:3}
.ir-about .pf-section__title{position:static}
.ir-body{grid-column:2;grid-row:1/4;align-content:start}
.ir-services .art-services[data-variant="list"] .pf-service{grid-template-columns:minmax(0,1fr) auto}
.ir-services .art-services[data-variant="list"] .pf-service__head{grid-column:1/-1}
}
@media(max-width:919px){.ir-nav .pf-nav__links a:before{display:none}}
@media(max-width:520px){.ir-work .art-projects[data-variant="list"] li a:has(.ir-track){grid-template-columns:28px minmax(0,1fr)}.ir-work .art-projects[data-variant="list"] .art-cover{width:100%;max-width:none;--pf-cover-ratio:16/9}.ir-work .art-info{grid-column:2}.ir-track{align-self:start}}
`;
