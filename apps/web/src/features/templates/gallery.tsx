import type { CareerField } from "@rezumi/schema/templates";
import { buttonVariants, Tag, TagGroup, Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { suitsCareerField, templateSample } from "@rezumi/resume/design-presets";
import { careerFields, templateLayouts, templateLineup } from "@rezumi/schema/templates";
import { Icon } from "@rezumi/ui/components/icon";
import { ColumnReadings } from "./reading";
import { careerFieldNames, templates } from "@/dialogs/resume/template/data";
import { freeTemplates } from "@/features/homepage/plans";

export function TemplateGallery() {
	const { i18n } = useLingui();
	const count = i18n.number(templateLineup.length);
	const freeCount = i18n.number(freeTemplates.length);
	const [field, setField] = useState<CareerField | "all">("all");
	const shown = templateLineup.filter((id) => suitsCareerField(id, field));

	return (
		<main
			id="main-content"
			className="min-h-svh bg-background px-5 pt-28 pb-16 wrap-break-word text-foreground sm:px-8"
		>
			<div className="mx-auto max-w-6xl">
				<div className="max-w-3xl">
					<Typography type="h1" className="text-balance sm:text-6xl">
						{t`${count} resume templates. Find your fit.`}
					</Typography>
					<p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
						{t`Preview every template before you sign up. The Free plan includes ${freeCount} templates and PDF downloads without a watermark. Plus and Pro AI unlock every template, plus Word and ODT downloads.`}
					</p>
					<div className="mt-6 flex flex-wrap items-center gap-4">
						<Link to="/auth/register" className={buttonVariants()}>
							{t`Build your resume`}
						</Link>
						<a href="/docs/guides/choosing-a-template" className="text-link underline underline-offset-4">
							{t`How to choose a template`}
						</a>
					</div>
					<p className="mt-3 text-body-sm text-muted">
						{t`Create a free account, then choose a template included in your plan in Design. Switch layouts without rewriting your content.`}
					</p>
				</div>

				<TagGroup
					aria-label={t`Templates for a field of work`}
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={[field]}
					onSelectionChange={(keys) => {
						const [key] = keys === "all" ? [] : [...keys];
						if (key) setField(key as CareerField | "all");
					}}
					className="mt-12"
				>
					<TagGroup.List className="flex-wrap">
						<Tag id="all">{t`All fields`}</Tag>
						{careerFields.map((id) => (
							<Tag key={id} id={id}>
								{i18n._(careerFieldNames[id])}
							</Tag>
						))}
					</TagGroup.List>
				</TagGroup>

				<div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
					{shown.map((id, index) => {
						const template = templates[id];
						const name = template.name;
						const layout = templateLayouts[id];
						const isFree = freeTemplates.includes(id);
						const sample = templateSample(id, i18n.locale);
						return (
							<article key={id} id={id} className="scroll-mt-24">
								{/* The sample's download shows over the bottom of the page on hover and focus, and always on touch. */}
								<div className="group relative">
									<Link
										to="/resume-templates/$template"
										params={{ template: id }}
										aria-label={t`${name} resume template`}
										className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
									>
										<img
											src={sample.thumbnail}
											srcSet={`${sample.smallThumbnail} 300w, ${sample.thumbnail} 596w`}
											sizes="(min-width: 1024px) 363px, (min-width: 640px) 45vw, 90vw"
											alt={t`${name} resume template preview`}
											width={298}
											height={420}
											// The first row is on the first screen, and the first preview is its largest paint.
											loading={index < 3 ? "eager" : "lazy"}
											fetchPriority={index === 0 ? "high" : "auto"}
											decoding="async"
											className="aspect-[298/420] w-full rounded-lg bg-white object-contain shadow-surface"
										/>
									</Link>
									<span
										aria-hidden="true"
										className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 rounded-b-lg bg-linear-to-t from-foreground/45 to-transparent opacity-0 transition-opacity duration-quick group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
									/>
									<a
										href={sample.pdf}
										download={`${name}-resume-example.pdf`}
										aria-label={t`Download ${name} sample PDF`}
										className={buttonVariants({
											className:
												"absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-quick group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100",
										})}
									>
										<Icon name="download-simple" size={16} />
										{t`Download sample PDF`}
									</a>
								</div>
								<Typography type="h2" className="mt-5 text-3xl">
									<Link
										to="/resume-templates/$template"
										params={{ template: id }}
										className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
									>
										{name}
									</Link>
								</Typography>
								<p className="mt-1 text-sm font-medium text-accent-soft-foreground">
									{layout.columns === 1 ? t`One column` : t`Two columns`}
									<span aria-hidden="true"> · </span>
									{isFree ? t`Free` : t`Plus / Pro AI`}
								</p>
								<p className="mt-3 text-body text-muted">{i18n._(template.description)}</p>
							</article>
						);
					})}
				</div>

				<LayoutAdvice />

				<section className="mt-16 border-t border-separator pt-8" aria-labelledby="make-it-yours">
					<Typography type="h2" id="make-it-yours">{t`Make it yours, then take it with you.`}</Typography>
					<p className="mt-3 max-w-2xl text-body text-muted">{t`Adjust fonts, colors, spacing and sections in the resume builder. Download a PDF without a watermark on every plan, or share a link. Word and ODT downloads are included with Plus and Pro AI. The PDFs above are examples to help you compare designs.`}</p>
					<Link to="/auth/register" className={buttonVariants({ className: "mt-5" })}>
						{t`Build your resume`}
					</Link>
				</section>
			</div>
		</main>
	);
}

/** Which layout reads best for hiring software, with our own readings of the samples and a link to the ATS checker. */
function LayoutAdvice() {
	return (
		<section aria-labelledby="layout-advice" className="my-10 border-y border-separator py-6">
			<Typography type="h2" id="layout-advice" className="text-3xl">{t`One column or two?`}</Typography>
			<p className="mt-3 max-w-3xl text-body text-muted">
				{t`One-column templates give hiring software a simple top-to-bottom reading order. Two-column templates put supporting details in a sidebar and leave more room for visual hierarchy. Choose for your content, then check the exported PDF.`}
			</p>
			<div className="mt-6 max-w-3xl">
				<ColumnReadings />
			</div>
			<Link to="/ats-checker" className="mt-6 inline-block text-link underline underline-offset-4">
				{t`Check your resume’s ATS readability`}
			</Link>
			<p className="mt-2 text-body-sm text-muted">{t`Readability does not guarantee an interview or a particular ATS result.`}</p>
		</section>
	);
}
