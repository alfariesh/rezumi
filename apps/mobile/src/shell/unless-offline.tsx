// A loading state that can end: offline, with nothing kept on the device, a read waits for the connection, so the
// skeleton would never turn into content. It says so instead, and the content comes by itself once back online.
import type { ReactNode } from "react";
import { useLingui } from "@lingui/react/macro";
import { useOnline } from "@/api/online";
import { EmptyState } from "@/ui";

type UnlessOfflineProps = { kind?: "page" | "inline"; children: ReactNode };

export function UnlessOffline({ kind = "page", children }: UnlessOfflineProps) {
	const { t } = useLingui();
	if (useOnline()) return children;
	return (
		<EmptyState
			kind={kind}
			icon="cloud-slash"
			title={t`You're offline`}
			description={t`This shows here once you're back online.`}
		/>
	);
}
