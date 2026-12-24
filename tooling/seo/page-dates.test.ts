import { describe, expect, it } from "vite-plus/test";
import { datePages, readPublishedRecord } from "./page-dates";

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

	it("keeps every recorded day when fingerprints start being made another way, then compares again", () => {
		const previous = { "/": { fingerprint: "aaa", lastmod: "2026-12-01" } };
		const moved = datePages({ "/": "main:bbb", "/new": "main:ccc" }, previous, "2026-12-25");
		expect(moved.lastmod).toEqual({ "/": "2026-12-01", "/new": "2026-12-25" });
		expect(moved.changed).toEqual(["/new"]);

		const next = datePages({ "/": "main:ddd", "/new": "main:ccc" }, moved.state, "2026-12-30");
		expect(next.changed).toEqual(["/"]);
		expect(next.lastmod).toEqual({ "/": "2026-12-30", "/new": "2026-12-25" });
	});

	it("counts every page as changed without a previous record", () => {
		const result = datePages({ "/": "aaa", "/docs": "bbb" }, {}, "2026-12-10");
		expect(result.changed).toEqual(["/", "/docs"]);
		expect(Object.values(result.lastmod)).toEqual(["2026-12-10", "2026-12-10"]);
	});
});

describe("readPublishedRecord", () => {
	const record = { "/": { fingerprint: "main:aaa", lastmod: "2026-12-01" } };

	it("reads the record the last deploy published", async () => {
		const request = async (url: URL | RequestInfo) => {
			expect(String(url)).toBe("https://rezumi.app/seo/page-dates.json");
			return Response.json(record);
		};
		expect(await readPublishedRecord("https://rezumi.app", request)).toEqual(record);
	});

	it("has none when the site answers with a page, an error or nothing", async () => {
		const page = new Response("<html></html>", { headers: { "content-type": "text/html" } });
		expect(await readPublishedRecord("https://rezumi.app", async () => page)).toBeNull();
		expect(await readPublishedRecord("https://rezumi.app", async () => Response.json({}, { status: 404 }))).toBeNull();
		const offline = () => Promise.reject(new Error("offline"));
		expect(await readPublishedRecord("https://rezumi.app", offline)).toBeNull();
	});
});
