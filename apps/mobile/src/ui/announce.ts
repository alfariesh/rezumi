// Saying something out loud to screen readers when it appears or changes. React Native's live regions work on Android
// only, and HeroUI's alerts and field errors aren't announced on either platform.
import type { ReactNode } from "react";
import { Children, isValidElement, useEffect, useRef } from "react";
import { AccessibilityInfo } from "react-native";

/** The words in what a component was given to show, in reading order. */
export function textOf(node: ReactNode): string {
	return Children.toArray(node)
		.map((child) => {
			if (typeof child === "string" || typeof child === "number") return String(child);
			return isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : "";
		})
		.join(" ")
		.replace(/\s+/g, " ")
		.trim();
}

/** Announces `text` when it appears (unless `onlyChanges`) and each time it changes; null or empty says nothing. */
export function useAnnounce(text: string | null, { onlyChanges = false } = {}) {
	const said = useRef<string | null>(onlyChanges ? text : null);
	useEffect(() => {
		if (text && text !== said.current) AccessibilityInfo.announceForAccessibility(text);
		said.current = text;
	}, [text]);
}
