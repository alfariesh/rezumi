// Coach's open conversation and the message being typed, kept by the panel around it: turning the device can swap the
// sheet for the tablet panel (and back), which builds Coach again.
import { createContext, useContext } from "react";

type KeptMessage = { threadId: string | null; text: string };

export function createKeptMessage() {
	const empty: KeptMessage = { threadId: null, text: "" };
	let kept = empty;
	return {
		read: () => kept,
		keep: (patch: Partial<KeptMessage>) => {
			kept = { ...kept, ...patch };
		},
		clear: () => {
			kept = empty;
		},
	};
}

const KeptMessageContext = createContext<ReturnType<typeof createKeptMessage> | null>(null);

export const KeptMessageProvider = KeptMessageContext.Provider;
export const useKeptMessage = () => useContext(KeptMessageContext);
