import type { SiteWorksDone, SiteWorksProgress } from "@rezumi/portfolio/site-import";
import type { WebsiteImportResult } from "@rezumi/schema/profile/website-import";
import type { ProjectItem } from "@rezumi/schema/resume/data";
import { t } from "@lingui/core/macro";
import { ORPCError } from "@orpc/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { initialDraftChoice, siteWorksRoom, toggleDraft } from "@rezumi/portfolio/site-import";
import { saveSiteWorks } from "./import-site";
import { orpc } from "@/api/client";
import { usePlan } from "@/features/billing/plan";
import { siteWorksNote } from "@/features/onboarding/messages";
import { showToast } from "@/ui";

/** Why the works weren't saved. The codes are `portfolio.importSiteWorks`'s own; a plan limit explains itself. */
function saveFailure(error: unknown): string {
	if (error instanceof ORPCError) {
		if (error.code === "PORTFOLIO_IMPORT_GONE")
			return t`This website import isn't kept anymore. Import your website again to add its works.`;
		return t`Couldn't save your works. Try again from your portfolio.`;
	}
	return t`Couldn't save your works. Check your connection, then try again from your portfolio.`;
}

/**
 * An import's works from review to the portfolio: which are ticked (within the plan's room, without those the portfolio
 * has), then saving them with the pictures' progress. Saving also adds their Profile projects, so both are read again.
 */
export function useSiteWorks(
	result: WebsiteImportResult | null,
	projects: readonly Pick<ProjectItem, "id" | "name" | "website">[],
	scope: string | null,
) {
	const queryClient = useQueryClient();
	const plan = usePlan();
	const account = useQuery({ ...orpc.portfolio.get.queryOptions(), enabled: result !== null });
	const works = result?.works ?? [];
	const room = siteWorksRoom(account.data, plan, works, projects);
	const [picked, setPicked] = useState<{ runId: string; chosen: Set<string> } | null>(null);
	const [progress, setProgress] = useState<SiteWorksProgress | null>(null);
	// A new import starts over: every new work the portfolio has room for.
	const chosen =
		picked && picked.runId === result?.runId ? picked.chosen : initialDraftChoice(works, room.imported, room.room);

	/** Saves the ticked works; resolves with what happened, or null when nothing was saved (and says why). */
	const save = async (): Promise<SiteWorksDone | null> => {
		const ids = works.filter((work) => chosen.has(work.id)).map((work) => work.id);
		if (!result || !scope || ids.length === 0) return null;
		setProgress({ type: "saving" });
		try {
			const done = await saveSiteWorks(result.runId, ids, scope, setProgress);
			const note = siteWorksNote(done);
			if (note) showToast({ title: note });
			return done;
		} catch (error) {
			showToast({ title: saveFailure(error), variant: "danger" });
			return null;
		} finally {
			setProgress(null);
			void queryClient.invalidateQueries({ queryKey: orpc.portfolio.key() });
			void queryClient.invalidateQueries({ queryKey: orpc.profile.get.key() });
		}
	};

	return {
		works,
		room,
		chosen,
		count: chosen.size,
		toggle: (id: string, selected: boolean) => {
			if (result) setPicked({ runId: result.runId, chosen: toggleDraft(chosen, id, selected, room) });
		},
		/** Saving's progress, while it runs. */
		progress,
		save,
	};
}

export type SiteWorks = ReturnType<typeof useSiteWorks>;
