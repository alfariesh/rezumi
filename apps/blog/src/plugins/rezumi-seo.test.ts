import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { createHookPipeline } from "emdash";
import { createDialect } from "emdash/db/sqlite";
import { EmDashRuntime } from "emdash/internal/plugin-test-runtime";
import { INDEXNOW_ENDPOINTS, INDEXNOW_KEY, INDEXNOW_RETRY_MINUTES } from "../lib/indexnow";
import { createPlugin } from "./rezumi-seo";

// The Astro build writes this module. EmDash's runtime imports it on load, and these tests pass their own settings.
vi.mock("virtual:emdash/config", () => ({ default: {} }));

const article = { id: "1", slug: "cek-cv-ats", locale: "id" };

/** EmDash's own hook pipeline, so a hook it would leave out on the live site is left out here too. */
const pipeline = () => createHookPipeline([createPlugin()], { db: {} as never });

describe("the rezumi-seo plugin", () => {
	const indexNow = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>();
	const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
	const error = vi.spyOn(console, "error").mockImplementation(() => {});
	vi.spyOn(console, "info").mockImplementation(() => {});

	const sentUrls = async (call: number) =>
		(await new Response(indexNow.mock.calls[call]?.[1]?.body).json()).urlList as string[];

	beforeEach(() => {
		// The plugin stays quiet under `astro dev`; these tests are about the deployed site.
		vi.stubEnv("DEV", false);
		indexNow.mockImplementation(async () => new Response(null, { status: 202 }));
		vi.stubGlobal("fetch", async (url: string | URL, init?: RequestInit) => {
			if ((INDEXNOW_ENDPOINTS as readonly string[]).includes(String(url))) return indexNow(String(url), init);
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
		const body = await new Response(indexNow.mock.calls[0]?.[1]?.body).json();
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

	describe("trying again", () => {
		const start = new Date("2026-12-31T13:00:00.000Z");
		const refused = async () => new Response(JSON.stringify({ errorCode: "TooManyRequests" }), { status: 429 });
		let runtime: EmDashRuntime;
		let databases = 0;

		/** EmDash itself on an empty database, so its own scheduler keeps, runs and deletes the retries. */
		beforeEach(async () => {
			vi.useFakeTimers({ toFake: ["Date"], now: start });
			runtime = await EmDashRuntime.create({
				// EmDash shares one connection per entrypoint.
				config: { database: { entrypoint: `test-${databases++}`, config: { url: ":memory:" }, type: "sqlite" } },
				plugins: [createPlugin()],
				createDialect,
				createStorage: null,
				sandboxEnabled: false,
				sandboxedPluginEntries: [],
				createSandboxRunner: null,
				now: () => new Date(),
			});
		});

		afterEach(async () => {
			await runtime.shutdown();
			vi.useRealTimers();
		});

		const publish = (content: Record<string, unknown> = article) =>
			runtime.hooks.runContentAfterPublish(content, "posts");

		/** What the Worker's Cron Trigger does every minute, `minutes` from now. */
		async function tickAfter(minutes: number) {
			vi.setSystemTime(Date.now() + minutes * 60_000);
			await runtime.runScheduledTasks();
		}

		it("sends a refused announcement again, elsewhere, and stops once it is accepted", async () => {
			indexNow.mockImplementationOnce(refused).mockImplementationOnce(refused);
			await publish();
			await tickAfter(14);
			expect(indexNow).toHaveBeenCalledTimes(1);
			await tickAfter(1);
			expect(indexNow).toHaveBeenCalledTimes(2);
			await tickAfter(60);
			expect(indexNow).toHaveBeenCalledTimes(3);
			expect(indexNow.mock.calls.map(([url]) => url)).toEqual([...INDEXNOW_ENDPOINTS]);
			expect(await sentUrls(2)).toEqual(await sentUrls(0));

			for (const minutes of INDEXNOW_RETRY_MINUTES) await tickAfter(minutes);
			expect(indexNow).toHaveBeenCalledTimes(3);
			expect(error).not.toHaveBeenCalled();
		});

		it("sends an accepted announcement once", async () => {
			await publish();
			for (const minutes of INDEXNOW_RETRY_MINUTES) await tickAfter(minutes);
			expect(indexNow).toHaveBeenCalledTimes(1);
		});

		it.each([
			["IndexNow is unreachable", async () => Promise.reject(new Error("offline"))],
			["IndexNow has a fault of its own", async () => new Response(null, { status: 503 })],
			["an address has moved", async () => new Response(null, { status: 404 })],
		])("tries again when %s", async (_, answer) => {
			indexNow.mockImplementationOnce(answer);
			await publish();
			await tickAfter(15);
			expect(indexNow).toHaveBeenCalledTimes(2);
		});

		it.each([400, 403, 422])("doesn't repeat a request IndexNow calls wrong (%i)", async (status) => {
			indexNow.mockImplementation(async () => new Response(null, { status }));
			await publish();
			for (const minutes of INDEXNOW_RETRY_MINUTES) await tickAfter(minutes);
			expect(indexNow).toHaveBeenCalledTimes(1);
			expect(error).toHaveBeenCalledTimes(1);
		});

		it("gives up after the last retry, and says so", async () => {
			indexNow.mockImplementation(refused);
			await publish();
			for (const minutes of INDEXNOW_RETRY_MINUTES) {
				expect(error).not.toHaveBeenCalled();
				await tickAfter(minutes);
			}
			expect(indexNow).toHaveBeenCalledTimes(1 + INDEXNOW_RETRY_MINUTES.length);
			expect(error).toHaveBeenCalledTimes(1);
			expect(error.mock.calls[0]).toContain("IndexNow not told");
			await tickAfter(7 * 24 * 60);
			expect(indexNow).toHaveBeenCalledTimes(1 + INDEXNOW_RETRY_MINUTES.length);
		});

		it("keeps the retries of several articles apart", async () => {
			indexNow.mockImplementationOnce(refused).mockImplementationOnce(refused);
			await publish();
			await publish({ id: "2", slug: "what-is-a-portfolio", locale: "en" });
			await tickAfter(15);
			expect(indexNow).toHaveBeenCalledTimes(4);
			const again = [...(await sentUrls(2)), ...(await sentUrls(3))];
			expect(again).toContain("https://blog.rezumi.app/id/cek-cv-ats");
			expect(again).toContain("https://blog.rezumi.app/what-is-a-portfolio");
		});

		it("still has the retry when the Worker stops before IndexNow answers", async () => {
			indexNow.mockImplementationOnce(() => new Promise(() => {}));
			void publish();
			await vi.waitFor(() => expect(indexNow).toHaveBeenCalledTimes(1));
			await tickAfter(15);
			expect(indexNow).toHaveBeenCalledTimes(2);
		});
	});
});
