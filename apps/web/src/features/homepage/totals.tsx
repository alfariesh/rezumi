import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useQuery } from "@tanstack/react-query";
import { orpc } from "@/libs/orpc/client";

// The statistics service caches the totals for six hours.
const statisticsStaleTime = 6 * 60 * 60 * 1000;
// A fresh install has a handful of users; a total that small reads as a joke, so it isn't shown.
const smallestTotalShown = 100;

/** The live community totals, shown once they are big enough to mean something. */
export function Totals() {
	const { i18n } = useLingui();
	const { data } = useQuery(orpc.statistics.getTotals.queryOptions({ staleTime: statisticsStaleTime }));
	const rows = [
		{ label: t`People using Rezumi`, value: data?.users },
		{ label: t`Resumes created`, value: data?.resumes },
	].filter((row): row is { label: string; value: number } => row.value != null && row.value >= smallestTotalShown);
	if (rows.length === 0) return null;

	return (
		<dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
			{rows.map((row) => (
				<div key={row.label} className="flex flex-col-reverse gap-1">
					<dt className="text-sm text-muted">{row.label}</dt>
					<dd className="text-4xl font-semibold tracking-tight tabular-nums">
						{i18n.number(row.value, { notation: "compact", maximumFractionDigits: 1 })}
					</dd>
				</div>
			))}
		</dl>
	);
}
