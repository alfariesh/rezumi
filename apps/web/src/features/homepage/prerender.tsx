/**
 * Renders the public marketing pages (the landing page, the portfolio builder, the templates and the ATS checker) to HTML, one file per locale, at build time
 * (see `prerenderPages` in vite.config.ts). The server sends the file for the visitor's locale, so every heading and
 * paragraph is in the first response and the page paints before any JavaScript runs; React renders the live page in
 * its place once the route has loaded.
 */
import type { Locale } from "@rezumi/utils/locale";
import type { ReactNode } from "react";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRootRoute, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { I18nProvider as AriaI18nProvider } from "react-aria-components";
import { renderToString } from "react-dom/server";
import { templateLineup } from "@rezumi/schema/templates";
import { isIndexedLocale, isRTL, localeSchema, localizedPath } from "@rezumi/utils/locale";
import { Homepage } from "./page";
import { templates } from "@/dialogs/resume/template/data";
import { AtsCheckerPage } from "@/features/ats-checker/page";
import { PortfolioLandingPage } from "@/features/portfolio-landing/page";
import { loadTemplateExamples } from "@/features/templates/examples";
import { TemplateGallery } from "@/features/templates/gallery";
import { TemplatePage } from "@/features/templates/page";
import { ThemeProvider } from "@/features/theme/provider";
import { getLocaleMessages, localeRewrite } from "@/libs/locale";
import {
	getAtsCheckerMeta,
	getHomepageMeta,
	getPortfolioMeta,
	getTemplatePageMeta,
	getTemplatesMeta,
} from "@/libs/seo";
import { Header } from "@/routes/_home/-sections/header";

export const locales = localeSchema.options;

/** What the build knows about the deployment; the live route reads the same from the flags. */
export type PrerenderOptions = { billingEnabled: boolean; portfolioEnabled: boolean };

type Page = {
	path: string;
	meta: () => { title: string; description: string };
	render: (options: PrerenderOptions) => ReactNode | Promise<ReactNode>;
};

/** Each template's own page, named like its address under the gallery (`resume-templates/meridian`). */
const templatePages = Object.fromEntries(
	templateLineup.map((id): [`resume-templates/${string}`, Page] => [
		`resume-templates/${id}`,
		{
			path: `/resume-templates/${id}`,
			meta: () => getTemplatePageMeta(templates[id].name, i18n._(templates[id].description)),
			render: async () => {
				const examples = await loadTemplateExamples(id);
				return (
					<>
						<Header />
						<TemplatePage template={id} examples={examples} />
					</>
				);
			},
		},
	]),
);

const pages: Record<string, Page> = {
	home: {
		path: "/",
		meta: getHomepageMeta,
		render: (options) => <Homepage {...options} />,
	},
	portfolio: {
		path: "/portfolio",
		meta: getPortfolioMeta,
		render: ({ billingEnabled }) => (
			<>
				<Header />
				<PortfolioLandingPage billingEnabled={billingEnabled} />
			</>
		),
	},
	"resume-templates": {
		path: "/resume-templates",
		meta: getTemplatesMeta,
		render: () => (
			<>
				<Header />
				<TemplateGallery />
			</>
		),
	},
	// What the /_home layout renders around the checker for a signed-out visitor (routes/_home/route.tsx).
	"ats-checker": {
		path: "/ats-checker",
		meta: getAtsCheckerMeta,
		render: () => (
			<>
				<Header />
				<AtsCheckerPage signedIn={false} importPending={false} />
			</>
		),
	},
	...templatePages,
};

type PrerenderedPage = string;
export const prerenderedPages: PrerenderedPage[] = Object.keys(pages);

export async function renderPage(name: PrerenderedPage, locale: Locale, options: PrerenderOptions) {
	const page = pages[name];
	if (!page) throw new Error(`No prerendered page "${name}"`);
	const { messages } = await getLocaleMessages(locale);
	i18n.loadAndActivate({ locale, messages });

	// Links only need a router to build their hrefs; nothing is loaded or navigated. The page sits at its language's
	// address and the app's rewrite gives links to the other marketing pages the same prefix (`/de/resume-templates`).
	const router = createRouter({
		routeTree: createRootRoute(),
		history: createMemoryHistory({ initialEntries: [localizedPath(page.path, locale)] }),
		rewrite: localeRewrite(locale),
	});
	const dir = isRTL(locale) ? "rtl" : "ltr";
	const content = await page.render(options);

	const html = renderToString(
		<RouterContextProvider router={router}>
			<QueryClientProvider client={new QueryClient()}>
				<I18nProvider i18n={i18n}>
					<ThemeProvider theme="system">
						<AriaI18nProvider locale={locale}>{content}</AriaI18nProvider>
					</ThemeProvider>
				</I18nProvider>
			</QueryClientProvider>
		</RouterContextProvider>,
	);

	return {
		html,
		dir,
		path: localizedPath(page.path, locale),
		indexed: isIndexedLocale(locale, page.path),
		...page.meta(),
	};
}
