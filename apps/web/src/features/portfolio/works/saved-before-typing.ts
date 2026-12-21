import { useRef } from "react";
import { lastSavedData } from "../editor/store";

/**
 * The data as last saved when typing in a field began, until the field is left. A pause in typing saves, so the last
 * saved data itself would count every half-typed title or address as one that was used, and push the address people
 * did share out of the work's old addresses.
 */
export function useSavedBeforeTyping() {
	const saved = useRef<ReturnType<typeof lastSavedData>>(null);
	return {
		savedBeforeTyping: () => (saved.current ??= lastSavedData()),
		endTyping: () => {
			saved.current = null;
		},
	};
}
