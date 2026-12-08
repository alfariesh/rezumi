import { describe, expect, it } from "vite-plus/test";
import { primaryLocales, publishedLocales } from "@rezumi/utils/locale";
import { samplePersonFor } from "./sample-people";

describe("sample people", () => {
	it.each(publishedLocales)("%s has a complete person", (locale) => {
		const person = samplePersonFor(locale);
		const texts = [person.name, person.city, person.school, ...person.companies, ...person.prospects];
		expect(texts.filter((text) => !text.trim())).toEqual([]);
		// The board keys its cards by company, and Northwind is on it in every language.
		expect(new Set(["Northwind", person.companies[0], ...person.prospects]).size).toBe(5);
		expect(person.handle).toMatch(/^[a-z]+$/);
		expect(person.phone).toMatch(/^\+[\d ]+$/);
		// One letter that starts the name, or two that each start a word of it.
		const letters = person.name.startsWith(person.initials) ? [person.initials] : [...person.initials];
		const words = person.name.split(" ");
		expect(letters.length).toBeLessThanOrEqual(2);
		expect(letters.every((letter) => words.some((word) => word.startsWith(letter)))).toBe(true);
	});

	it("gives every language a different person", () => {
		const names = publishedLocales.map((locale) => samplePersonFor(locale).name);
		expect(new Set(names).size).toBe(names.length);
	});

	it("gives every primary language its own companies and school", () => {
		const places = primaryLocales.map((locale) => samplePersonFor(locale));
		expect(new Set(places.map((person) => person.companies.join())).size).toBe(primaryLocales.length);
		expect(new Set(places.map((person) => person.school)).size).toBe(primaryLocales.length);
	});

	it("falls back to the English person", () => {
		expect(samplePersonFor("zu-ZA")).toEqual(samplePersonFor("en-US"));
		expect(samplePersonFor("xx-XX")).toEqual(samplePersonFor("en-US"));
	});
});
