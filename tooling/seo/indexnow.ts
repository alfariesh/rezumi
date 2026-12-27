/**
 * Tells search engines that take IndexNow (Bing, Yandex, Seznam, Naver…) which marketing pages changed in this deploy,
 * so they recrawl those instead of waiting for their next visit. Cloudflare's Crawler Hints can't do it for us: these
 * pages come from the Worker, never from Cloudflare's cache, which is what Crawler Hints watches.
 *
 *   tsx seo/indexnow.ts --changed <changed.txt> [--site https://rezumi.app] [--dry-run]
 *
 * `--changed` is `seo/page-dates.ts`'s list of paths. It is emptied once IndexNow accepts them; after a failure it keeps
 * them, so the next deploy sends them again. Only the ones the site's live sitemaps list are sent (a page that isn't
 * indexed shouldn't be announced). The key is public by design: search engines read it back from
 * `<site>/<key>.txt` (apps/web/public) to check the request comes from the site.
 */
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export const INDEXNOW_KEY = "a3d5cb3ad4e725d124750090a43281b5";
const ENDPOINT = "https://api.indexnow.org/indexnow";
// The protocol's limit per request.
const BATCH = 10_000;

const locations = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1] ?? "");

/**
 * The sitemaps of the site's own pages, from the sitemap index, so a new one is followed without a change here. Members'
 * resumes and portfolios are left out: this build doesn't date them, and their lists can be long.
 */
export const ownSitemaps = (indexXml: string) =>
	locations(indexXml).filter((url) => !/\/sitemaps\/(?:resumes|portfolios)-\d+\.xml$/.test(url));

/** The changed pages to announce: those of `changed` (paths) that a sitemap lists, as full addresses. */
export function urlsToSubmit(changed: readonly string[], sitemaps: readonly string[], site: string) {
	const listed = new Set(sitemaps.flatMap(locations));
	return [...new Set(changed.map((path) => `${site}${path}`))].filter((url) => listed.has(url));
}

export function indexNowBody(urls: readonly string[], site: string) {
	const host = new URL(site).host;
	return { host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList: urls };
}

async function readSitemap(url: string) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} answered ${response.status}.`);
	return response.text();
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
	const { values } = parseArgs({
		options: {
			changed: { type: "string" },
			site: { type: "string", default: "https://rezumi.app" },
			"dry-run": { type: "boolean", default: false },
		},
	});
	if (!values.changed) throw new Error("Pass --changed <file>: the paths seo/page-dates.ts listed.");
	const site = values.site.replace(/\/+$/, "");
	const changed = (await readFile(values.changed, "utf8")).split("\n").filter(Boolean);
	if (!changed.length) {
		console.log("No page changed: nothing to send to IndexNow.");
		process.exit(0);
	}

	const key = await fetch(`${site}/${INDEXNOW_KEY}.txt`);
	if (!key.ok || (await key.text()).trim() !== INDEXNOW_KEY)
		throw new Error(`${site}/${INDEXNOW_KEY}.txt doesn't serve the key: IndexNow would reject the request.`);
	const sitemapUrls = ownSitemaps(await readSitemap(`${site}/sitemap.xml`));
	if (!sitemapUrls.length) throw new Error(`${site}/sitemap.xml lists no sitemap of the site's own pages.`);
	const urls = urlsToSubmit(changed, await Promise.all(sitemapUrls.map(readSitemap)), site);

	for (let start = 0; start < urls.length; start += BATCH) {
		const batch = urls.slice(start, start + BATCH);
		if (values["dry-run"]) {
			console.log(`Would send ${batch.length} pages:\n${batch.join("\n")}`);
			continue;
		}
		const response = await fetch(ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify(indexNowBody(batch, site)),
		});
		// 200 and 202 mean accepted; 202 while the key is still being checked.
		if (response.status !== 200 && response.status !== 202)
			throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
		console.log(`IndexNow accepted ${batch.length} pages (${response.status}).`);
	}
	if (!urls.length) console.log(`${changed.length} pages changed, none of them in a sitemap.`);
	if (!values["dry-run"]) await writeFile(values.changed, "");
}
