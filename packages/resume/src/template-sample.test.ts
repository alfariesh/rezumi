import type { TemplateExample, TemplateExamples } from "./template-sample";
import { describe, expect, it } from "vite-plus/test";
import { indexedLocalesFor } from "@rezumi/utils/locale";
import { templateExample, templateSampleLocales } from "./template-sample";

describe("template samples", () => {
	it("exist in exactly the languages a template's page is listed to search engines in", () => {
		expect([...templateSampleLocales].toSorted()).toEqual(
			[...indexedLocalesFor("/resume-templates/meridian")].toSorted(),
		);
	});

	it("show a page's own language, and English where there is none", () => {
		const examples = Object.fromEntries(
			templateSampleLocales.map((locale) => [locale, { headline: locale } as TemplateExample]),
		) as TemplateExamples;
		expect(templateExample(examples, "id-ID")).toMatchObject({ locale: "id-ID", example: { headline: "id-ID" } });
		expect(templateExample(examples, "ja-JP")).toMatchObject({ locale: "en-US", example: { headline: "en-US" } });
	});
});
