/**
 * The navigation designs and phone menus a person may choose instead of the theme's own (`design.navigation`,
 * `design.menu`): a page carries these rules only when it uses one, after its theme's rules. They restyle the one
 * `<header class="pf-head">` every theme draws through `Navigation`, by tokens alone, so each design takes the theme's
 * colours, corners and type. `.pf-head.pf-head` outranks a theme's own header rules.
 *
 * - `bar`: the header sticks to the top; its ground runs the page's whole width whatever the theme's column is.
 * - `floating`: a rounded island that follows the scroll.
 * - `dock`: the links sit at the bottom of the screen like an app's dock, on phones too (they scroll sideways), and
 *   the name becomes a home button.
 * - menus (phones, where the links fold into "Menu"): `drawer` slides in from the side, `sheet` rises from below. Both
 *   are still the `<details>` menu, so they work without the page script; the dimmed ground and the close mark are
 *   parts of its `<summary>`, and a tap on either closes it.
 *
 * The two designs that stick to the top cover what's under them, so a section jumped to stops below them: that margin
 * outranks the themes' own, which are made for headers that scroll away.
 *
 * The dock covers the bottom instead: the page leaves room under its last line, and a control reached with the keyboard
 * scrolls clear of it. Its links aren't printed, so on paper the home button turns back into the name.
 *
 * The blur sits on a pseudo-element, never on the header: a filter on the header would make it the box the fixed
 * drawer is placed in. A theme may have used the header's pseudo-elements or animated it for its own header (Paper's
 * corner marks); a chosen design takes them over, so `::before` is set whole and `::after` is dropped.
 */
const GROUND = "-webkit-backdrop-filter:saturate(1.6) blur(16px);backdrop-filter:saturate(1.6) blur(16px)";
const HEAD = ".pf-head.pf-head";
const MENUS = '.pf:is([data-menu="drawer"],[data-menu="sheet"])';
const ISLANDS = '.pf:is([data-nav="floating"],[data-nav="dock"])';

const STICKY = '.pf.pf:is([data-nav="bar"],[data-nav="floating"])';

const SOURCE = String.raw`
.pf[data-nav]{overflow-x:clip}
.pf[data-nav] ${HEAD}{z-index:40;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;animation:none}
.pf[data-nav] ${HEAD}::before{content:"";position:absolute;z-index:-1;inset:0;width:auto;height:auto;border:0;border-radius:0;opacity:1;animation:none;pointer-events:none;${GROUND}}
.pf[data-nav] ${HEAD}::after{content:none}
${STICKY} main [id]{scroll-margin-top:112px}
.pf[data-nav="bar"] ${HEAD}{position:sticky;top:0;border:0;box-shadow:none}
.pf[data-nav="bar"] ${HEAD}::before{inset-block:0;inset-inline:-100vmax;background:color-mix(in oklab,var(--pf-bg) 82%,transparent);border-bottom:1px solid var(--pf-border)}
.pf[data-nav="bar"] .pf-head .pf-nav{border:0}
${ISLANDS} ${HEAD}{width:fit-content;max-width:calc(100% - 24px);border:1px solid var(--pf-border);border-radius:var(--pf-radius-ctl);box-shadow:0 14px 36px -14px rgb(0 0 0/.3),0 2px 6px -2px rgb(0 0 0/.1)}
${ISLANDS} ${HEAD}::before{inset:0;border-radius:inherit;background:color-mix(in oklab,var(--pf-surface) 80%,transparent)}
${ISLANDS} .pf-head>.pf-wrap{max-width:none;padding:0;margin:0}
${ISLANDS} .pf-head .pf-nav{min-height:44px;padding:0;border:0}
${ISLANDS} .pf-head .pf-nav__links{gap:2px}
${ISLANDS} .pf-head .pf-nav__links a:not(.pf-btn){display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:var(--pf-radius-ctl)}
${ISLANDS} .pf-head .pf-nav__links a:not(.pf-btn):hover{background:var(--pf-surface)}
${ISLANDS} .pf-head .pf-nav__links a[aria-current]:not(.pf-btn){background:var(--pf-accent-soft);color:var(--pf-text)}
${ISLANDS} .pf-head .pf-nav__links .pf-btn{min-height:40px;padding-block:0}
.pf[data-nav="floating"] ${HEAD}{position:sticky;top:max(12px,env(safe-area-inset-top,0px));margin:12px auto 0;padding:6px 6px 6px 20px}
.pf[data-nav="floating"] .pf-head .pf-nav{gap:clamp(12px,3vw,28px)}
.pf[data-nav="floating"] .pf-head .pf-menu>summary{min-height:40px}
.pf[data-nav="dock"]{padding-bottom:calc(88px + env(safe-area-inset-bottom,0px))}
.pf[data-nav="dock"] ${HEAD}{position:fixed;inset-block:auto max(14px,env(safe-area-inset-bottom,0px));inset-inline:0;margin:0 auto;padding:6px}
.pf[data-nav="dock"] .pf-head .pf-nav{gap:4px;justify-content:flex-start}
.pf[data-nav="dock"] .pf-head .pf-nav__brand{flex:none;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:var(--pf-radius-ctl);background:var(--pf-accent);color:var(--pf-on-accent)}
.pf[data-nav="dock"] .pf-head .pf-nav__brand>:not(.pf-nav__home){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.pf[data-nav="dock"] .pf-head .pf-nav__home{display:grid}
.pf[data-nav="dock"] .pf-head .pf-nav__home svg{width:20px;height:20px}
.pf[data-nav="dock"] .pf-head .pf-nav__links{display:flex;flex-wrap:nowrap;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none}
.pf[data-nav="dock"] .pf-head .pf-nav__links::-webkit-scrollbar{display:none}
.pf[data-nav="dock"] .pf-head .pf-nav__links li{display:block;flex:none}
.pf[data-nav="dock"] .pf-head .pf-menu{display:none}
@media (max-width:760px){
.pf[data-nav="floating"] ${HEAD}{width:auto;max-width:none;margin-inline:12px;padding-inline-start:18px}
.pf[data-nav="dock"] .pf-head .pf-nav__links a:not(.pf-btn){padding:0 12px}
${MENUS} ${HEAD}{-webkit-backdrop-filter:none;backdrop-filter:none}
${MENUS}:not([data-nav="dock"]) .pf-menu{position:static}
${MENUS} .pf-menu[open]>summary::before{content:"";position:fixed;inset:0;z-index:60;background:rgb(8 10 14/.54);cursor:default;animation:pf-menu-fade .2s ease-out}
${MENUS} .pf-menu .pf-menu__list{position:fixed;z-index:61;display:grid;align-content:start;gap:2px;min-width:0;margin:0;overflow-y:auto;overscroll-behavior:contain;background:var(--pf-bg);border:0;font:inherit}
${MENUS} .pf-menu .pf-menu__list a{padding:14px;border-radius:var(--pf-radius-sm);color:var(--pf-text);font:600 var(--pf-text-lg)/1.25 var(--pf-font-heading)}
${MENUS} .pf-menu .pf-menu__list a:hover{background:var(--pf-surface)}
${MENUS} .pf-menu .pf-menu__list a[aria-current]{background:var(--pf-accent-soft)}
.pf[data-menu="drawer"] .pf-menu .pf-menu__list{inset-block:0;inset-inline:auto 0;top:0;width:min(340px,86vw);padding:calc(76px + env(safe-area-inset-top,0px)) 16px calc(24px + env(safe-area-inset-bottom,0px));border-inline-start:1px solid var(--pf-border);border-radius:0;box-shadow:0 0 64px -8px rgb(0 0 0/.42);animation:pf-menu-drawer .28s cubic-bezier(.2,.8,.2,1)}
[dir="rtl"] .pf[data-menu="drawer"] .pf-menu .pf-menu__list{animation-name:pf-menu-drawer-rtl}
.pf[data-menu="drawer"] .pf-menu[open]>summary::after{content:"\2715";content:"\2715"/"";position:fixed;top:calc(16px + env(safe-area-inset-top,0px));inset-inline-end:16px;z-index:62;display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--pf-border);border-radius:var(--pf-radius-ctl);background:var(--pf-bg);color:var(--pf-text);font:400 18px/1 var(--pf-font-body);letter-spacing:0;text-transform:none;box-shadow:none}
.pf[data-menu="sheet"] .pf-menu .pf-menu__list{inset-inline:0;inset-block:auto 0;top:auto;width:auto;max-height:min(82dvh,640px);padding:36px 16px calc(20px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--pf-border);border-radius:var(--pf-radius-lg) var(--pf-radius-lg) 0 0;box-shadow:0 0 64px -8px rgb(0 0 0/.42);animation:pf-menu-sheet .3s cubic-bezier(.2,.8,.2,1)}
.pf[data-menu="sheet"] .pf-menu .pf-menu__list::before{content:"";position:absolute;top:14px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:4px;background:var(--pf-border)}
html:has(${MENUS}:not([data-nav="dock"]) .pf-menu[open]){overflow:hidden}
}
@media (prefers-reduced-motion:no-preference){.pf[data-nav="dock"] .pf-head .pf-nav__links{scroll-behavior:smooth}}
@keyframes pf-menu-fade{from{opacity:0}}
@keyframes pf-menu-drawer{from{transform:translateX(100%)}}
@keyframes pf-menu-drawer-rtl{from{transform:translateX(-100%)}}
@keyframes pf-menu-sheet{from{transform:translateY(100%)}}
html:has(.pf[data-nav="dock"]){scroll-padding-bottom:calc(88px + env(safe-area-inset-bottom,0px))}
@media print{.pf[data-nav]{padding-bottom:0}.pf[data-nav] ${HEAD}{border:0;box-shadow:none;margin:0}.pf[data-nav] ${HEAD}::before{display:none}
.pf[data-nav="dock"] .pf-head .pf-nav__home{display:none}
.pf[data-nav="dock"] .pf-head .pf-nav__brand{width:auto;height:auto;background:none;color:inherit}
.pf[data-nav="dock"] .pf-head .pf-nav__brand>:last-child{position:static;width:auto;height:auto;clip-path:none}}
`;

export const NAVIGATION_CSS = SOURCE.trim()
	.split("\n")
	.map((line) => line.trim())
	.join("");
