import type { SiteImportProgress, SiteWorksDone, SiteWorksProgress } from "@rezumi/portfolio/site-import";
import type { WebsiteImportResult, WorkDraft } from "@rezumi/schema/profile/website-import";
import type { ProjectItem } from "@rezumi/schema/resume/data";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { initialDraftChoice, readImportEvents, siteWorksRoom, toggleDraft } from "@rezumi/portfolio/site-import";
import { usePlan } from "@/features/billing/plan";
import { orpc, streamClient } from "@/libs/orpc/client";

/**
 * Importing a person's own website (`.agents/docs/plans/impor-website`): the import streams its progress and ends with
 * a Profile draft and work drafts; saving the chosen works streams the pictures it copies. Shared by onboarding, the
 * Profile's fill dialog and the portfolio editor's "Import from your website".
 */

export type { SiteImportProgress, SiteWorksDone, SiteWorksProgress };

type AiFields = { aiSource?: "rezumi" | "own"; idempotencyKey?: string };

// This tab's last import, so a reload or a second try at the same address picks its result up instead of paying (or
// spending the free import) again. The server keeps results a day and only for their own account.
const LAST_IMPORT_KEY = "rezumi.website-import";

function lastImport(url: string): string | null {
	try {
		const stored = JSON.parse(sessionStorage.getItem(LAST_IMPORT_KEY) ?? "null") as { url?: unknown; runId?: unknown };
		return stored && stored.url === url && typeof stored.runId === "string" ? stored.runId : null;
	} catch {
		return null;
	}
}

function rememberImport(url: string, runId: string) {
	try {
		sessionStorage.setItem(LAST_IMPORT_KEY, JSON.stringify({ url, runId }));
	} catch {
		// Without storage a reload imports again: nothing else depends on it.
	}
}

/**
 * Imports the site at `url`, reporting each step, and resolves with its result. This tab's finished import of the
 * same address is used again while the server still keeps it.
 */
export async function importSite(
	url: string,
	ai: AiFields,
	onProgress: (progress: SiteImportProgress) => void,
	signal: AbortSignal,
): Promise<WebsiteImportResult> {
	const kept = lastImport(url);
	if (kept) {
		const result = await streamClient.profile.sources
			.websiteImportResult({ runId: kept }, { signal })
			.catch((error: unknown) => {
				if (signal.aborted) throw error;
				return null;
			});
		if (result) return result;
	}

	onProgress({ type: "reading" });
	const events = await streamClient.profile.sources.websiteImport({ url, own: true, ...ai }, { signal });
	const { result } = await readImportEvents(events, onProgress);
	rememberImport(url, result.runId);
	return result;
}

/** Saves the chosen works of an import to the portfolio, reporting the pictures it copies, and resolves with what it did. */
export async function saveSiteWorks(
	runId: string,
	workIds: string[],
	onProgress: (progress: SiteWorksProgress) => void,
	signal?: AbortSignal,
): Promise<SiteWorksDone> {
	const events = await streamClient.portfolio.importSiteWorks({ runId, workIds }, signal ? { signal } : {});
	return readImportEvents(events, onProgress);
}

/**
 * Whether portfolios are open to the account, how many more works it may hold and which drafts it already has, for
 * the review of an import's works. Until the portfolio's answer is in, the plan's limit stands in.
 */
export function useSiteWorksRoom(
	drafts: readonly WorkDraft[],
	projects: readonly Pick<ProjectItem, "id" | "name" | "website">[],
) {
	const plan = usePlan();
	const { data } = useQuery(orpc.portfolio.get.queryOptions());
	return siteWorksRoom(data, plan, drafts, projects);
}

/**
 * Which of an import's drafts are ticked: at first every new one the portfolio has room for; then what the person
 * picks, within the room. A new import starts over.
 */
export function useDraftChoice(
	result: Pick<WebsiteImportResult, "runId" | "works"> | null,
	imported: ReadonlySet<string>,
	room: number,
) {
	const [picked, setPicked] = useState<{ runId: string; chosen: Set<string> } | null>(null);
	const drafts = result?.works ?? [];
	const chosen = picked && picked.runId === result?.runId ? picked.chosen : initialDraftChoice(drafts, imported, room);
	return {
		chosen,
		toggle: (id: string, selected: boolean) => {
			if (result) setPicked({ runId: result.runId, chosen: toggleDraft(chosen, id, selected, { imported, room }) });
		},
		/** The chosen drafts' IDs, in the site's order. */
		ids: () => drafts.filter((draft) => chosen.has(draft.id)).map((draft) => draft.id),
	};
}
