import type { TrueSheetProps } from "@lodev09/react-native-true-sheet";
import { act, fireEvent, screen } from "@testing-library/react-native";
import { DraftConflictSheet } from "./conflict-sheet";
import { renderScreen } from "@/test/render-screen";

jest.mock("./runtime", () => ({ useLetterStore: jest.fn(), useResumeStore: jest.fn() }));

const mockSheet: { props: TrueSheetProps | undefined } = { props: undefined };

// The native sheet as it draws while presented: its header, content and footer.
jest.mock("@lodev09/react-native-true-sheet", () => {
	const { createElement, forwardRef, isValidElement, useEffect, useImperativeHandle, useState } = require("react");
	const { View } = require("react-native");
	const TrueSheet = forwardRef((props: TrueSheetProps, ref: unknown) => {
		const [shown, setShown] = useState(false);
		useEffect(() => {
			mockSheet.props = props;
		});
		useImperativeHandle(ref, () => ({
			present: async () => setShown(true),
			dismiss: async () => setShown(false),
		}));
		return shown ? createElement(View, null, isValidElement(props.header) ? props.header : null, props.children) : null;
	});
	return { TrueSheet };
});

const onResolve = jest.fn<Promise<void>, [string]>();

type Options = { kind?: "resume" | "letter"; locked?: boolean };

const show = ({ kind = "resume", locked = false }: Options = {}) =>
	renderScreen(<DraftConflictSheet open kind={kind} name="Product designer" locked={locked} onResolve={onResolve} />);

const button = (name: string) => screen.getByRole("button", { name });

describe("DraftConflictSheet", () => {
	beforeEach(() => onResolve.mockReset().mockResolvedValue(undefined));

	it("names the document and cannot be closed without a choice", async () => {
		await show();

		expect(screen.getByText("This resume changed elsewhere")).toBeOnTheScreen();
		expect(screen.getByText(/Changes to “Product designer” were saved on another device/)).toBeOnTheScreen();
		expect(mockSheet.props?.dismissible).toBe(false);
		await act(async () => mockSheet.props?.onDismissAttempt?.({} as never));
		expect(onResolve).not.toHaveBeenCalled();
	});

	it("keeps mine or keeps both straight away", async () => {
		await show({ kind: "letter" });
		expect(screen.getByText("This letter changed elsewhere")).toBeOnTheScreen();

		await fireEvent.press(button("Keep mine"));
		expect(onResolve).toHaveBeenLastCalledWith("keep-mine");
		await fireEvent.press(button("Keep both"));
		expect(onResolve).toHaveBeenLastCalledWith("keep-both");
	});

	it("asks before dropping the edits on this device", async () => {
		await show();

		await fireEvent.press(button("Use theirs"));
		expect(screen.getByText("Discard your offline edits?")).toBeOnTheScreen();
		expect(onResolve).not.toHaveBeenCalled();

		await fireEvent.press(button("Keep my changes"));
		expect(onResolve).not.toHaveBeenCalled();
	});

	it("says so when a choice fails, and lets the person try again", async () => {
		onResolve.mockRejectedValueOnce(new Error("offline"));
		await show();

		await fireEvent.press(button("Keep mine"));
		expect(await screen.findByText(/Couldn't save your changes/)).toBeOnTheScreen();

		await fireEvent.press(button("Keep mine"));
		expect(onResolve).toHaveBeenCalledTimes(2);
		expect(screen.queryByText(/Couldn't save your changes/)).toBeNull();
	});

	it("does not write over a locked document, but still keeps both", async () => {
		await show({ locked: true });

		expect(button("Keep mine")).toBeDisabled();
		await fireEvent.press(button("Keep both"));
		expect(onResolve).toHaveBeenCalledWith("keep-both");
	});
});
