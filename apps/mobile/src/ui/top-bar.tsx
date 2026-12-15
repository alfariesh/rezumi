// The bar at the top of a screen that has no native stack header: an optional back button (or another leading control,
// like the phone drawer's avatar), the page title and up to three actions. Sections build their bar on this one.
import type { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconButton } from "./button";
import { Typography } from "./text";
import { space } from "./tokens";

export type TopBarProps = {
	title: string;
	/** Shows a back button labelled with this text (translated by the caller). */
	back?: { label: string; onPress: () => void } | undefined;
	/** A control at the start when there is no back button (the phone drawer's avatar). */
	leading?: ReactNode;
	/** Icon buttons at the end. */
	actions?: ReactNode;
	/** The page title at 30 pt under the bar row (top-level screens); otherwise a 16 pt title in the row. */
	large?: boolean | undefined;
	/** Pads the status bar inset; off when a native header or sheet already does. */
	safeTop?: boolean | undefined;
};

export function TopBar({ title, back, leading, actions, large = false, safeTop = true }: TopBarProps) {
	const insets = useSafeAreaInsets();
	return (
		<View
			className="bg-background pb-2"
			// The side insets are a landscape notch; frames that pad them report 0 here.
			style={{
				paddingTop: safeTop ? insets.top : 0,
				paddingLeft: insets.left + space[4],
				paddingRight: insets.right + space[4],
			}}
		>
			<View className="min-h-11 flex-row items-center gap-2">
				{back ? <IconButton icon="arrow-left" label={back.label} onPress={back.onPress} className="-ms-2" /> : leading}
				<View className="flex-1">
					{large ? null : (
						<Typography.Heading type="h6" numberOfLines={1}>
							{title}
						</Typography.Heading>
					)}
				</View>
				{actions ? <View className="flex-row items-center gap-1">{actions}</View> : null}
			</View>
			{large ? (
				<Typography.Heading type="h2" numberOfLines={2} className="mt-1">
					{title}
				</Typography.Heading>
			) : null}
		</View>
	);
}
