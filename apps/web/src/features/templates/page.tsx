import type { TemplateExamples } from "@rezumi/resume/template-sample";
import type { Template } from "@rezumi/schema/templates";
import type { ReactNode } from "react";
import { buttonVariants, Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import { templateSample } from "@rezumi/resume/design-presets";
import { templateExample } from "@rezumi/resume/template-sample";
import { templateCareerFields, templateLayouts, templateLineup, templatePresets } from "@rezumi/schema/templates";
import { Icon } from "@rezumi/ui/components/icon";
import { formatList } from "@rezumi/utils/locale";
import { ResumeExample } from "./example";
import { SampleReadingNote } from "./reading";
import { careerFieldNames, templates } from "@/dialogs/resume/template/data";
import { freeTemplates } from "@/features/homepage/plans";

/**
 * Up to three other templates for the same work: those sharing the first field, the same number of columns first, in
 * lineup order. They link the pages to each other, so a visitor and a crawler can move between close alternatives.
 */
export function relatedTemplates(id: Template, count = 3): Template[] {
	const [field] = templateCareerFields[id];
	const columns = templateLayouts[id].columns;
	const candidates = templateLineup.filter(
		(other) => other !== id && (templateCareerFields[other] as readonly string[]).includes(field),
	);
	const sameColumns = candidates.filter((other) => templateLayouts[other].columns === columns);
	const rest = candidates.filter((other) => templateLayouts[other].columns !== columns);
	return [...sameColumns, ...rest].slice(0, count);
}

type FactProps = { label: string; children: ReactNode };

function Fact(props: FactProps) {
	return (
		<div className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 border-t border-separator py-3">
			<dt className="text-sm text-muted">{props.label}</dt>
			<dd className="text-sm font-medium">{props.children}</dd>
		</div>
	);
}

type TemplatePageProps = { template: Template; examples: TemplateExamples };

/**
 * One template's own page (`/resume-templates/<id>`): its sample in the visitor's language, what it looks like, who it
 * suits, the plan that includes it, how our ATS checker read the sample, the sample's words, and close alternatives.
 * The server sends it prerendered in every language; search engines list it in the languages with their own samples.
 */
export function TemplatePage(props: TemplatePageProps) {
	const { i18n } = useLingui();
	const id = props.template;
	const { name, description } = templates[id];
	const layout = templateLayouts[id];
	const preset = templatePresets[id];
	const sample = templateSample(id, i18n.locale);
	const isFree = freeTemplates.includes(id);
	const fonts = [...new Set([preset.heading.fontFamily, preset.body.fontFamily])];
	const fields = templateCareerFields[id].map((field) => i18n._(careerFieldNames[field]));
	const related = relatedTemplates(id);

	return (
		<main
			id="main-content"
			className="min-h-svh bg-background px-5 pt-28 pb-16 wrap-break-word text-foreground sm:px-8"
		>
			<div className="mx-auto max-w-6xl">
				<nav aria-label={t`Breadcrumb`} className="text-sm text-muted">
					<ol className="flex flex-wrap items-center gap-2">
						<li>
							<Link to="/resume-templates" className="text-link underline underline-offset-4">
								{t`All templates`}
							</Link>
						</li>
						<li aria-hidden="true">/</li>
						<li aria-current="page">{name}</li>
					</ol>
				</nav>

				<div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
					{/* On a phone the name, buttons and facts come first and the large sample follows; beside them from lg. */}
					<a
						href={sample.pdf}
						aria-label={t`Preview ${name} sample PDF`}
						className="order-last block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:order-first"
					>
						<img
							src={sample.thumbnail}
							srcSet={`${sample.smallThumbnail} 300w, ${sample.thumbnail} 596w`}
							sizes="(min-width: 1024px) 470px, 90vw"
							alt={t`${name} resume template preview`}
							width={596}
							height={843}
							fetchPriority="high"
							decoding="async"
							className="aspect-[596/843] w-full rounded-lg bg-white object-contain shadow-surface"
						/>
					</a>

					<div>
						<Typography type="h1" className="text-balance sm:text-6xl">
							{t`${name} resume template`}
						</Typography>
						<p className="mt-3 text-sm font-medium text-accent-soft-foreground">
							{layout.columns === 1 ? t`One column` : t`Two columns`}
							<span aria-hidden="true"> · </span>
							{isFree ? t`Free` : t`Plus / Pro AI`}
						</p>
						<p className="mt-5 text-lg leading-relaxed text-muted">{i18n._(description)}</p>

						<div className="mt-6 flex flex-wrap items-center gap-3">
							<Link to="/auth/register" className={buttonVariants()}>
								{t`Build your resume`}
							</Link>
							<a
								href={sample.pdf}
								download={`${name}-resume-example.pdf`}
								className={buttonVariants({ variant: "secondary" })}
							>
								<Icon name="download-simple" size={16} />
								{t`Download sample PDF`}
							</a>
						</div>
						<p className="mt-3 text-body-sm text-muted">
							{t`Create a free account, then choose a template included in your plan in Design. Switch layouts without rewriting your content.`}
						</p>

						<dl className="mt-8 border-b border-separator">
							<Fact label={t`Layout`}>
								{layout.columns === 1 ? t`One column` : t`Two columns`}
								{layout.sidebarSide && (
									<>
										<span aria-hidden="true"> · </span>
										{layout.sidebarSide === "left" ? t`Sidebar on the left` : t`Sidebar on the right`}
									</>
								)}
							</Fact>
							<Fact label={t`Suits`}>{formatList(i18n.locale, fields)}</Fact>
							<Fact label={t`Fonts`}>{formatList(i18n.locale, fonts)}</Fact>
							<Fact label={t`Plan`}>{isFree ? t`Free` : t`Plus / Pro AI`}</Fact>
						</dl>
					</div>
				</div>

				<SampleReadingNote reading={templateExample(props.examples, i18n.locale).example.reading} />

				<ResumeExample examples={props.examples} />

				{related.length > 0 && (
					<section aria-labelledby="related-templates" className="mt-16">
						<Typography type="h2" id="related-templates" className="text-3xl">
							{t`More templates like this`}
						</Typography>
						<ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-3">
							{related.map((other) => {
								const otherName = templates[other].name;
								const otherSample = templateSample(other, i18n.locale);
								return (
									<li key={other}>
										<Link
											to="/resume-templates/$template"
											params={{ template: other }}
											className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
										>
											<img
												src={otherSample.smallThumbnail}
												alt=""
												width={300}
												height={424}
												loading="lazy"
												decoding="async"
												className="aspect-[300/424] w-full rounded-lg bg-white object-contain shadow-surface"
											/>
											<span className="mt-4 block text-xl font-semibold group-hover:underline">{otherName}</span>
										</Link>
										<p className="mt-1 text-body-sm text-muted">
											{templateLayouts[other].columns === 1 ? t`One column` : t`Two columns`}
											<span aria-hidden="true"> · </span>
											{freeTemplates.includes(other) ? t`Free` : t`Plus / Pro AI`}
										</p>
									</li>
								);
							})}
						</ul>
						<Link to="/resume-templates" className="mt-10 inline-block text-link underline underline-offset-4">
							{t`All templates`}
						</Link>
					</section>
				)}
			</div>
		</main>
	);
}
