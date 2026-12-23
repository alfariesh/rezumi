import { describe, expect, it } from "vite-plus/test";
import { produce } from "immer";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { isSectionHidden, setSectionHidden } from "./sections";

describe("a section's switch", () => {
	const data = parsePortfolioData({
		custom: [{ id: "notes", title: "Notes", content: "<p>Hi</p>", hidden: true }],
		sections: { hidden: ["about"] },
	});

	it("reads as hidden from the hidden list or, for the portfolio's own section, its own field", () => {
		expect(isSectionHidden(data, "about")).toBe(true);
		expect(isSectionHidden(data, "work")).toBe(false);
		expect(isSectionHidden(data, "custom:notes")).toBe(true);
		expect(isSectionHidden(data, "custom:gone")).toBe(false);
	});

	it("shows a section an assistant hid with its own field, and hides it with the list", () => {
		const shown = produce(data, (draft) => setSectionHidden(draft, "custom:notes", false));
		expect(isSectionHidden(shown, "custom:notes")).toBe(false);
		expect(shown.custom[0]?.hidden).toBe(false);

		const hidden = produce(shown, (draft) => setSectionHidden(draft, "custom:notes", true));
		expect(hidden.sections.hidden).toEqual(["about", "custom:notes"]);
		expect(hidden.custom[0]?.hidden).toBe(false);
	});
});
