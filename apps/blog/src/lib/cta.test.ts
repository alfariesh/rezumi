import { existsSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { locales } from "../i18n/config";
import { ctaPicture, resolveCta } from "./cta";

describe("resolveCta", () => {
	it("keeps a known call to action and hides `none`", () => {
		expect(resolveCta("ats-checker")).toBe("ats-checker");
		expect(resolveCta("templates")).toBe("templates");
		expect(resolveCta("portfolio")).toBe("portfolio");
		expect(resolveCta("none")).toBeNull();
	});

	it("falls back to building a resume", () => {
		expect(resolveCta(undefined)).toBe("build-resume");
		expect(resolveCta("retired-option")).toBe("build-resume");
	});
});

describe("ctaPicture", () => {
	it("shows the sample that fits the call to action, in the reader's language when there is one", () => {
		expect(ctaPicture("build-resume", "id")).toBe("/editorial/meridian-id.webp");
		expect(ctaPicture("portfolio", "pt-br")).toBe("/editorial/lugas-pt-br.webp");
		expect(ctaPicture("portfolio", "ja")).toBe("/editorial/lugas-en.webp");
	});

	it("points at files that exist", () => {
		for (const locale of locales) {
			for (const kind of ["portfolio", "templates"] as const) {
				expect(existsSync(new URL(`../../public${ctaPicture(kind, locale)}`, import.meta.url)), locale).toBe(true);
			}
		}
	});
});
