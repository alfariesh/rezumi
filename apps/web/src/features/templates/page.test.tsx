import { describe, expect, it } from "vite-plus/test";
import { templateCareerFields, templateLayouts, templateLineup } from "@rezumi/schema/templates";
import { loadTemplateExamples } from "./examples";
import { relatedTemplates } from "./page";
import { renderPage } from "@/features/homepage/prerender";

describe("a template's own page", () => {
	it("suggests three other templates for the same work, the same number of columns first", () => {
		for (const id of templateLineup) {
			const related = relatedTemplates(id);
			expect(related).toHaveLength(3);
			expect(related).not.toContain(id);
			const [field] = templateCareerFields[id];
			for (const other of related) expect(templateCareerFields[other]).toContain(field);
			const columns = related.map((other) => templateLayouts[other].columns === templateLayouts[id].columns);
			// Once a different layout appears, no same-layout template follows it.
			expect(columns.indexOf(false) === -1 || !columns.slice(columns.indexOf(false)).includes(true)).toBe(true);
		}
	});

	it("is prerendered in the visitor's language with the template's own sample and the local search words", async () => {
		const page = await renderPage("resume-templates/kirana", "id-ID", { billingEnabled: true, portfolioEnabled: true });
		expect(page.path).toBe("/id/resume-templates/kirana");
		expect(page.title).toBe("Template CV Kirana | Rezumi");
		expect(page.html).toContain('href="/templates/pdf/id/kirana.pdf"');
		expect(page.html).toContain('href="/id/resume-templates"');
	});

	it("carries the sample's own words and what our ATS checker made of it", async () => {
		const options = { billingEnabled: true, portfolioEnabled: true };
		const [oneColumn, twoColumns, withoutSamples] = await Promise.all([
			loadTemplateExamples("meridian"),
			loadTemplateExamples("kirana"),
			loadTemplateExamples("meridian"),
		]);
		const text = (html: string) => html.replaceAll("<!-- -->", "").replaceAll("&amp;", "&").replaceAll("&#x27;", "'");

		const meridian = text((await renderPage("resume-templates/meridian", "id-ID", options)).html);
		expect(meridian).toContain(`Contoh CV: ${oneColumn["id-ID"].headline}`);
		expect(meridian).toContain(oneColumn["id-ID"].summary);
		expect(oneColumn["id-ID"].reading.whole).toBe(oneColumn["id-ID"].reading.sentences);
		expect(meridian).toContain("Setiap kalimatnya keluar utuh");

		const { sentences, whole } = twoColumns["en-US"].reading;
		expect(whole).toBeLessThan(sentences);
		const kirana = text((await renderPage("resume-templates/kirana", "en-US", options)).html);
		expect(kirana).toContain("the two columns mix when it reads straight across the page");
		expect(kirana).toContain(`Sentences that stay whole when read straight across: ${whole} of ${sentences}`);

		// Japanese has no samples of its own: the English example, marked as English, on a page that isn't listed.
		const japanese = await renderPage("resume-templates/meridian", "ja-JP", options);
		expect(japanese.indexed).toBe(false);
		expect(text(japanese.html)).toContain(
			`<p lang="en-US" dir="ltr" class="text-pretty">${withoutSamples["en-US"].summary}`,
		);
	});
});
