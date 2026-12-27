import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { useDialogStore } from "./store";

describe("useDialogStore", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		// Reset store state between tests
		useDialogStore.setState({ open: false, activeDialog: null, onBeforeClose: null });
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	describe("closeDialog", () => {
		it("keeps the closing dialog, however long its exit takes", () => {
			useDialogStore.getState().openDialog("auth.change-password", undefined);
			useDialogStore.getState().closeDialog();
			vi.advanceTimersByTime(60_000);

			expect(useDialogStore.getState()).toMatchObject({ open: false, activeDialog: { type: "auth.change-password" } });
		});

		it("leaves a dialog opened during the exit alone", () => {
			useDialogStore.getState().openDialog("auth.change-password", undefined);
			useDialogStore.getState().closeDialog();
			vi.advanceTimersByTime(100);

			useDialogStore.getState().openDialog("document.new", undefined);
			const onBeforeClose = () => false;
			useDialogStore.getState().setOnBeforeClose(onBeforeClose);
			vi.advanceTimersByTime(60_000);

			expect(useDialogStore.getState()).toMatchObject({
				open: true,
				activeDialog: { type: "document.new" },
				onBeforeClose,
			});
		});
	});

	describe("onOpenChange", () => {
		it("calls cancel when onBeforeClose returns false", async () => {
			const handler = vi.fn().mockResolvedValue(false);
			const cancel = vi.fn();
			useDialogStore.setState({
				open: true,
				activeDialog: { type: "auth.change-password", data: undefined },
				onBeforeClose: handler,
			});

			useDialogStore.getState().onOpenChange(false, { cancel });
			await vi.waitFor(() => expect(cancel).toHaveBeenCalled());
		});
	});
});
