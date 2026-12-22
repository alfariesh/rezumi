// @vitest-environment happy-dom

import { describe, expect, it } from "vite-plus/test";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { renderPortfolioPreview } from "./preview";

describe("the preview", () => {
	const draw = (contactFormAvailable: boolean) =>
		renderPortfolioPreview({
			data: parsePortfolioData({ contact: { form: true }, hero: { buttons: [{ kind: "contact" }] } }),
			source: null,
			owner: { name: "Nadia", username: "nadia" },
			links: { resume: false, resumePdf: false },
			origins: [],
			canHideCredit: false,
			contactFormAvailable,
		});

	it("shows the contact form, and the button to it, exactly when the page will", async () => {
		const html = await draw(true);
		expect(html).toContain("<form");
		expect(html).toContain('href="#contact"');
		expect(html).not.toContain("<script");
		expect(await draw(false)).not.toContain("<form");
	});
});
