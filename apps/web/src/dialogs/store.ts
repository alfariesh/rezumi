import type { DialogData, DialogProps, DialogSchema, DialogType } from "./schemas";
import { create } from "zustand/react";

export type { DialogProps };

interface DialogStoreState {
	open: boolean;
	/** The open dialog, or the last one: it stays after closing, and the overlay unmounts it once its exit has finished. */
	activeDialog: DialogSchema | null;
	/** Changes on every open, so a dialog opened again right after closing starts fresh. */
	openCount: number;
	onBeforeClose: (() => boolean | Promise<boolean>) | null;
}

interface DialogStoreActions {
	onOpenChange: (open: boolean, eventDetails?: { cancel?: () => void }) => void;
	openDialog: <T extends DialogType>(type: T, data: DialogData<T>) => void;
	closeDialog: () => void;
	setOnBeforeClose: (handler: (() => boolean | Promise<boolean>) | null) => void;
}

type DialogStore = DialogStoreState & DialogStoreActions;

export const useDialogStore = create<DialogStore>((set) => ({
	open: false,
	activeDialog: null,
	openCount: 0,
	onBeforeClose: null,
	onOpenChange: (open, eventDetails) => {
		if (open) return set({ open: true });

		const { onBeforeClose } = useDialogStore.getState();
		if (!onBeforeClose) return useDialogStore.getState().closeDialog();

		void Promise.resolve(onBeforeClose()).then((canClose) => {
			if (canClose) return useDialogStore.getState().closeDialog();
			eventDetails?.cancel?.();
		});
	},
	openDialog: (type, data) =>
		set((state) => ({
			open: true,
			activeDialog: { type, data } as DialogSchema,
			openCount: state.openCount + 1,
			onBeforeClose: null,
		})),
	// Never clear activeDialog here, on a timer or not. Removing the dialog mid-exit cancels its animation, React Aria
	// then waits for that exit forever, and the invisible backdrop keeps taking every click on the page.
	closeDialog: () => set({ open: false }),
	setOnBeforeClose: (handler) => set({ onBeforeClose: handler }),
}));
