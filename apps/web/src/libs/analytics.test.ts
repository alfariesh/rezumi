import type { AnyRouter } from "@tanstack/react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { i18n } from "@lingui/core";
import { analyticsLocation, trackEvent, trackPageViews, trackSignUp } from "./analytics";

declare global {
	var gtag: unknown;
}

describe("analyticsLocation", () => {
	const origin = "https://rezumi.app";

	it("records the route pattern, not the ids in the path", () => {
		expect(analyticsLocation(origin, "/builder/$resumeId/", "")).toBe("https://rezumi.app/builder/$resumeId");
	});

	it("drops pathless layout segments and keeps the home page as /", () => {
		expect(analyticsLocation(origin, "/_home/", "")).toBe("https://rezumi.app/");
		expect(analyticsLocation(origin, "/_home/ats-checker", "")).toBe("https://rezumi.app/ats-checker");
	});

	it("keeps a marketing page's real language prefix, and only that", () => {
		expect(analyticsLocation(origin, "/_home/", "", "/id")).toBe("https://rezumi.app/id");
		expect(analyticsLocation(origin, "/_home/resume-templates", "", "/de/resume-templates")).toBe(
			"https://rezumi.app/de/resume-templates",
		);
		expect(analyticsLocation(origin, "/_home/ats-checker", "", "/ats-checker")).toBe("https://rezumi.app/ats-checker");
		// A username that looks like nothing else still never reaches Google.
		expect(analyticsLocation(origin, "/builder/$resumeId/", "", "/builder/abc")).toBe(
			"https://rezumi.app/builder/$resumeId",
		);
	});

	it("keeps only campaign parameters from the query", () => {
		expect(analyticsLocation(origin, "/_home/", "?utm_source=blog&email=a%40b.c&gclid=x")).toBe(
			"https://rezumi.app/?utm_source=blog&gclid=x",
		);
	});
});

describe("trackSignUp and trackEvent", () => {
	const session = (createdAt: Date) =>
		({ user: { id: "user-1", createdAt } }) as unknown as Parameters<typeof trackSignUp>[0];

	beforeEach(() => {
		const stored = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => stored.set(key, value),
		});
		vi.stubGlobal("gtag", vi.fn());
		i18n.loadAndActivate({ locale: "en-US", messages: {} });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("counts a new account once in this browser", () => {
		const now = Date.now();
		trackSignUp(session(new Date(now - 60_000)), now);
		trackSignUp(session(new Date(now - 60_000)), now);
		expect(globalThis.gtag).toHaveBeenCalledTimes(1);
		expect(globalThis.gtag).toHaveBeenCalledWith("event", "sign_up", { site_language: "en-US" });
	});

	it("names the page's language on every event, unless the event names its own", () => {
		i18n.loadAndActivate({ locale: "de-DE", messages: {} });
		trackEvent("purchase", { value: 5 });
		trackEvent("probe", { site_language: "id-ID" });
		expect(globalThis.gtag).toHaveBeenNthCalledWith(1, "event", "purchase", { site_language: "de-DE", value: 5 });
		expect(globalThis.gtag).toHaveBeenNthCalledWith(2, "event", "probe", { site_language: "id-ID" });
	});

	it("ignores older accounts and signed-out visits", () => {
		const now = Date.now();
		trackSignUp(session(new Date(now - 2 * 60 * 60_000)), now);
		trackSignUp(null, now);
		expect(globalThis.gtag).not.toHaveBeenCalled();
	});
});

describe("trackPageViews", () => {
	beforeEach(() => {
		vi.stubGlobal("gtag", vi.fn());
		vi.stubGlobal("window", { location: new URL("https://rezumi.app/builder/abc-123?email=a%40b.c") });
		vi.stubGlobal("document", { referrer: "https://www.google.com/" });
		i18n.loadAndActivate({ locale: "id-ID", messages: {} });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("puts the route pattern on the tag before the page view, so its automatic events never carry ids", () => {
		const router = {
			options: { context: {} },
			state: {
				status: "idle",
				location: { pathname: "/builder/abc-123" },
				matches: [{ routeId: "/builder/$resumeId/" }],
			},
			subscribe: vi.fn(),
		} as unknown as AnyRouter;
		trackPageViews(router);
		const page = { page_location: "https://rezumi.app/builder/$resumeId", page_title: "/builder/$resumeId" };
		expect(globalThis.gtag).toHaveBeenNthCalledWith(1, "set", { site_language: "id-ID" });
		expect(globalThis.gtag).toHaveBeenNthCalledWith(2, "set", page);
		expect(globalThis.gtag).toHaveBeenNthCalledWith(3, "event", "page_view", {
			site_language: "id-ID",
			...page,
			page_referrer: "https://www.google.com/",
		});
	});
});
