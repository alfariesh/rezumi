import { describe, expect, it } from "vite-plus/test";
import { templateCareerFields, templateLayouts, templateLineup } from "@rezumi/schema/templates";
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
});
