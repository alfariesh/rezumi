import { describe, expect, it } from "vite-plus/test";
import { RESERVED_PROFILE_SEGMENTS } from "./app-paths";
import {
	getLocaleAlternates,
	hreflangFor,
	indexedLocales,
	isIndexedLocale,
	localeFromSlug,
	localeSlug,
	localeSlugs,
	localizedPath,
	localizedUrl,
	matchLocale,
	primaryLocales,
	publishedLocales,
	splitLocalePath,
} from "./locale";

describe("locale slugs", () => {
	it("uses the language alone, with the region only where two locales share a language", () => {
		expect(localeSlug("en-US")).toBe("");
		expect(localeSlug("id-ID")).toBe("id");
		expect(localeSlug("de-DE")).toBe("de");
		expect(localeSlug("sr-SP")).toBe("sr");
		expect(localeSlug("pt-BR")).toBe("pt-br");
		expect(localeSlug("pt-PT")).toBe("pt-pt");
		expect(localeSlug("en-GB")).toBe("en-gb");
		expect(localeSlug("zh-TW")).toBe("zh-tw");
	});

	it("gives every published locale but the default its own slug, and reads each one back", () => {
		expect(new Set(localeSlugs).size).toBe(publishedLocales.length - 1);
		for (const locale of publishedLocales) {
			if (locale === "en-US") continue;
			expect(localeFromSlug(localeSlug(locale))).toBe(locale);
		}
		expect(localeFromSlug("")).toBeNull();
		expect(localeFromSlug("zu")).toBeNull();
		expect(localeFromSlug("en")).toBeNull();
		expect(localeFromSlug("DE")).toBeNull();
	});

	it("reserves every slug, so none can be a username", () => {
		for (const slug of localeSlugs) expect(RESERVED_PROFILE_SEGMENTS.has(slug)).toBe(true);
	});

	it("lists the primary locales first in the owner's order, all of them published", () => {
		expect(primaryLocales).toEqual(["en-US", "en-GB", "id-ID", "ms-MY", "es-ES", "pt-BR", "de-DE", "fr-FR"]);
		for (const locale of [...primaryLocales, ...indexedLocales]) expect(publishedLocales).toContain(locale);
	});
});

describe("locale paths", () => {
	it("prefixes the marketing pages and leaves other paths alone", () => {
		expect(localizedPath("/", "id-ID")).toBe("/id");
		expect(localizedPath("/resume-templates", "pt-BR")).toBe("/pt-br/resume-templates");
		expect(localizedPath("/portfolio", "id-ID")).toBe("/id/portfolio");
		expect(localizedPath("/ats-checker/", "de-DE")).toBe("/de/ats-checker");
		expect(localizedPath("/ats-checker", "en-US")).toBe("/ats-checker");
		expect(localizedPath("/dashboard", "de-DE")).toBe("/dashboard");
		expect(localizedPath("/docs/guides", "de-DE")).toBe("/docs/guides");
	});

	it("gives each template's page an address in every language", () => {
		expect(localizedPath("/resume-templates/meridian", "de-DE")).toBe("/de/resume-templates/meridian");
		expect(localizedPath("/resume-templates/meridian/", "en-US")).toBe("/resume-templates/meridian");
		expect(splitLocalePath("/id/resume-templates/kirana")).toEqual({
			locale: "id-ID",
			path: "/resume-templates/kirana",
		});
		// Deeper paths and other characters aren't a template's page.
		expect(localizedPath("/resume-templates/meridian/x", "de-DE")).toBe("/resume-templates/meridian/x");
		expect(localizedPath("/resume-templates/Meridian", "de-DE")).toBe("/resume-templates/Meridian");
	});

	it("reads a language prefix only before a marketing page", () => {
		expect(splitLocalePath("/id")).toEqual({ locale: "id-ID", path: "/" });
		expect(splitLocalePath("/id/")).toEqual({ locale: "id-ID", path: "/" });
		expect(splitLocalePath("/de/resume-templates")).toEqual({ locale: "de-DE", path: "/resume-templates" });
		expect(splitLocalePath("/pt-br/ats-checker")).toEqual({ locale: "pt-BR", path: "/ats-checker" });
		expect(splitLocalePath("/")).toEqual({ locale: null, path: "/" });
		// A username's resume or an app route keep their address.
		expect(splitLocalePath("/id/my-resume")).toEqual({ locale: null, path: "/id/my-resume" });
		expect(splitLocalePath("/de/dashboard")).toEqual({ locale: null, path: "/de/dashboard" });
		expect(splitLocalePath("/alice")).toEqual({ locale: null, path: "/alice" });
		expect(splitLocalePath("/zu")).toEqual({ locale: null, path: "/zu" });
	});
});

describe("locale URLs", () => {
	it("puts the language in the path and drops the old locale parameter", () => {
		expect(localizedUrl("https://rezumi.app/?locale=de-DE", "en-US")).toBe("https://rezumi.app/");
		expect(localizedUrl("https://rezumi.app/", "de-DE")).toBe("https://rezumi.app/de");
		expect(localizedUrl("https://rezumi.app/de/ats-checker?utm_source=x", "id-ID")).toBe(
			"https://rezumi.app/id/ats-checker?utm_source=x",
		);
		expect(localizedUrl("https://rezumi.app/id/resume-templates")).toBe("https://rezumi.app/resume-templates");
	});

	it("lists only the indexed locales as hreflang alternates, plus x-default", () => {
		const alternates = getLocaleAlternates("https://rezumi.app/resume-templates");

		expect(alternates).toHaveLength(indexedLocales.length + 1);
		expect(new Set(alternates.map((alternate) => alternate.hreflang)).size).toBe(alternates.length);
		for (const alternate of [
			{ hreflang: "en", href: "https://rezumi.app/resume-templates" },
			{ hreflang: "id", href: "https://rezumi.app/id/resume-templates" },
			{ hreflang: "pt-BR", href: "https://rezumi.app/pt-br/resume-templates" },
		])
			expect(alternates).toContainEqual(alternate);
		expect(alternates.at(-1)).toEqual({ hreflang: "x-default", href: "https://rezumi.app/resume-templates" });
	});

	it("lists a template's own page only in the primary languages, which have their own samples", () => {
		const page = "https://rezumi.app/resume-templates/meridian";
		const alternates = getLocaleAlternates(page);
		expect(alternates.map(({ hreflang }) => hreflang).toSorted()).toEqual(
			["de", "en", "en-GB", "es", "fr", "id", "ms", "pt-BR", "x-default"].toSorted(),
		);
		expect(getLocaleAlternates("https://rezumi.app/de/resume-templates/meridian")).toEqual(alternates);
		for (const locale of publishedLocales) {
			expect(isIndexedLocale(locale, "/resume-templates/meridian")).toBe(primaryLocales.includes(locale));
			expect(isIndexedLocale(locale, "/resume-templates")).toBe(indexedLocales.includes(locale));
		}
	});

	it("writes hreflang as the language, with the region only where it tells two apart", () => {
		expect(hreflangFor("en-US")).toBe("en");
		expect(hreflangFor("en-GB")).toBe("en-GB");
		expect(hreflangFor("pt-BR")).toBe("pt-BR");
		expect(hreflangFor("sr-SP")).toBe("sr");
		expect(hreflangFor("de-DE")).toBe("de");
	});
});

describe("browser languages", () => {
	it("takes the first language Rezumi has, exact locale first, else the primary locale of that language", () => {
		expect(matchLocale(["id"])).toBe("id-ID");
		expect(matchLocale(["fr-CA", "en"])).toBe("fr-FR");
		expect(matchLocale(["pt-PT"])).toBe("pt-PT");
		expect(matchLocale(["pt"])).toBe("pt-BR");
		expect(matchLocale(["en-AU"])).toBe("en-US");
		expect(matchLocale(["EN-gb"])).toBe("en-GB");
		expect(matchLocale(["xx", "de-AT"])).toBe("de-DE");
		expect(matchLocale(["zu-ZA"])).toBeNull();
		expect(matchLocale([])).toBeNull();
	});

	it("can be limited to some locales", () => {
		expect(matchLocale(["de-DE", "id"], ["en-US", "id-ID"])).toBe("id-ID");
		expect(matchLocale(["de-DE"], ["en-US", "id-ID"])).toBeNull();
	});
});
