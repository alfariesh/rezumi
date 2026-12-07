import { describe, expect, it } from "vite-plus/test";
import { storable, storableText } from "./storable";

describe("storableText", () => {
	it("drops NULs and half characters, and keeps whole emoji", () => {
		expect(storableText("a\0b\uD83Dc\uDE00d 😀")).toBe("abcd 😀");
	});
});

describe("storable", () => {
	it("cleans nested text and returns untouched parts as they are", () => {
		const input = { kept: { text: "fine 😀" }, items: [{ text: "bad\0" }], at: new Date(0), none: null };
		const result = storable(input);

		expect(result).toEqual({ ...input, items: [{ text: "bad" }] });
		expect(result.kept).toBe(input.kept);
	});

	it("returns the same object when nothing needs cleaning", () => {
		const input = { items: [{ text: "fine" }] };
		expect(storable(input)).toBe(input);
	});
});
