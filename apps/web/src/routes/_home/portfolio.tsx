import { createFileRoute, notFound } from "@tanstack/react-router";
import { PortfolioLandingPage } from "@/features/portfolio-landing/page";
import { createNoindexFollowMeta, getPortfolioMeta } from "@/libs/seo";

export const Route = createFileRoute("/_home/portfolio")({
	// Nothing to show until portfolios are open to everyone; the server answers 404 too (apps/server/src/static/web.ts).
	beforeLoad: ({ context }) => {
		if (context.flags.portfolio !== true) throw notFound();
	},
	head: ({ match }) => {
		if (match.status === "notFound") return { meta: [createNoindexFollowMeta()] };
		const { title, description } = getPortfolioMeta();
		return { meta: [{ title }, { name: "description", content: description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { flags } = Route.useRouteContext();
	return <PortfolioLandingPage billingEnabled={flags.billing === true} />;
}
