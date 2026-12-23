import { describe, expect, it } from "vite-plus/test";
import { blogUrl } from "./links";

describe("blogUrl", () => {
	it("opens the Indonesian blog for Indonesian readers", () => {
		expect(blogUrl("id-ID")).toBe("https://blog.rezumi.app/id");
	});

	it("opens the English blog in every language without articles", () => {
		for (const locale of ["en-US", "en-GB", "ms-MY", "de-DE", ""]) {
			expect(blogUrl(locale)).toBe("https://blog.rezumi.app");
		}
	});
});
