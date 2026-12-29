export const ILLUSTRATED_CSS = String.raw`
.art-brand{font-weight:700}
.art-main{padding-block:clamp(18px,4vw,56px)}
.art-copy,.art-section,.art-info{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;min-width:0}
.art-copy>*{max-width:100%}
.art-copy{justify-items:start}
.art-role{font-weight:600;line-height:1.3;font-size:var(--pf-text-lg)}
.art-greeting,.art-info{color:var(--pf-muted)}
.art-greeting{max-width:50ch}
.art-stats.pf-metrics{margin-top:44px;border-block:1px solid var(--pf-border);padding-block:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:20px}
.art-section{margin-top:clamp(64px,8vw,112px);gap:28px}
.art-section .pf-section__title{font-size:clamp(2rem,4vw,3.5rem);letter-spacing:-.035em}
.art-lead,.art-cta{font-size:var(--pf-text-lg);max-width:65ch}
.art-projects,.art-services,.art-quotes{display:grid;margin:0;padding:0;list-style:none;gap:20px;grid-template-columns:minmax(0,1fr)}
.art-projects a{display:flex;align-items:center;gap:clamp(12px,2vw,32px);text-decoration:none;height:100%}
.art-projects a:is(:hover,:focus-visible) h3{text-decoration:underline;text-underline-offset:5px;text-decoration-color:var(--pf-accent-text)}
.art-projects[data-variant="list"] li{padding-block:20px;border-top:1px solid var(--pf-border)}
.art-projects[data-variant="list"] .art-cover{width:min(22%,140px);flex:none}
.art-cover,.art-custom__image{border-radius:var(--pf-radius)}
.art-info{gap:8px;justify-items:start;font-size:var(--pf-text-sm)}
.art-info h3{font-size:clamp(1.25rem,2.4vw,2rem);color:var(--pf-text)}
.art-projects[data-variant="grid-2"]{gap:40px}
.art-projects[data-variant="grid-2"] a{flex-direction:column;align-items:start}
.art-projects[data-variant="grid-2"] .art-cover{width:100%}
@media(min-width:720px){.art-projects[data-variant="grid-2"]{grid-template-columns:repeat(2,minmax(0,1fr))}}
.art-services[data-variant="cards"],.art-quotes[data-variant="cards"]{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.art-section :is(.pf-service,.pf-quote){display:grid;align-content:start;gap:14px;padding:24px;border-radius:var(--pf-radius);background:var(--pf-surface);border:1px solid var(--pf-border)}
.art-services[data-variant="list"] .pf-service{padding:20px 0;border:0;border-top:1px solid var(--pf-border);border-radius:0;background:none}
.art-section .pf-service__head,.art-section .pf-service h3{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.art-section .pf-service__head{justify-content:space-between}
.art-section .pf-service h3 svg{width:24px;height:24px}
.art-section :is(.pf-service__price,.pf-service__cta){color:var(--pf-accent-text);font-weight:600}
.art-quotes blockquote{font:400 var(--pf-text-lg)/1.5 var(--pf-font-heading)}
.art-quotes[data-variant="carousel"]{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px}
.art-quotes[data-variant="carousel"] .pf-quote{flex:0 0 min(86%,520px);scroll-snap-align:start}

.art-section--contact .pf-loc{max-width:440px}
.art-main.pf-workpage{max-width:820px;margin-inline:auto}
`;

/**
 * A client's logo is usually dark on nothing: in dark mode the grey ones are turned over so they stay readable, and the
 * ones in their own colours sit on a light plate.
 */
export function logosOnDark(scope: string): string {
	const rules = (mode: string) => {
		const gray = `:root[data-pf-scheme="${mode}"] ${scope} .pf-logos[data-variant="grayscale"] .pf-logo`;
		return `${gray} img{filter:grayscale(1) invert(1);opacity:.78}${gray}:is(:hover,:focus-visible) img{filter:grayscale(1) invert(1);opacity:1}:root[data-pf-scheme="${mode}"] ${scope} .pf-logos[data-variant="color"] .pf-logo img{padding:6px 10px;border-radius:var(--pf-radius-xs);background:rgb(255 255 255/.92)}`;
	};
	return `@media screen{${rules("dark")}}
@media screen and (prefers-color-scheme:dark){${rules("auto")}}`;
}
