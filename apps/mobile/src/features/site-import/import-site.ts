// Importing a person's own website: the import streams its progress and ends with a Profile draft and work drafts;
// saving the chosen works streams the pictures it copies. Shared by onboarding, Profile → Bring what you have and the
// portfolio editor. Consent and the credit cost are asked by the API client (src/api/ai-consent.ts).
import type { SiteImportProgress, SiteWorksDone, SiteWorksProgress } from "@rezumi/portfolio/site-import";
import type { WebsiteImportResult } from "@rezumi/schema/profile/website-import";
import Storage from "expo-sqlite/kv-store";
import { readImportEvents } from "@rezumi/portfolio/site-import";
import { streamClient } from "@/api/client";

// The account's last finished import on this device, so an app closed during the review, or a second try at the same
// address, picks its result up instead of paying (or spending the free import) again. The server keeps results a day.
// Sign-out removes it (`scopedStoragePrefixes` in src/auth/session.ts).
const lastImportKey = (scope: string) => `rezumi:website-import:${scope}:last`;

function lastImport(scope: string, url: string): string | null {
	try {
		const kept = JSON.parse(Storage.getItemSync(lastImportKey(scope)) ?? "null") as {
			url?: unknown;
			runId?: unknown;
		} | null;
		return kept && kept.url === url && typeof kept.runId === "string" ? kept.runId : null;
	} catch {
		return null;
	}
}

function rememberImport(scope: string, url: string, runId: string) {
	try {
		Storage.setItemSync(lastImportKey(scope), JSON.stringify({ url, runId }));
	} catch {
		// Without storage a second try imports again: nothing else depends on it.
	}
}

/** The finished import of `url` made on this device, while the server still keeps it. */
export async function keptImport(url: string, scope: string, signal: AbortSignal): Promise<WebsiteImportResult | null> {
	const runId = lastImport(scope, url);
	if (!runId) return null;
	try {
		return await streamClient.profile.sources.websiteImportResult({ runId }, { signal, context: { scope } });
	} catch (error) {
		if (signal.aborted) throw error;
		return null;
	}
}

/** Imports the site at `url`, reporting each step. A finished import of the same address is used again. */
export async function importSite(
	url: string,
	scope: string,
	onProgress: (progress: SiteImportProgress) => void,
	signal: AbortSignal,
): Promise<WebsiteImportResult> {
	const kept = await keptImport(url, scope, signal);
	if (kept) return kept;
	const events = await streamClient.profile.sources.websiteImport({ url, own: true }, { signal, context: { scope } });
	const { result } = await readImportEvents(events, onProgress);
	rememberImport(scope, url, result.runId);
	return result;
}

/** Saves the chosen works of an import to the portfolio, reporting the pictures it copies. */
export async function saveSiteWorks(
	runId: string,
	workIds: string[],
	scope: string,
	onProgress: (progress: SiteWorksProgress) => void,
): Promise<SiteWorksDone> {
	const events = await streamClient.portfolio.importSiteWorks({ runId, workIds }, { context: { scope } });
	return readImportEvents(events, onProgress);
}
