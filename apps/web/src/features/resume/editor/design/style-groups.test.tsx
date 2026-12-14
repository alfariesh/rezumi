// @vitest-environment happy-dom
import type { DesignSource } from "./style-groups";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vite-plus/test";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { contrastOver, MIN_CONTRAST } from "@rezumi/resume/design-presets";
import { defaultResumeData } from "@rezumi/schema/resume/default";
import { ColorGroup, DesignSourceProvider } from "./style-groups";

vi.mock("@/features/billing/plan", () => ({ hasPlanFeature: () => true, usePlan: () => ({}) }));
vi.mock("@/features/billing/plan-dialog", () => ({ openPlanDialog: vi.fn() }));
vi.mock("@/features/resume/builder/draft", () => ({
	useIsResumeLocked: () => false,
	useResumeData: () => undefined,
	useUpdateResumeData: () => vi.fn(),
}));

beforeAll(() => i18n.loadAndActivate({ locale: "en-US", messages: {} }));
afterEach(cleanup);

function renderColors(primary: string, background: string) {
	const metadata = structuredClone(defaultResumeData.metadata);
	metadata.design.colors = { ...metadata.design.colors, primary, background };
	const source: DesignSource = { metadata, write: (_key, mutate) => mutate(metadata) };
	render(
		<I18nProvider i18n={i18n}>
			<DesignSourceProvider value={source}>
				<ColorGroup />
			</DesignSourceProvider>
		</I18nProvider>,
	);
	return metadata.design.colors;
}

describe("ColorGroup", () => {
	it("offers a darker shade for an accent too light on white", () => {
		const colors = renderColors("rgba(255, 224, 102, 1)", "rgba(255, 255, 255, 1)");
		fireEvent.click(screen.getByRole("button", { name: "Use a darker shade" }));
		expect(contrastOver(colors.primary)).toBeGreaterThanOrEqual(MIN_CONTRAST);
	});

	it("offers a lighter shade for an accent too dark on a dark page", () => {
		const background = "rgba(27, 31, 36, 1)";
		const colors = renderColors("rgba(47, 90, 138, 1)", background);
		fireEvent.click(screen.getByRole("button", { name: "Use a lighter shade" }));
		expect(contrastOver(colors.primary, background)).toBeGreaterThanOrEqual(MIN_CONTRAST);
	});

	it("doesn't warn about a light accent that reads well on a dark page", () => {
		renderColors("rgba(255, 224, 102, 1)", "rgba(27, 31, 36, 1)");
		expect(screen.queryByRole("status")).toBeNull();
	});
});
