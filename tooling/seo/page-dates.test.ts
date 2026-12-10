import { describe, expect, it } from "vite-plus/test";
import { datePages } from "./page-dates";

describe("datePages", () => {
	it("keeps the recorded day of unchanged pages and dates changed or new ones today", () => {
		const previous = {
			"/": { fingerprint: "aaa", lastmod: "2026-12-01" },
			"/de": { fingerprint: "bbb", lastmod: "2026-12-02" },
			"/gone": { fingerprint: "ccc", lastmod: "2026-11-30" },
		};
		const result = datePages({ "/": "aaa", "/de": "changed", "/id": "new" }, previous, "2026-12-10");

		expect(result.lastmod).toEqual({ "/": "2026-12-01", "/de": "2026-12-10", "/id": "2026-12-10" });
		expect(result.changed).toEqual(["/de", "/id"]);
		expect(result.state["/de"]).toEqual({ fingerprint: "changed", lastmod: "2026-12-10" });
		expect(result.state).not.toHaveProperty("/gone");
	});

	it("counts every page as changed without a previous record", () => {
		const result = datePages({ "/": "aaa", "/docs": "bbb" }, {}, "2026-12-10");
		expect(result.changed).toEqual(["/", "/docs"]);
		expect(Object.values(result.lastmod)).toEqual(["2026-12-10", "2026-12-10"]);
	});
});
