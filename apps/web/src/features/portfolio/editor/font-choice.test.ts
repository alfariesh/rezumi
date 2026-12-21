import { describe, expect, it } from "vite-plus/test";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { fontChoice } from "./font-choice";

describe("the chosen font pair", () => {
	it("is always one the list offers", () => {
		expect(fontChoice("lugas", { source: "theme" })).toBe("theme");
		expect(fontChoice("lugas", { source: "resume" })).toBe("resume");
		const [own, other] = PORTFOLIO_THEME_INFO.lugas.fontPairs;
		if (!own || !other) throw new Error("Lugas offers two pairs");
		expect(fontChoice("lugas", { source: "pair", id: other })).toBe(other);
		// The theme's own pair by name (an assistant may set it), and one this theme lacks.
		expect(fontChoice("lugas", { source: "pair", id: own })).toBe("theme");
		expect(PORTFOLIO_THEME_INFO.kanvas.fontPairs).not.toContain("manrope");
		expect(fontChoice("kanvas", { source: "pair", id: "manrope" })).toBe("theme");
	});
});
