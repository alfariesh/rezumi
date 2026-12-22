// @vitest-environment happy-dom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { CustomSectionForm } from "./section-forms";
import { usePortfolioEditorStore } from "./store";

vi.mock("./rich-text-editor", () => ({ default: () => null }));
vi.mock("../images/image-field", () => ({ ImageField: () => null }));
vi.mock("@/hooks/use-confirm", () => ({ useConfirm: () => async () => true }));
i18n.loadAndActivate({ locale: "en", messages: {} });

const button = () => usePortfolioEditorStore.getState().portfolio?.data.custom[0]?.button;

describe("a section's button an assistant made open Contact", () => {
	beforeEach(() => {
		const at = new Date(0);
		usePortfolioEditorStore.getState().load({
			id: "portfolio",
			sourceResumeId: null,
			sourceResume: null,
			data: parsePortfolioData({
				custom: [{ id: "notes", title: "Notes", content: "<p>Hi</p>", button: { kind: "contact", label: "Hire me" } }],
			}),
			createdAt: at,
			updatedAt: at,
		} as never);
		render(
			<QueryClientProvider client={new QueryClient()}>
				<I18nProvider i18n={i18n}>
					<CustomSectionForm id="notes" />
				</I18nProvider>
			</QueryClientProvider>,
		);
	});

	it("isn't said to miss an address, and keeps opening Contact under new words", async () => {
		expect(screen.queryByText(/Not on the page/)).toBeNull();
		await userEvent.type(screen.getByRole("textbox", { name: /Button text/ }), "!");
		expect(button()).toEqual({ kind: "contact", label: "Hire me!" });
	});

	it("opens a link once it's given one", async () => {
		await userEvent.type(screen.getByRole("textbox", { name: "Button link" }), "https://example.com");
		expect(button()).toEqual({ kind: "link", label: "Hire me", url: "https://example.com" });
	});
});
