import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import { templateSample, templateSampleLocales } from "@rezumi/resume/template-sample";
import { templateSchema } from "@rezumi/schema/templates";
import { personas } from ".";

const repo = resolve(import.meta.dirname, "../../..");

describe.each(templateSampleLocales)("gallery samples in %s", (locale) => {
	const people = templateSchema.options.map((template) => ({ template, person: personas[locale][template] }));

	it("have a PDF and previews for every template", () => {
		const missing = templateSchema.options
			.flatMap((template) => Object.values(templateSample(template, locale)))
			.filter((path) => !existsSync(join(repo, "apps/web/public", path)));
		expect(missing).toEqual([]);
	});

	it("show a different person on every template", () => {
		for (const field of ["name", "email", "phone"] as const) {
			const values = people.map(({ person }) => person[field]);
			expect(values.filter((value, index) => values.indexOf(value) !== index)).toEqual([]);
		}
	});

	it("credit the photographer of every portrait", async () => {
		const sources = await readFile(join(repo, ".agents/docs/template-showcase-sources.json"), "utf8");
		const photos = people.flatMap(({ person }) => (person.photo ? [`tooling/templates/photos/${person.photo}`] : []));
		expect(photos.filter((photo) => !existsSync(join(repo, photo)) || !sources.includes(`"${photo}"`))).toEqual([]);
	});
});

describe("the English samples", () => {
	// Every language without samples of its own shows these, so they belong to no single market and carry no photo.
	const people = templateSchema.options.map((template) => ({ template, person: personas["en-US"][template] }));

	it("show no one from the Indonesian samples", () => {
		const indonesian =
			/\+62|\bIDR\b|\bRp\s?\d|Indonesia|Jakarta|Bandung|Surabaya|Yogyakarta|Semarang|Makassar|Denpasar|\bBali\b/;
		const found = people.filter(({ person }) => indonesian.test(JSON.stringify(person)));
		expect(found.map(({ template }) => template)).toEqual([]);

		const names = new Set(templateSchema.options.map((template) => personas["id-ID"][template].name));
		expect(people.filter(({ person }) => names.has(person.name)).map(({ template }) => template)).toEqual([]);
	});

	it("use no photo, and addresses that reach nobody", () => {
		const real = people.filter(({ person }) => person.photo || !person.email.endsWith("@example.com"));
		expect(real.map(({ template }) => template)).toEqual([]);

		const links = people.flatMap(({ person }) => JSON.stringify(person).match(/https?:\/\/[^"]+/g) ?? []);
		expect([...new Set(links)]).toEqual(["https://example.com"]);
	});
});
