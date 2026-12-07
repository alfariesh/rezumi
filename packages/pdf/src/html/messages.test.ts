import { describe, expect, it } from "vite-plus/test";
import { localeFromAcceptLanguage } from "./messages";

describe("localeFromAcceptLanguage", () => {
	it("keeps American English apart from British English", () => {
		expect(localeFromAcceptLanguage("en-US,en;q=0.9")).toBe("en-US");
		expect(localeFromAcceptLanguage("en;q=0.9")).toBe("en-US");
		expect(localeFromAcceptLanguage("en-GB,en;q=0.9")).toBe("en-GB");
	});

	it("takes the first language Rezumi has, else English", () => {
		expect(localeFromAcceptLanguage("xx, pt;q=0.8, de;q=0.5")).toBe("pt-BR");
		expect(localeFromAcceptLanguage("*")).toBe("en-US");
		expect(localeFromAcceptLanguage(null)).toBe("en-US");
	});
});
