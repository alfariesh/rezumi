import { useLingui } from "@lingui/react/macro";
import { View } from "react-native";
import { Icon, Text } from "@/ui";

/** Under the status bar above every tab while offline: what is kept on the device and synced later (src/draft, profile/store.ts). */
export function OfflineStrip() {
	const { t } = useLingui();
	return (
		<View
			accessibilityRole="alert"
			accessibilityLiveRegion="polite"
			className="flex-row items-center gap-2 bg-accent-soft px-4 py-2"
		>
			<Icon name="cloud-slash" size={16} tone="accent-soft-foreground" />
			<Text size="xs" className="flex-1 text-accent-soft-foreground">
				{t`You're offline. Resume, letter and Profile edits stay on this device and sync when you reconnect.`}
			</Text>
		</View>
	);
}
