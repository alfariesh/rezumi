import { describe, expect, it } from "vite-plus/test";
import { portfolioSampleLocales, portfolioThemePicture, portfolioThemeSample } from "./theme-sample";

describe("portfolio theme samples", () => {
	it("keeps English at the root", () => {
		expect(portfolioThemePicture("lugas", "en-US")).toEqual({
			thumb: "/portfolio-themes/thumb/lugas.webp?v=3",
			full: "/portfolio-themes/webp/lugas.webp",
		});
		expect(portfolioThemeSample("warta", "en-US")).toBe("/portfolio-themes/sample/warta.html?v=6");
	});

	it("uses a language's own folder when it has samples", () => {
		expect(portfolioSampleLocales).toContain("id-ID");
		expect(portfolioThemePicture("prima", "id-ID").thumb).toBe("/portfolio-themes/thumb/id/prima.webp?v=3");
		expect(portfolioThemeSample("prima", "id-ID")).toBe("/portfolio-themes/sample/id/prima.html?v=6");
	});

	it("falls back to English for a language without samples", () => {
		expect(portfolioThemePicture("kanvas", "ja-JP").thumb).toBe("/portfolio-themes/thumb/kanvas.webp?v=3");
		expect(portfolioThemeSample("kanvas", "zz")).toBe("/portfolio-themes/sample/kanvas.html?v=6");
	});
});
