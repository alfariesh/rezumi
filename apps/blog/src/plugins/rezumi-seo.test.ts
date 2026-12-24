import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { createHookPipeline } from "emdash";
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY } from "../lib/indexnow";
import { createPlugin } from "./rezumi-seo";

const article = { id: "1", slug: "cek-cv-ats", locale: "id" };

/** EmDash's own hook pipeline, so a hook it would leave out on the live site is left out here too. */
const pipeline = () => createHookPipeline([createPlugin()], { db: {} as never });

describe("the rezumi-seo plugin", () => {
	const indexNow = vi.fn<(init?: RequestInit) => Promise<Response>>();
	const warn = vi.spyOn(console, "warn");

	beforeEach(() => {
		// The plugin stays quiet under `astro dev`; these tests are about the deployed site.
		vi.stubEnv("DEV", false);
		indexNow.mockImplementation(async () => new Response(null, { status: 202 }));
		vi.stubGlobal("fetch", async (url: string | URL, init?: RequestInit) => {
			if (String(url) === INDEXNOW_ENDPOINT) return indexNow(init);
			// EmDash looks the host up first, to refuse private addresses.
			return Response.json({ Status: 0, Answer: [{ type: 1, data: "150.171.73.13" }] });
		});
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it("declares every capability its hooks need", () => {
		const plugin = createPlugin();
		const registered = pipeline();
		// EmDash skips a hook without its capability and only logs a warning.
		expect(warn).not.toHaveBeenCalled();
		expect(Object.keys(plugin.hooks).filter((name) => !registered.hasHooks(name as never))).toEqual([]);
	});

	it.each(["runContentAfterPublish", "runContentAfterUnpublish"] as const)("%s tells IndexNow", async (run) => {
		const [result] = await pipeline()[run](article, "posts");
		expect(result?.success).toBe(true);
		expect(indexNow).toHaveBeenCalledTimes(1);
		const body = await new Response(indexNow.mock.calls[0]?.[0]?.body).json();
		expect(body).toMatchObject({
			key: INDEXNOW_KEY,
			urlList: [
				"https://blog.rezumi.app/id/cek-cv-ats",
				"https://blog.rezumi.app/id",
				"https://blog.rezumi.app/id/rss.xml",
			],
		});
	});

	it("stays quiet for other collections and in development", async () => {
		await pipeline().runContentAfterPublish(article, "pages");
		vi.stubEnv("DEV", true);
		await pipeline().runContentAfterPublish(article, "posts");
		expect(indexNow).not.toHaveBeenCalled();
	});

	it("never fails a publish when IndexNow is unreachable", async () => {
		indexNow.mockRejectedValue(new Error("offline"));
		const [result] = await pipeline().runContentAfterPublish(article, "posts");
		expect(indexNow).toHaveBeenCalledTimes(1);
		expect(result?.success).toBe(true);
	});
});
