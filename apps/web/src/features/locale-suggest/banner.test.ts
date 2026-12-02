import { describe, expect, it } from "vite-plus/test";
import { getSuggestion } from "./banner";

describe("getSuggestion", () => {
	it("offers a complete language the browser prefers, on a plain marketing page", () => {
		expect(getSuggestion("/", {}, "id-ID")?.locale).toBe("id-ID");
		expect(getSuggestion("/resume-templates", {}, "id-ID")?.messages.action).toBe("Ganti ke Bahasa Indonesia");
	});

	it("stays away once a language is picked or the banner was closed", () => {
		expect(getSuggestion("/", { locale: "en-US" }, "id-ID")).toBeNull();
		expect(getSuggestion("/", { "locale-suggest": "dismissed" }, "id-ID")).toBeNull();
	});

	it("never shows on a language's own address, outside the marketing pages, or for English and unfinished languages", () => {
		expect(getSuggestion("/id", {}, "id-ID")).toBeNull();
		expect(getSuggestion("/dashboard", {}, "id-ID")).toBeNull();
		expect(getSuggestion("/", {}, "en-US")).toBeNull();
		expect(getSuggestion("/", {}, "de-DE")).toBeNull();
		expect(getSuggestion("/", {}, null)).toBeNull();
	});
});
