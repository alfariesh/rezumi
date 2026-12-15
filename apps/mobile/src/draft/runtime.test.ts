// Opening a document without a connection: it says it failed (instead of loading forever), and opens by itself once the
// connection is back. The draft engine is the real one; the network and the API are replaced.
import { act } from "@testing-library/react-native";
import { defaultResumeData } from "@rezumi/schema/resume/default";
import { resume } from "./runtime";

const mockGetById = jest.fn();
let mockNetwork: ((state: { isConnected: boolean }) => void) | undefined;

jest.mock("@/api/client", () => ({
	client: { resume: { getById: (...args: unknown[]) => mockGetById(...args) } },
	streamClient: { resume: { updates: { subscribe: () => new Promise(() => {}) } } },
	orpc: { profile: { get: { key: () => ["profile"] } } },
}));
jest.mock("@/api/query-client", () => ({ queryClient: { invalidateQueries: jest.fn(), setQueryData: jest.fn() } }));
jest.mock("@/auth/session", () => ({ getAccountScope: () => "ayu" }));
jest.mock("expo-network", () => ({
	addNetworkStateListener: (listener: typeof mockNetwork) => {
		mockNetwork = listener;
		return { remove: jest.fn() };
	},
	getNetworkStateAsync: async () => ({ isConnected: false }),
}));

const settle = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)));
const state = () => resume.store.getState();

afterEach(() => act(() => state().close()));

it("says a document couldn't be read offline, and opens it when the connection returns", async () => {
	mockGetById.mockRejectedValue(new TypeError("offline"));
	await expect(state().open("r1")).rejects.toThrow();
	await settle();
	expect(state()).toMatchObject({ document: null, status: "error" });

	mockGetById.mockResolvedValue({
		id: "r1",
		name: "Data analyst",
		data: defaultResumeData,
		tags: [],
		slug: "data-analyst",
		isLocked: false,
		updatedAt: new Date(1),
	});
	await act(() => mockNetwork?.({ isConnected: true }));
	await settle();
	expect(state().document?.name).toBe("Data analyst");
});

it("doesn't reopen a document the person left meanwhile", async () => {
	mockGetById.mockReset().mockRejectedValue(new TypeError("offline"));
	await act(() => mockNetwork?.({ isConnected: false }));
	await expect(state().open("r2")).rejects.toThrow();
	await act(() => state().close());
	mockGetById.mockClear();
	await act(() => mockNetwork?.({ isConnected: true }));
	await settle();
	expect(mockGetById).not.toHaveBeenCalled();
});
