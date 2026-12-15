// Onboarding's steps (plans/mobile Phase 05): a source that works, one that fails, offline, Skip, starting from
// scratch, and a run picked up after the app was closed. The API and the reads are replaced; the screens, the shared
// step and source rules, and their wording are the real ones.
import type { SourceResult } from "@rezumi/schema/profile/sources";
import { fireEvent, screen, waitFor } from "@testing-library/react-native";
import Storage from "expo-sqlite/kv-store";
import { emptyProfileData } from "@rezumi/schema/profile/data";
import { OnboardingScreen } from "./onboarding-screen";
import { clearSavedOnboarding, loadSavedOnboarding, storeSavedOnboarding } from "./saved-run";
import { renderScreen } from "@/test/render-screen";

const SCOPE = '["https://rezumi.app","user-1"]';
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => true };
const mockApi = {
	github: jest.fn(),
	linkedin: jest.fn(),
	website: jest.fn(),
	adoptPhoto: jest.fn(),
	update: jest.fn(),
	saveProfile: jest.fn(),
	create: jest.fn(),
	websiteImport: jest.fn(),
	websiteImportResult: jest.fn(),
	importSiteWorks: jest.fn(),
	portfolio: jest.fn(),
};
type Read = { data: unknown; isError: boolean; refetch: jest.Mock };
const read = (data: unknown, isError = false): Read => ({ data, isError, refetch: jest.fn() });
const mockReads: { profile: Read; preferences: Read; sources: unknown } = {
	profile: read(undefined),
	preferences: read(undefined),
	sources: undefined,
};

jest.mock("expo-router", () => ({ useRouter: () => mockRouter }));
jest.mock("@/auth/session", () => ({
	useSession: () => ({ status: "signed-in", server: "https://rezumi.app" }),
	getAccountScope: () => SCOPE,
}));
jest.mock("@/api/client", () => {
	// Delegates, because jest.mock factories run before this file's constants exist.
	const call =
		(name: string) =>
		(...args: unknown[]) =>
			(mockApi as Record<string, jest.Mock>)[name]?.(...args);
	return {
		client: {
			profile: {
				update: call("update"),
				sources: {
					github: call("github"),
					linkedin: call("linkedin"),
					website: call("website"),
					adoptPhoto: call("adoptPhoto"),
				},
			},
			career: { saveProfile: call("saveProfile") },
			resume: { create: call("create") },
		},
		streamClient: {
			profile: {
				sources: { websiteImport: call("websiteImport"), websiteImportResult: call("websiteImportResult") },
			},
			portfolio: { importSiteWorks: call("importSiteWorks") },
		},
		orpc: {
			documents: { key: () => ["documents"] },
			profile: { get: { key: () => ["profile"] } },
			portfolio: {
				key: () => ["portfolio"],
				get: { queryOptions: () => ({ queryKey: ["portfolio"], queryFn: () => mockApi.portfolio() }) },
			},
		},
	};
});
jest.mock("./queries", () => ({
	useOnboardingData: () => mockReads,
	refreshSources: jest.fn(),
	storeSavedProfile: jest.fn(),
	preferencesKey: () => ["preferences"],
	profileQuery: () => ({ queryKey: ["profile"], queryFn: () => mockReads.profile.data }),
}));
jest.mock("@/features/ai/provider-state", () => ({ useHasAIProvider: () => ({ hasAIProvider: false }) }));
jest.mock("@/features/documents/new-documents", () => ({
	useNewDocuments: { getState: () => ({ markNew: jest.fn() }) },
}));
// The gallery draws pages with the native renderer; here it is two plain choices.
jest.mock("./template-choice", () => {
	const { Pressable, Text } = jest.requireActual("react-native");
	return {
		TemplateChoice: ({ value, onChange }: { value: string; onChange: (template: string) => void }) => (
			<>
				<Text>{`Chosen: ${value}`}</Text>
				<Pressable accessibilityRole="button" onPress={() => onChange("meridian")}>
					<Text>Meridian</Text>
				</Pressable>
			</>
		),
	};
});
jest.mock("@/features/billing/plan", () => ({ usePlan: () => undefined }));
jest.mock("@/features/portfolio/queries", () => ({ openPortfolioLink: jest.fn() }));
jest.mock("expo-image", () => ({ Image: () => null }));
jest.mock("expo-document-picker", () => ({ getDocumentAsync: jest.fn() }));

const profile = { data: emptyProfileData(), updatedAt: null };
const preferences = { targetRoles: [], locations: [], maxOfficeDays: null };
const status = {
	linkedin: false,
	github: true,
	website: true,
	account: { name: "Ayu Pratiwi", email: "ayu@example.test", image: null, githubUsername: null, providers: [] },
};
const availability = { linkedin: false, github: true, website: true, websiteImport: true };
const work = (id: string, title: string) => ({
	id,
	sourceUrl: `https://ayu.design/work/${id}`,
	title,
	summary: "",
	role: "Designer",
	date: "2025",
	tags: [],
	description: "",
	metrics: [],
	cover: null,
	gallery: [],
	primaryLink: null,
	links: [],
	embeds: [],
});
const siteResult = () => ({
	runId: "run-1",
	url: "https://ayu.design/",
	profile: found(),
	works: [work("w1", "Kopi checkout"), work("w2", "Batik archive")],
	notes: [],
	free: false,
	expiresAt: new Date(Date.now() + 86_400_000),
});
async function* stream(...events: unknown[]) {
	yield* events;
}
const found = (): SourceResult => {
	const data = emptyProfileData();
	data.basics.name = "Ayu Pratiwi";
	data.sections.projects = [
		{
			id: "p1",
			hidden: false,
			name: "ledger",
			period: "",
			website: { url: "", label: "", inlineLink: false },
			description: "",
			options: { showLinkInTitle: false },
		} as never,
	];
	return { data, photoUrl: null, notes: [] };
};

const orpcError = (code: string) => Object.assign(new Error(code), { name: "ORPCError", code });

beforeEach(() => {
	jest.clearAllMocks();
	clearSavedOnboarding(Storage, SCOPE);
	mockReads.profile = read(profile);
	mockReads.preferences = read(preferences);
	mockReads.sources = { status, availability };
	mockApi.portfolio.mockResolvedValue({ limits: { works: 10 }, portfolio: null });
	Storage.removeItemSync(`rezumi:website-import:${SCOPE}:last`);
	mockApi.update.mockImplementation(async ({ data }: { data: unknown }) => ({ data, updatedAt: new Date() }));
	mockApi.saveProfile.mockImplementation(async (value: unknown) => value);
	mockApi.create.mockResolvedValue("resume-1");
});

describe("OnboardingScreen", () => {
	it("goes from a GitHub account to a first resume: read, two questions, review, template", async () => {
		mockApi.github.mockResolvedValue(found());
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByText("Bring what you have")).toBeOnTheScreen();
		expect(screen.getByText("Ayu Pratiwi")).toBeOnTheScreen();

		await fireEvent.changeText(screen.getByTestId("source-github"), "ayu-dev");
		await fireEvent.press(screen.getByTestId("onboarding-continue"));
		expect(mockApi.github).toHaveBeenCalledWith({ username: "ayu-dev" });
		expect(await screen.findByText("While we read your details")).toBeOnTheScreen();
		expect(await screen.findByText(/^Found: /)).toBeOnTheScreen();

		await fireEvent.changeText(screen.getByTestId("question-roles"), "Data analyst,");
		await fireEvent.press(await screen.findByText("Review what we found"));
		expect(mockApi.saveProfile).toHaveBeenCalledWith(expect.objectContaining({ targetRoles: ["Data analyst"] }));

		expect(await screen.findByText("Check what we found")).toBeOnTheScreen();
		expect(screen.getByText("ledger")).toBeOnTheScreen();
		await fireEvent.press(screen.getByText("Save to my Profile"));
		await waitFor(() => expect(mockApi.update).toHaveBeenCalled());
		const saved = mockApi.update.mock.calls[0]?.[0] as { data: ReturnType<typeof emptyProfileData> };
		expect(saved.data.sections.projects.map((project) => project.name)).toEqual(["ledger"]);

		expect(await screen.findByText("Pick a look for your first resume")).toBeOnTheScreen();
		await fireEvent.press(screen.getByText("Meridian"));
		await fireEvent.press(screen.getByTestId("onboarding-create"));
		await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith("/builder/resume-1/write"));
		expect(mockApi.create).toHaveBeenCalledWith(
			expect.objectContaining({ template: "meridian", withSampleData: false }),
		);
		// Finished: nothing is kept to pick up again.
		expect(loadSavedOnboarding(Storage, SCOPE)).toBeNull();
	});

	it("says why a source failed, offers Retry only when it can help, and still goes on", async () => {
		mockApi.github.mockRejectedValueOnce(orpcError("SOURCE_NOT_FOUND"));
		mockApi.website.mockRejectedValueOnce(new TypeError("Network request failed")).mockResolvedValue(found());
		await renderScreen(<OnboardingScreen />);
		await fireEvent.changeText(screen.getByTestId("source-github"), "nobody");
		await fireEvent.changeText(screen.getByTestId("source-website"), "ayu.design");
		await fireEvent.press(screen.getByTestId("onboarding-continue"));

		expect(await screen.findByText("There's no GitHub account with that username.")).toBeOnTheScreen();
		expect(await screen.findByText("You seem to be offline. Check your connection and try again.")).toBeOnTheScreen();
		expect(screen.queryByTestId("retry-github")).toBeNull();
		await fireEvent.press(screen.getByTestId("retry-website"));
		expect(await screen.findByText(/^Found: /)).toBeOnTheScreen();
		expect(mockApi.website).toHaveBeenCalledTimes(2);
	});

	it("points out a field that can't run before reading anything", async () => {
		await renderScreen(<OnboardingScreen />);
		await fireEvent.changeText(screen.getByTestId("source-website"), "not a site");
		await fireEvent.press(screen.getByTestId("onboarding-continue"));
		expect(screen.getByText("Enter your site's address, like yourname.com.")).toBeOnTheScreen();
		expect(mockApi.website).not.toHaveBeenCalled();
		expect(screen.getByText("Bring what you have")).toBeOnTheScreen();
	});

	it("starts from scratch: no review, the Profile saved before the first resume", async () => {
		await renderScreen(<OnboardingScreen />);
		await fireEvent.press(screen.getByTestId("onboarding-scratch"));
		expect(screen.getByText("Two quick questions")).toBeOnTheScreen();
		await fireEvent.press(screen.getByTestId("onboarding-continue"));
		expect(await screen.findByText("Pick a look for your first resume")).toBeOnTheScreen();
		expect(mockApi.update).toHaveBeenCalledWith({ data: profile.data, expectedUpdatedAt: null });
		await fireEvent.press(screen.getByTestId("onboarding-back"));
		expect(screen.getByText("Two quick questions")).toBeOnTheScreen();
	});

	it("skips by saving the Profile as it stands, so it doesn't open again", async () => {
		await renderScreen(<OnboardingScreen />);
		await fireEvent.press(screen.getByTestId("onboarding-skip"));
		await waitFor(() => expect(mockRouter.back).toHaveBeenCalled());
		expect(mockApi.update).toHaveBeenCalledWith({ data: profile.data, expectedUpdatedAt: null });
	});

	it("stays when Skip can't save, and says so", async () => {
		mockApi.update.mockRejectedValueOnce(new TypeError("Network request failed"));
		await renderScreen(<OnboardingScreen />);
		await fireEvent.press(screen.getByTestId("onboarding-skip"));
		await waitFor(() => expect(mockApi.update).toHaveBeenCalled());
		expect(mockRouter.back).not.toHaveBeenCalled();
		expect(screen.getByText("Bring what you have")).toBeOnTheScreen();
	});

	it("offers Retry when the details can't load", async () => {
		mockReads.profile = read(undefined, true);
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByText("Couldn't load your details")).toBeOnTheScreen();
		await fireEvent.press(screen.getByText("Try again"));
		expect(mockReads.profile.refetch).toHaveBeenCalled();
	});

	it("still offers GitHub when the sources' status can't be read", async () => {
		mockReads.sources = {
			status: { ...status, website: false },
			availability: { linkedin: false, github: true, website: false, websiteImport: false },
		};
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByTestId("source-github")).toBeOnTheScreen();
		expect(screen.queryByTestId("source-website")).toBeNull();
	});

	it("picks up where the app was closed, with what the sources found", async () => {
		storeSavedOnboarding(Storage, SCOPE, {
			step: "review",
			inputs: { linkedin: "", linkedinOwn: false, github: "ayu-dev", website: "" },
			answers: { targetRoles: ["Data analyst"], locations: [], maxOfficeDays: null },
			runs: { github: { status: "done", key: "ayu-dev", result: found() } },
			excluded: [],
			template: "meridian",
			savedAt: null,
		});
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByText("Check what we found")).toBeOnTheScreen();
		expect(screen.getByText("ledger")).toBeOnTheScreen();
		expect(mockApi.github).not.toHaveBeenCalled();
	});

	it("reads again a source that was still being read when the app closed", async () => {
		mockApi.website.mockResolvedValue(found());
		storeSavedOnboarding(Storage, SCOPE, {
			step: "review",
			inputs: { linkedin: "", linkedinOwn: false, github: "ayu-dev", website: "https://ayu.example.test" },
			answers: { targetRoles: [], locations: [], maxOfficeDays: null },
			runs: {
				github: { status: "done", key: "ayu-dev", result: found() },
				website: { status: "loading", key: "https://ayu.example.test/" },
			},
			excluded: [],
			template: "meridian",
			savedAt: null,
		});
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByText("Check what we found")).toBeOnTheScreen();
		await waitFor(() => expect(mockApi.website).toHaveBeenCalledTimes(1));
		// The finished source is kept, not read again.
		expect(mockApi.github).not.toHaveBeenCalled();
		expect(await screen.findByText("Save to my Profile")).toBeOnTheScreen();
	});

	it("goes back to the first step when a file was still being read, since the file itself is gone", async () => {
		storeSavedOnboarding(Storage, SCOPE, {
			step: "questions",
			inputs: { linkedin: "", linkedinOwn: false, github: "", website: "" },
			answers: { targetRoles: [], locations: [], maxOfficeDays: null },
			runs: { file: { status: "loading", key: "cv.pdf:1200" } },
			excluded: [],
			template: "meridian",
			savedAt: null,
		});
		await renderScreen(<OnboardingScreen />);
		expect(screen.getByText("Bring what you have")).toBeOnTheScreen();
	});

	it("imports the person's own site and adds the works they keep to the portfolio", async () => {
		mockApi.websiteImport.mockResolvedValue(
			stream({ type: "found", pages: 2 }, { type: "done", result: siteResult() }),
		);
		mockApi.importSiteWorks.mockResolvedValue(
			stream(
				{ type: "picture", done: 1, total: 1 },
				{ type: "done", added: 1, alreadyThere: 0, picturesSkipped: 0, storageFull: false, created: true },
			),
		);
		await renderScreen(<OnboardingScreen />);
		await fireEvent.changeText(screen.getByTestId("source-website"), "ayu.design");
		await fireEvent.press(screen.getByTestId("source-website-own"));
		await fireEvent.press(screen.getByTestId("onboarding-continue"));
		expect(await screen.findByText("And 2 works for your portfolio")).toBeOnTheScreen();
		expect(mockApi.website).not.toHaveBeenCalled();
		expect(mockApi.websiteImport).toHaveBeenCalledWith(
			{ url: "https://ayu.design/", own: true },
			expect.objectContaining({ context: { scope: SCOPE } }),
		);

		await fireEvent.press(screen.getByText("Review what we found"));
		expect(await screen.findByText("Works from your site")).toBeOnTheScreen();
		await fireEvent.press(screen.getByTestId("site-work-w2"));
		await fireEvent.press(screen.getByText("Save to my Profile"));
		expect(await screen.findByText("1 work from your site is in your portfolio.")).toBeOnTheScreen();
		expect(mockApi.importSiteWorks).toHaveBeenCalledWith(
			{ runId: "run-1", workIds: ["w1"] },
			{ context: { scope: SCOPE } },
		);
		// The Profile is saved before the works, which add their projects to it.
		expect(mockApi.update.mock.invocationCallOrder[0]).toBeLessThan(
			mockApi.importSiteWorks.mock.invocationCallOrder[0] ?? 0,
		);
	});

	it("brings a finished import's works back after the app was closed, without importing again", async () => {
		Storage.setItemSync(
			`rezumi:website-import:${SCOPE}:last`,
			JSON.stringify({ url: "https://ayu.design/", runId: "run-1" }),
		);
		mockApi.websiteImportResult.mockResolvedValue(siteResult());
		storeSavedOnboarding(Storage, SCOPE, {
			step: "review",
			inputs: { linkedin: "", linkedinOwn: false, github: "", website: "ayu.design", websiteOwn: true },
			answers: { targetRoles: [], locations: [], maxOfficeDays: null },
			runs: { website: { status: "done", key: "https://ayu.design/#own", result: found() } },
			excluded: [],
			template: "meridian",
			savedAt: null,
		});
		await renderScreen(<OnboardingScreen />);
		expect(await screen.findByText("Kopi checkout")).toBeOnTheScreen();
		expect(mockApi.websiteImport).not.toHaveBeenCalled();
	});

	it("stops the import when the screen closes, so its credits come back", async () => {
		let signal: AbortSignal | undefined;
		mockApi.websiteImport.mockImplementation((_input: unknown, options: { signal: AbortSignal }) => {
			signal = options.signal;
			return new Promise(() => {});
		});
		const { unmount } = await renderScreen(<OnboardingScreen />);
		await fireEvent.changeText(screen.getByTestId("source-website"), "ayu.design");
		await fireEvent.press(screen.getByTestId("source-website-own"));
		await fireEvent.press(screen.getByTestId("onboarding-continue"));
		expect(await screen.findByText("Reading your site…")).toBeOnTheScreen();
		await unmount();
		expect(signal?.aborted).toBe(true);
	});
});
