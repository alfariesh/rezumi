import type { PortfolioSourceStatus } from "./context";
import { Trans } from "@lingui/react/macro";

/** Why nothing from the source shows here, and where to change that; nothing while it loads or once it's there. */
export function SourceMissing({ status }: { status: PortfolioSourceStatus }) {
	if (status === "ready" || status === "loading") return null;
	return (
		<p className="text-body-sm text-muted">
			{status === "trash" ? (
				<Trans>This portfolio's source resume is in Trash. Choose another source in Publish → Source.</Trans>
			) : status === "failed" ? (
				<Trans>Couldn't load this. Your saved data hasn't changed.</Trans>
			) : (
				<Trans>This portfolio has no source. Choose your Profile or a resume in Publish → Source.</Trans>
			)}
		</p>
	);
}
