/**
 * Dates the marketing pages for the sitemap and lists the ones that changed, from the fingerprints the web build writes
 * (`apps/web/dist-prerender/seo/content.json`, see apps/web/vite.config.ts) and the previous deploy's record.
 *
 *   tsx seo/page-dates.ts --state <state.json> [--live <origin>] [--today YYYY-MM-DD] [--changed <changed.txt>]
 *
 * Reads `--state`, or, when the CI cache holding it expired, the copy the last deploy published (`--live`, see
 * {@link PUBLISHED_RECORD}); with neither, every page counts as changed. Writes the record back with this build's
 * fingerprints, publishes it in `apps/web/dist`, writes `apps/web/dist-prerender/seo/lastmod.json` (path → date the
 * server puts in the sitemap, apps/server/src/static/seo.ts) and, with `--changed`, the changed paths one per line for
 * IndexNow (`seo/indexnow.ts`). That file is kept with the record: paths a failed send left in it stay listed. Run
 * between the web build and `tooling/cloudflare/build.mjs`, which copies the prerendered pages into the Worker's assets.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export type PageState = Record<string, { fingerprint: string; lastmod: string }>;

/** Where a deploy publishes its record, under the site's root: page addresses, content hashes and dates. */
const PUBLISHED_RECORD = "seo/page-dates.json";

/** How a fingerprint was made (`main:0123…` → "main"); records from before fingerprints said so have none. */
const schemeOf = (fingerprint: string) => (fingerprint.includes(":") ? fingerprint.split(":", 1)[0] : "");

/**
 * This build's pages, each with the day its content last changed: the recorded day when the fingerprint matches the
 * previous deploy's, `today` otherwise. A fingerprint made another way than the recorded one can't tell whether the
 * page changed, so the page keeps its day. Pages gone from the build drop out.
 */
export function datePages(fingerprints: Record<string, string>, previous: PageState, today: string) {
	const state: PageState = {};
	const changed: string[] = [];
	for (const [path, fingerprint] of Object.entries(fingerprints)) {
		const before = previous[path];
		if (before && schemeOf(before.fingerprint) !== schemeOf(fingerprint))
			state[path] = { fingerprint, lastmod: before.lastmod };
		else if (before?.fingerprint === fingerprint) state[path] = before;
		else {
			state[path] = { fingerprint, lastmod: today };
			changed.push(path);
		}
	}
	const lastmod = Object.fromEntries(Object.entries(state).map(([path, { lastmod }]) => [path, lastmod]));
	return { state, lastmod, changed };
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
	try {
		return JSON.parse(await readFile(file, "utf8")) as T;
	} catch {
		return fallback;
	}
}

/** The record the last deploy published, or null when the site has none (its first deploy, a self-hosted copy). */
export async function readPublishedRecord(origin: string, request = fetch): Promise<PageState | null> {
	try {
		const response = await request(new URL(`/${PUBLISHED_RECORD}`, origin), { signal: AbortSignal.timeout(20_000) });
		if (!response.ok || !response.headers.get("content-type")?.includes("json")) return null;
		return (await response.json()) as PageState;
	} catch {
		return null;
	}
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
	const repo = resolve(import.meta.dirname, "../..");
	const { values } = parseArgs({
		options: {
			state: { type: "string" },
			live: { type: "string" },
			today: { type: "string", default: new Date().toISOString().slice(0, 10) },
			changed: { type: "string" },
		},
	});
	if (!values.state) throw new Error("Pass --state <file>: the previous deploy's record, written back here.");
	if (!/^\d{4}-\d{2}-\d{2}$/.test(values.today)) throw new Error(`--today must be YYYY-MM-DD, not "${values.today}".`);

	const seoDir = resolve(repo, "apps/web/dist-prerender/seo");
	const fingerprints = await readJson<Record<string, string> | null>(resolve(seoDir, "content.json"), null);
	if (!fingerprints) throw new Error("No apps/web/dist-prerender/seo/content.json: build the web app first.");
	const cached = await readJson<PageState | null>(values.state, null);
	const previous = cached ?? (values.live ? await readPublishedRecord(values.live) : null) ?? {};
	if (!cached) console.log(`No cached record; ${Object.keys(previous).length} pages read from the published one`);

	const { state, lastmod, changed } = datePages(fingerprints, previous, values.today);
	await writeFile(resolve(seoDir, "lastmod.json"), JSON.stringify(lastmod));
	await mkdir(dirname(resolve(values.state)), { recursive: true });
	await writeFile(values.state, JSON.stringify(state));
	const published = resolve(repo, "apps/web/dist", PUBLISHED_RECORD);
	await mkdir(dirname(published), { recursive: true });
	await writeFile(published, JSON.stringify(state));
	console.log(`${Object.keys(state).length} pages, ${changed.length} changed since the last deploy`);
	if (values.changed) {
		// What the last deploy couldn't send to IndexNow is sent again with this one's changes.
		const unsent = (await readFile(values.changed, "utf8").catch(() => "")).split("\n").filter(Boolean);
		const toSend = [...new Set([...unsent, ...changed])];
		await writeFile(values.changed, toSend.map((path) => `${path}\n`).join(""));
		if (unsent.length) console.log(`${unsent.length} pages left unsent by the last deploy, sent again`);
	}
}
