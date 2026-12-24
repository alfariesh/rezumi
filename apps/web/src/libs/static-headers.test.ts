import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vite-plus/test";
import { localeFromSlug, localizedPath } from "@rezumi/utils/locale";

const publicDir = fileURLToPath(new URL("../../public/", import.meta.url));
const headers = readFileSync(`${publicDir}_headers`, "utf8");

describe("static headers (public/_headers)", () => {
	it("points every sample PDF at its template's page in the same language", () => {
		const folders = readdirSync(`${publicDir}templates/pdf`, { withFileTypes: true })
			.filter((entry) => entry.isDirectory())
			.map((entry) => entry.name);
		expect(folders.length).toBeGreaterThan(0);
		for (const slug of ["", ...folders]) {
			const locale = slug ? localeFromSlug(slug) : "en-US";
			expect(locale, `templates/pdf/${slug} is a language`).not.toBeNull();
			const rule = `/templates/pdf/${slug ? `${slug}/` : ""}:name.pdf\n  Link: <https://rezumi.app${localizedPath("/resume-templates", locale ?? "en-US")}/:name>; rel="canonical"\n`;
			expect(headers).toContain(rule);
		}
	});
});
