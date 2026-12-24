/**
 * The blog's own EmDash plugin (registered in astro.config.ts). It runs in the Worker with the rest of the site:
 *
 * - `page:metadata` replaces EmDash's default JSON-LD with the blog's (src/lib/structured-data.ts). Plugin
 *   contributions win over EmDash's base ones for the same id (`primary`), so the default is not printed twice.
 * - `content:afterPublish` / `content:afterUnpublish` announce the changed pages to IndexNow (src/lib/indexnow.ts).
 *   EmDash runs these hooks after the response, also for scheduled publishes. Never from `astro dev`, so local
 *   publishing never pings search engines about the live site.
 */
import type { PluginContext, ResolvedPlugin } from "emdash";
import { definePlugin } from "emdash";
import { changedUrls, INDEXNOW_ENDPOINT, indexNowBody } from "../lib/indexnow";
import { blogStructuredData } from "../lib/structured-data";

async function announce(content: Record<string, unknown>, collection: string, ctx: PluginContext) {
	if (collection !== "posts" || import.meta.env.DEV || !ctx.http) return;
	const urls = changedUrls(content);
	if (urls.length === 0) return;
	try {
		const response = await ctx.http.fetch(INDEXNOW_ENDPOINT, {
			method: "POST",
			headers: { "content-type": "application/json; charset=utf-8" },
			body: JSON.stringify(indexNowBody(urls)),
		});
		// 200 and 202 both mean accepted (202: the key is still being checked).
		if (response.ok) ctx.log.info("IndexNow accepted", { urls, status: response.status });
		else ctx.log.warn("IndexNow refused", { urls, status: response.status, body: await response.text() });
	} catch (error) {
		ctx.log.warn("IndexNow unreachable", { urls, error: String(error) });
	}
}

export function createPlugin(): ResolvedPlugin {
	return definePlugin({
		id: "rezumi-seo",
		version: "1.0.0",
		// Each hook needs its own capability: without `content:read`, EmDash leaves the publish hooks out and only logs it.
		capabilities: ["content:read", "network:request"],
		allowedHosts: ["api.indexnow.org"],
		hooks: {
			"page:metadata": (event) => ({
				kind: "jsonld",
				id: "primary",
				graph: blogStructuredData(event.page, event.page.siteName ?? "Rezumi Blog"),
			}),
			"content:afterPublish": (event, ctx) => announce(event.content, event.collection, ctx),
			"content:afterUnpublish": (event, ctx) => announce(event.content, event.collection, ctx),
		},
	});
}
