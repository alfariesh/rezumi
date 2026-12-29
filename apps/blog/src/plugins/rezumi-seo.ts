/**
 * The blog's own EmDash plugin (registered in astro.config.ts). It runs in the Worker with the rest of the site:
 *
 * - `page:metadata` replaces EmDash's default JSON-LD with the blog's (src/lib/structured-data.ts). Plugin
 *   contributions win over EmDash's base ones for the same id (`primary`), so the default is not printed twice.
 * - `content:afterPublish` / `content:afterUnpublish` announce the changed pages to IndexNow (src/lib/indexnow.ts).
 *   EmDash runs these hooks after the response, also for scheduled publishes. Never from `astro dev`, so local
 *   publishing never pings search engines about the live site.
 * - `cron` sends an announcement again when IndexNow refused it or couldn't be reached. The retries are EmDash one-shot
 *   tasks: they live in the database, and the Worker's Cron Trigger runs them.
 */
import type { PluginContext, ResolvedPlugin } from "emdash";
import { definePlugin } from "emdash";
import {
	changedUrls,
	INDEXNOW_ENDPOINTS,
	INDEXNOW_RETRY_MINUTES,
	indexNowBody,
	indexNowEndpoint,
	isFinalRefusal,
} from "../lib/indexnow";
import { blogStructuredData } from "../lib/structured-data";

/** One set of changed pages on its way to IndexNow. `attempt` counts from 0; `id` ties its retries together. */
type Announcement = { id: string; urls: string[]; attempt: number };

const TASK_PREFIX = "indexnow-";
const REQUEST_TIMEOUT_MS = 5_000;
// Above the request's own limit, so a slow answer ends as "unreachable" here and not as a hook EmDash cut off.
const HOOK_TIMEOUT_MS = 15_000;

/**
 * Books the retry before sending, so it is still there if the Worker stops halfway. Each try has a task name of its own:
 * EmDash deletes a one-shot task once it has run, which would take a retry booked under the same name with it.
 */
async function bookRetry({ id, urls, attempt }: Announcement, ctx: PluginContext) {
	const minutes = INDEXNOW_RETRY_MINUTES[attempt];
	if (minutes === undefined || !ctx.cron) return null;
	const task = `${TASK_PREFIX}${id}-${attempt + 1}`;
	const at = new Date(Date.now() + minutes * 60_000).toISOString();
	try {
		await ctx.cron.schedule(task, { schedule: at, data: { id, urls, attempt: attempt + 1 } });
		return { task, at };
	} catch (error) {
		ctx.log.error("IndexNow retry not booked", { urls, error: String(error) });
		return null;
	}
}

async function cancelRetry(task: string, ctx: PluginContext) {
	try {
		await ctx.cron?.cancel(task);
	} catch (error) {
		// It will be announced once more, which does no harm.
		ctx.log.warn("IndexNow retry not cancelled", { task, error: String(error) });
	}
}

async function send(announcement: Announcement, ctx: PluginContext) {
	if (import.meta.env.DEV || !ctx.http) return;
	const { urls, attempt } = announcement;
	const endpoint = indexNowEndpoint(attempt);
	const retry = await bookRetry(announcement, ctx);
	const about = { urls, endpoint, attempt: attempt + 1 };
	try {
		const response = await ctx.http.fetch(endpoint, {
			method: "POST",
			headers: { "content-type": "application/json; charset=utf-8" },
			body: JSON.stringify(indexNowBody(urls)),
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		// 200 and 202 both mean accepted (202: the key is still being checked).
		if (response.ok) {
			ctx.log.info("IndexNow accepted", { ...about, status: response.status });
			if (retry) await cancelRetry(retry.task, ctx);
			return;
		}
		const refusal = { ...about, status: response.status, body: await response.text() };
		if (isFinalRefusal(response.status)) {
			ctx.log.error("IndexNow refused for good", refusal);
			if (retry) await cancelRetry(retry.task, ctx);
			return;
		}
		ctx.log.warn("IndexNow refused", { ...refusal, retryAt: retry?.at ?? null });
	} catch (error) {
		ctx.log.warn("IndexNow unreachable", { ...about, error: String(error), retryAt: retry?.at ?? null });
	}
	if (!retry) ctx.log.error("IndexNow not told", about);
}

async function announce(content: Record<string, unknown>, collection: string, ctx: PluginContext) {
	if (collection !== "posts") return;
	const urls = changedUrls(content);
	if (urls.length > 0) await send({ id: crypto.randomUUID(), urls, attempt: 0 }, ctx);
}

async function sendAgain(task: string, data: Record<string, unknown> | undefined, ctx: PluginContext) {
	if (!task.startsWith(TASK_PREFIX)) return;
	// EmDash keeps a task's data as JSON and hands it back untyped; `bookRetry` wrote it.
	const { id, urls, attempt } = data as Announcement;
	await send({ id, urls, attempt }, ctx);
}

export function createPlugin(): ResolvedPlugin {
	return definePlugin({
		id: "rezumi-seo",
		version: "1.0.0",
		// Each hook needs its own capability: without `content:read`, EmDash leaves the publish hooks out and only logs it.
		capabilities: ["content:read", "network:request"],
		allowedHosts: INDEXNOW_ENDPOINTS.map((endpoint) => new URL(endpoint).hostname),
		hooks: {
			"page:metadata": (event) => ({
				kind: "jsonld",
				id: "primary",
				graph: blogStructuredData(event.page, event.page.siteName ?? "Rezumi Blog"),
			}),
			"content:afterPublish": {
				timeout: HOOK_TIMEOUT_MS,
				handler: (event, ctx) => announce(event.content, event.collection, ctx),
			},
			"content:afterUnpublish": {
				timeout: HOOK_TIMEOUT_MS,
				handler: (event, ctx) => announce(event.content, event.collection, ctx),
			},
			cron: { timeout: HOOK_TIMEOUT_MS, handler: (event, ctx) => sendAgain(event.name, event.data, ctx) },
		},
	});
}
