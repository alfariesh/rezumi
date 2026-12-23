import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
// @vitest-environment happy-dom
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRootRoute, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";
import { Homepage } from "./page";
import { testimonials } from "./testimonial-list";
import { ThemeProvider } from "@/features/theme/provider";

beforeEach(() => {
	vi.stubGlobal("__APP_VERSION__", "test");
	i18n.loadAndActivate({ locale: "en-US", messages: {} });
});
afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

function renderHomepage(portfolioEnabled: boolean) {
	const router = createRouter({ routeTree: createRootRoute(), history: createMemoryHistory() });
	return render(
		<RouterContextProvider router={router}>
			<QueryClientProvider client={new QueryClient()}>
				<I18nProvider i18n={i18n}>
					<ThemeProvider theme="system">
						<Homepage portfolioEnabled={portfolioEnabled} />
					</ThemeProvider>
				</I18nProvider>
			</QueryClientProvider>
		</RouterContextProvider>,
	);
}

describe("the portfolio on the landing page", () => {
	it("isn't mentioned until portfolios are open", () => {
		renderHomepage(false);
		expect(screen.queryByRole("heading", { name: "Portfolio" })).toBeNull();
		expect(screen.queryByRole("link", { name: /Portfolio/ })).toBeNull();
		expect(document.querySelector('a[href="/docs/guides/creating-a-portfolio"]')).toBeNull();
	});

	it("shows every theme with its plan and links to the guide once they are", () => {
		renderHomepage(true);
		expect(screen.getByRole("heading", { name: "Portfolio" })).toBeTruthy();
		const nav = screen.getByRole("navigation", { name: "Sections" });
		expect(nav.querySelector('a[href="#portfolio"]')?.textContent).toBe("01Portfolio");
		expect(nav.querySelector('a[href="#pricing"]')?.textContent).toBe("04Pricing");
		for (const { name: theme } of portfolioThemeLineup) {
			expect(screen.getByRole("img", { name: `${theme} portfolio theme preview` })).toBeTruthy();
			expect(screen.getByRole("button", { name: `Preview the ${theme} theme` })).toBeTruthy();
		}
		expect(document.querySelector('a[href="/docs/guides/creating-a-portfolio"]')).toBeTruthy();
	});
});

describe("testimonials on the landing page", () => {
	it("leaves out the section, its link and the hero quote while there are no real ones", () => {
		renderHomepage(true);
		expect(testimonials).toEqual([]);
		expect(document.querySelector("#testimonials, a[href='#testimonials'], blockquote")).toBeNull();
	});
});
