// Portfolio edits surviving the app being closed: kept while unsaved, back on the next open, and never over a version
// saved elsewhere meanwhile. The editor's engine is the real one; the API is replaced.
import type { Portfolio } from "../queries";
import { act, screen, waitFor } from "@testing-library/react-native";
import { ORPCError } from "@orpc/client";
import Storage from "expo-sqlite/kv-store";
import { AppState, Text } from "react-native";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { EditorProvider, useEditor } from "./store";
import { renderScreen } from "@/test/render-screen";

const mockUpdate = jest.fn();
const mockGet = jest.fn();
jest.mock("@/api/client", () => ({
	client: {
		portfolio: {
			get: (...args: unknown[]) => mockGet(...args),
			update: (...args: unknown[]) => mockUpdate(...args),
		},
	},
	orpc: { portfolio: { get: { queryOptions: () => ({ queryKey: ["portfolio"] }) } } },
}));
jest.mock("@/auth/session", () => ({ getAccountScope: () => "ayu" }));

const KEY = "rezumi:portfolio-pending:ayu:edits";
const portfolio = (greeting: string, version: number) => {
	const data = parsePortfolioData({});
	data.hero.greeting = greeting;
	return { id: "p1", data, updatedAt: new Date(version) } as Portfolio;
};

let editor: ReturnType<typeof useEditor>;
function Probe() {
	const current = useEditor();
	const greeting = current.store((state) => state.portfolio?.data.hero.greeting);
	return (
		<Text
			ref={() => {
				editor = current;
			}}
		>
			{greeting}
		</Text>
	);
}
const open = (saved: Portfolio) =>
	renderScreen(
		<EditorProvider portfolio={saved} scope="ayu">
			<Probe />
		</EditorProvider>,
	);
const type = (greeting: string) =>
	act(() =>
		editor.store.getState().edit((draft) => {
			draft.hero.greeting = greeting;
		}),
	);
/** The system suspends the app, then closes it: nothing unmounts, so only what was written stays. */
const closedInBackground = async () => {
	const listeners = jest.mocked(AppState.addEventListener).mock.calls;
	await act(() => {
		for (const [event, listener] of listeners) if (event === "change") listener("background");
	});
	return Storage.getItemSync(KEY);
};

beforeEach(() => {
	jest.spyOn(AppState, "addEventListener").mockClear();
	Storage.removeItemSync(KEY);
	mockUpdate.mockReset().mockRejectedValue(new TypeError("offline"));
	mockGet.mockReset();
});

it("brings unsaved edits back and sends them on the version they were made on", async () => {
	const { unmount } = await open(portfolio("Hello", 1));
	await type("Hello from the train");
	const kept = await closedInBackground();
	await unmount();
	Storage.setItemSync(KEY, kept ?? "");

	mockUpdate.mockResolvedValue({ ...portfolio("Hello from the train", 2) });
	await open(portfolio("Hello", 1));
	expect(screen.getByText("Hello from the train")).toBeOnTheScreen();
	await act(() => editor.store.getState().flush());
	expect(mockUpdate).toHaveBeenLastCalledWith(
		expect.objectContaining({ expectedUpdatedAt: new Date(1) }),
		expect.anything(),
	);
	await waitFor(() => expect(Storage.getItemSync(KEY)).toBeNull());
});

it("asks which version to keep when the portfolio changed elsewhere meanwhile", async () => {
	const { unmount } = await open(portfolio("Hello", 1));
	await type("Typed on the phone");
	const kept = await closedInBackground();
	await unmount();
	Storage.setItemSync(KEY, kept ?? "");

	const elsewhere = portfolio("Typed on the web", 5);
	mockUpdate.mockRejectedValue(new ORPCError("PORTFOLIO_VERSION_CONFLICT", { status: 409, defined: true }));
	mockGet.mockResolvedValue({ enabled: true, portfolio: elsewhere });
	await open(elsewhere);
	await act(() => editor.store.getState().flush());
	expect(editor.store.getState().status).toBe("conflict");
	expect(editor.store.getState().portfolio?.data.hero.greeting).toBe("Typed on the phone");
	expect(editor.store.getState().conflict?.server?.data.hero.greeting).toBe("Typed on the web");
});

it("forgets edits the person left behind", async () => {
	const { unmount } = await open(portfolio("Hello", 1));
	await type("Never mind");
	await closedInBackground();
	await unmount();
	expect(Storage.getItemSync(KEY)).toBeNull();
});
