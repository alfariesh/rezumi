// Importing works from the person's own site into the portfolio that's open: what stops it, the review, and saving.
import { fireEvent, screen, waitFor } from "@testing-library/react-native";
import { emptyProfileData } from "@rezumi/schema/profile/data";
import { FromSite } from "./from-site";
import { renderScreen } from "@/test/render-screen";

const mockImport = jest.fn();
const mockSave = jest.fn();
const mockFlush = jest.fn();
const mockApply = jest.fn();
const mockPortfolio = { data: { works: { items: [{ id: "new-work", title: "Kopi checkout" }] } } };
const mockToast = jest.fn();

jest.mock("@/features/site-import/import-site", () => ({
	importSite: (...args: unknown[]) => mockImport(...args),
	saveSiteWorks: (...args: unknown[]) => mockSave(...args),
}));
jest.mock("./store", () => ({
	useEditor: () => ({
		scope: "account",
		store: {
			getState: () => ({
				flush: () => mockFlush(),
				portfolio: mockPortfolio,
				applyServerEdit: (...args: unknown[]) => mockApply(...args),
			}),
		},
	}),
}));
jest.mock("@/api/client", () => ({
	client: { portfolio: { get: async () => ({ portfolio: mockPortfolio }) } },
	orpc: {
		profile: {
			get: { key: () => ["profile"], queryOptions: () => ({ queryKey: ["profile"], queryFn: async () => null }) },
		},
		portfolio: {
			key: () => ["portfolio"],
			get: {
				queryOptions: () => ({
					queryKey: ["portfolio"],
					queryFn: async () => ({ limits: { works: 1 }, portfolio: null }),
				}),
			},
		},
	},
}));
jest.mock("@/features/billing/plan", () => ({ usePlan: () => undefined }));
jest.mock("@/features/portfolio/queries", () => ({ openPortfolioLink: jest.fn() }));
jest.mock("@/features/onboarding/queries", () => ({ refreshSources: jest.fn() }));
jest.mock("expo-image", () => ({ Image: () => null }));
jest.mock("@/ui/toast", () => ({ showToast: (...args: unknown[]) => mockToast(...args) }));

const work = (id: string, title: string) => ({
	id,
	title,
	sourceUrl: `https://ayu.design/${id}`,
	summary: "",
	role: "",
	date: "",
	tags: [],
	cover: null,
	gallery: [],
});
const result = {
	runId: "run-1",
	works: [work("w1", "Kopi checkout"), work("w2", "Batik archive")],
	notes: ["more-works"],
	profile: { data: emptyProfileData(), photoUrl: null, notes: [] },
};
const onBusy = jest.fn();
const onDone = jest.fn();

const find = async (address: string) => {
	await fireEvent.changeText(screen.getByTestId("portfolio-site-address"), address);
	await fireEvent.press(screen.getByTestId("portfolio-site-find"));
};

beforeEach(async () => {
	jest.clearAllMocks();
	mockFlush.mockResolvedValue(true);
	mockImport.mockResolvedValue(result);
	mockSave.mockResolvedValue({ type: "done", added: 1, alreadyThere: 0, picturesSkipped: 0, storageFull: false });
	await renderScreen(<FromSite free={false} onBusy={onBusy} onDone={onDone} />);
});

it("asks for a readable address and that the site is theirs before anything is sent", async () => {
	await find("https://www.behance.net/ayu");
	expect(screen.getByText(/^Behance and Dribbble can't be read yet/)).toBeOnTheScreen();
	expect(screen.getByText("Confirm this is your own site.")).toBeOnTheScreen();
	await find("ayu.design");
	expect(mockImport).not.toHaveBeenCalled();
});

it("reviews within the portfolio's room, saves, and opens the only work added", async () => {
	await fireEvent.press(screen.getByTestId("portfolio-site-own"));
	await find("ayu.design");
	expect(await screen.findByText("Your portfolio has room for 1 more work.")).toBeOnTheScreen();
	expect(screen.getByText(/more works than one import brings/)).toBeOnTheScreen();
	await fireEvent.press(await screen.findByText("Add 1 work"));
	await waitFor(() => expect(onDone).toHaveBeenCalledWith("new-work"));
	expect(mockSave).toHaveBeenCalledWith("run-1", ["w1"], "account", expect.any(Function));
	expect(mockApply).toHaveBeenCalledWith(mockPortfolio, mockPortfolio.data);
	expect(onBusy.mock.calls).toEqual([[true], [false]]);
});

it("keeps the review open when the portfolio's own changes can't be saved first", async () => {
	mockFlush.mockResolvedValue(false);
	await fireEvent.press(screen.getByTestId("portfolio-site-own"));
	await find("ayu.design");
	await fireEvent.press(await screen.findByText("Add 1 work"));
	expect(await screen.findByText(/^Your latest changes aren't saved yet/)).toBeOnTheScreen();
	expect(mockSave).not.toHaveBeenCalled();
	expect(onDone).not.toHaveBeenCalled();
});
