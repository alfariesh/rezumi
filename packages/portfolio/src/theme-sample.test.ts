import { describe, expect, it } from "vite-plus/test";
import { portfolioSampleLocales, portfolioThemePicture, portfolioThemeSample } from "./theme-sample";

describe("portfolio theme samples", () => {
	it("keeps English at the root", () => {
		expect(portfolioThemePicture("lugas", "en-US")).toEqual({
			thumb: "/portfolio-themes/thumb/lugas.webp?v=4",
			full: "/portfolio-themes/webp/lugas.webp?v=4",
		});
		expect(portfolioThemeSample("warta", "en-US")).toBe("/portfolio-themes/sample/warta.html?v=7");
	});

	it.each([
		["id-ID", "id"],
		["de-DE", "de"],
		["ms-MY", "ms"],
		["es-ES", "es"],
		["fr-FR", "fr"],
		["pt-BR", "pt-br"],
		["en-GB", "en-gb"],
	])("uses the sample files for %s", (locale, folder) => {
		expect(portfolioSampleLocales).toContain(locale);
		expect(portfolioThemePicture("prima", locale)).toEqual({
			thumb: `/portfolio-themes/thumb/${folder}/prima.webp?v=4`,
			full: `/portfolio-themes/webp/${folder}/prima.webp?v=4`,
		});
		expect(portfolioThemeSample("prima", locale)).toBe(`/portfolio-themes/sample/${folder}/prima.html?v=7`);
	});

	it("falls back to English for a language without samples", () => {
		expect(portfolioThemePicture("kanvas", "ja-JP").thumb).toBe("/portfolio-themes/thumb/kanvas.webp?v=4");
		expect(portfolioThemeSample("kanvas", "zz")).toBe("/portfolio-themes/sample/kanvas.html?v=7");
	});
});
