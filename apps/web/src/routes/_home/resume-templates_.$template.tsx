import { i18n } from "@lingui/core";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { formerTemplateSuccessor, templateSchema } from "@rezumi/schema/templates";
import { templates } from "@/dialogs/resume/template/data";
import { TemplatePage } from "@/features/templates/page";
import { createNoindexFollowMeta, getTemplatePageMeta } from "@/libs/seo";

export const Route = createFileRoute("/_home/resume-templates_/$template")({
	beforeLoad: ({ params }) => {
		const parsed = templateSchema.safeParse(params.template);
		if (parsed.success) return { template: parsed.data };
		// A retired template's old address leads to the one that replaced it.
		const successor = formerTemplateSuccessor(params.template);
		if (successor)
			throw redirect({ to: "/resume-templates/$template", params: { template: successor }, replace: true });
		throw notFound();
	},
	loader: ({ context }) => ({ template: context.template }),
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [createNoindexFollowMeta()] };
		const { name, description } = templates[loaderData.template];
		const meta = getTemplatePageMeta(name, i18n._(description));
		return { meta: [{ title: meta.title }, { name: "description", content: meta.description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { template } = Route.useLoaderData();
	return <TemplatePage template={template} />;
}
