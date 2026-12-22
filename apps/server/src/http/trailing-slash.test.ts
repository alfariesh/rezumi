import { describe, expect, it, vi } from "vite-plus/test";

vi.mock("@rezumi/env/server", () => ({ env: { APP_URL: "https://rezumi.app" } }));

const { handleTrailingSlash } = await import("./trailing-slash");

const target = (path: string) =>
	handleTrailingSlash(new Request(`https://rezumi.app${path}`))?.headers.get("location") ?? null;

describe("a shared page's address with a slash at the end", () => {
	it("moves to the address itself, keeping the query", () => {
		expect(handleTrailingSlash(new Request("https://rezumi.app/nadia/"))?.status).toBe(301);
		expect(target("/nadia/")).toBe("/nadia");
		expect(target("/nadia//?utm_source=ig")).toBe("/nadia?utm_source=ig");
		expect(target("/nadia/cv/")).toBe("/nadia/cv");
		expect(target("/nadia/work/kopi/")).toBe("/nadia/work/kopi");
	});

	it("leaves every other address alone", () => {
		for (const path of ["/", "/nadia", "/nadia/cv", "/dashboard/", "/docs/", "/de/", "/api/x/", "/nadia/work/kopi/x/"])
			expect(target(path)).toBeNull();
	});

	it("never points at another site", () => {
		expect(target("//evil.example/")).toBe("/evil.example");
		expect(target("/%2f%2fevil.example/")).toBe("/%2f%2fevil.example");
	});
});
