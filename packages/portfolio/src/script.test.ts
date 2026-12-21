// @vitest-environment happy-dom

import type { PortfolioDataInput } from "@rezumi/schema/portfolio/data";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { fullPortfolioData, renderTestPage } from "./fixtures.test-helpers";
import { PORTFOLIO_PAGE_SCRIPT } from "./script";

/** Listeners the page script added, removed after each test so the next page starts clean. */
const cleanups: (() => void)[] = [];

function trackListeners(target: EventTarget) {
	const original = target.addEventListener;
	target.addEventListener = function add(type, listener, options) {
		cleanups.push(() => target.removeEventListener(type, listener, options));
		original.call(this, type, listener, options);
	};
	cleanups.push(() => {
		target.addEventListener = original;
	});
}

afterEach(() => {
	for (const cleanup of cleanups.splice(0).reverse()) cleanup();
	history.replaceState(null, "", "/");
	document.documentElement.removeAttribute("style");
});

/** Puts a rendered page in the document (the home page, or a work's own page) and runs the page script on it. */
function load(options: { data?: PortfolioDataInput; workId?: string; locale?: string } = {}) {
	const { page } = renderTestPage(options.data ?? fullPortfolioData, {
		...(options.locale ? { locale: options.locale } : {}),
		...(options.workId ? { page: { kind: "work", workId: options.workId } } : {}),
	});
	document.documentElement.lang = page.lang;
	document.documentElement.dir = page.dir;
	document.body.innerHTML = page.html;
	trackListeners(document);
	trackListeners(window);
	// oxlint-disable-next-line no-new-func -- runs the page's inline script as the browser would.
	new Function(PORTFOLIO_PAGE_SCRIPT)();
}

const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector) as T;
const press = (key: string, init: KeyboardEventInit = {}, target: Element = document.activeElement ?? document.body) =>
	target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init }));
const click = (element: Element) => element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));

/** The page's top-level parts the script makes inert, apart from `except`. */
const inertParts = (except: Element) =>
	[...$(".pf").children].filter((child) => child !== except).every((child) => child.hasAttribute("inert"));

describe("page script: a work's page", () => {
	it("holds no detail dialog to open: the script has no code for one, and arrow keys stay the browser's", () => {
		expect(PORTFOLIO_PAGE_SCRIPT).not.toMatch(/pf-detail|pf-open|data-close|data-next|data-previous/);
		load({ workId: "w1" });
		const step = $<HTMLAnchorElement>(".pf-workpage__step--next");
		expect(step.getAttribute("href")).toBe("/nadia/work/no-cover");
		expect(press("ArrowRight")).toBe(true);
		expect(press("Escape")).toBe(true);
	});

	it("plays a video in place: the player replaces its button, loaded only after the press", () => {
		// The test browser doesn't load frames (it logs a "loading is disabled" error for the player).
		load({ workId: "w1" });
		expect(document.querySelector("iframe")).toBeNull();
		const play = $<HTMLAnchorElement>('a[data-embed*="youtube-nocookie"]');
		click(play);
		const frame = $<HTMLIFrameElement>(".pf-video iframe");
		expect(frame.src).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1");
		expect(frame.referrerPolicy).toBe("strict-origin-when-cross-origin");
		expect(frame.title).toBe("Checkout demo");
		expect(play.isConnected).toBe(false);
		expect(document.activeElement).toBe(frame);
	});

	it("shows an embed in place at its shape, and keeps the note on where it loads from", () => {
		load({ workId: "w1" });
		for (const provider of ["figma", "loom", "spotify", "soundcloud", "google-slides"]) {
			const box = $(`.pf-embed[data-provider="${provider}"]`);
			click(box.querySelector("a[data-embed]") as Element);
			const frame = box.querySelector("iframe");
			expect(box.querySelector("a[data-embed]"), provider).toBeNull();
			expect(frame?.getAttribute("src"), provider).toMatch(/^https:\/\//);
			expect(box.querySelector(".pf-embed__note")?.textContent, provider).toMatch(/\S/);
		}
		expect($('.pf-embed[data-provider="spotify"] iframe').getAttribute("src")).toBe(
			"https://open.spotify.com/embed/episode/4rOoJ6Egrf8K2IrywzwOMk",
		);
	});
});

describe("page script: picture viewer", () => {
	it("opens a gallery picture modally, steps and swipes through the gallery, and closes back to the picture", () => {
		load({ workId: "w1" });
		const lightbox = $(".pf-lightbox");
		const [first] = document.querySelectorAll<HTMLAnchorElement>(".pf-workpage a[data-lightbox]");
		if (!first) throw new Error("The full page has a gallery.");
		click(first);
		expect(lightbox.hidden).toBe(false);
		expect($<HTMLImageElement>(".pf-lightbox img").src).toBe(first.href);
		expect($(".pf-lightbox__count").textContent).toBe("1 / 2");
		expect($(".pf-lightbox figcaption").textContent).toBe("Home screen");
		expect(document.activeElement).toBe($('[data-lb="close"]'));
		expect(document.documentElement.style.overflow).toBe("hidden");
		// Everything else is inert while it's open.
		expect(inertParts(lightbox)).toBe(true);
		press("ArrowRight");
		expect($(".pf-lightbox__count").textContent).toBe("2 / 2");
		// A modifier key leaves the arrow to the browser.
		press("ArrowRight", { altKey: true });
		expect($(".pf-lightbox__count").textContent).toBe("2 / 2");
		lightbox.dispatchEvent(new TouchEvent("touchstart", { touches: [{ clientX: 300 } as Touch] }));
		lightbox.dispatchEvent(new TouchEvent("touchend", { changedTouches: [{ clientX: 200 } as Touch] }));
		expect($(".pf-lightbox__count").textContent).toBe("1 / 2");
		press("Escape");
		expect(lightbox.hidden).toBe(true);
		expect(document.activeElement).toBe(first);
		expect(document.querySelector("[inert]")).toBeNull();
		expect(document.documentElement.style.overflow).toBe("");
	});

	it("steps the other way right to left, and closes on a tap outside the picture", () => {
		load({ workId: "w1", locale: "ar-SA" });
		const [first] = document.querySelectorAll<HTMLAnchorElement>(".pf-workpage a[data-lightbox]");
		if (!first) throw new Error("The full page has a gallery.");
		click(first);
		press("ArrowLeft");
		expect($(".pf-lightbox__count").textContent).toBe("2 / 2");
		click($(".pf-lightbox"));
		expect($(".pf-lightbox").hidden).toBe(true);
	});
});

describe("page script: small comforts", () => {
	it("shows the location's local time, labelled for screen readers by text", () => {
		load();
		const time = $("[data-tz]");
		expect(time.hidden).toBe(false);
		expect(time.lastElementChild?.textContent).toMatch(/\d/);
		expect(time.querySelector(".sr-only")?.textContent).toMatch(/\S/);
	});

	it("closes the menu after a tap on one of its links", () => {
		load({ data: { ...fullPortfolioData, about: { content: "<p>Hi</p>" } } });
		const menu = $<HTMLDetailsElement>(".pf-menu");
		menu.open = true;
		click($(".pf-menu__list a"));
		expect(menu.open).toBe(false);
	});
});

it("lets links glide only once the page has loaded, so one opened at a section lands on it", async () => {
	delete document.documentElement.dataset.loaded;
	load();
	expect(document.documentElement.dataset.loaded).toBeUndefined();
	window.dispatchEvent(new Event("load"));
	await vi.waitFor(() => expect(document.documentElement.dataset.loaded).toBe(""));
});

describe("page script: the link of the section being read", () => {
	/** Lays the page out for the script: each section's top on the page, the scroll position, and the page's height. */
	function layOut(tops: Record<string, number>, height: number) {
		let scroll = 0;
		for (const section of document.querySelectorAll("main [id]")) {
			const top = tops[section.id] ?? 4000;
			section.getBoundingClientRect = () => new DOMRect(0, top - scroll, 800, 100);
		}
		vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(height);
		vi.stubGlobal("innerHeight", 800);
		vi.stubGlobal("requestAnimationFrame", (run: () => void) => {
			run();
			return 0;
		});
		return (to: number) => {
			scroll = to;
			vi.stubGlobal("scrollY", to);
			window.dispatchEvent(new Event("scroll"));
			return [
				...new Set([...document.querySelectorAll<HTMLAnchorElement>(".pf-nav a[aria-current]")].map((a) => a.hash)),
			];
		};
	}

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	const page = () => {
		load();
		const linked = [
			...new Set([...document.querySelectorAll<HTMLAnchorElement>(".pf-nav__links a")].map((a) => a.hash)),
		];
		const [first, short, next] = linked.map((hash) => hash.slice(1));
		const last = linked.at(-1)?.slice(1);
		if (!first || !short || !next || !last || linked.length < 4) throw new Error("the page links four sections");
		return { first, short, next, last };
	};

	it("marks none over the intro, then the last section whose top passed the upper third", () => {
		const { first, short, next, last } = page();
		const scrollTo = layOut({ [first]: 900, [short]: 2000, [next]: 2150, [last]: 5000 }, 6000);
		expect(scrollTo(0)).toEqual([]);
		expect(scrollTo(700)).toEqual([`#${first}`]);
		expect(scrollTo(3000)).toEqual([`#${next}`]);
		expect(scrollTo(0)).toEqual([]);
	});

	it("marks a short section when it was jumped to, though the next one is already in the upper third", () => {
		const { first, short, next, last } = page();
		const scrollTo = layOut({ [first]: 900, [short]: 2000, [next]: 2150, [last]: 5000 }, 6000);
		history.replaceState(null, "", `#${short}`);
		expect(scrollTo(1920)).toEqual([`#${short}`]);
		expect(scrollTo(2300)).toEqual([`#${next}`]);
	});

	it("marks none in a section the navigation doesn't link, and the linked one beside it when both start level", () => {
		const { first, short, next, last } = page();
		const linked = new Set([...document.querySelectorAll<HTMLAnchorElement>(".pf-nav a")].map((a) => a.hash.slice(1)));
		const unlinked = [...document.querySelectorAll("main section[id]")].find((section) => !linked.has(section.id))?.id;
		if (!unlinked) throw new Error("the page has a section its navigation doesn't link");
		const scrollTo = layOut({ [first]: 900, [short]: 2000, [next]: 2150, [unlinked]: 3000, [last]: 5000 }, 6000);
		expect(scrollTo(2300)).toEqual([`#${next}`]);
		expect(scrollTo(2900)).toEqual([]);
		const level = layOut({ [first]: 900, [short]: 2000, [next]: 3000, [unlinked]: 3000, [last]: 5000 }, 6000);
		expect(level(2900)).toEqual([`#${next}`]);
	});

	it("reaches the last sections at the page's end, where they can't rise any further", () => {
		const { first, short, next, last } = page();
		const scrollTo = layOut({ [first]: 900, [short]: 2000, [next]: 5400, [last]: 5700 }, 6000);
		expect(scrollTo(5200)).toEqual([`#${last}`]);
		history.replaceState(null, "", `#${next}`);
		expect(scrollTo(5200)).toEqual([`#${next}`]);
	});
});
