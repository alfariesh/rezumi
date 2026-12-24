import type { TemplateExamples } from "@rezumi/resume/template-sample";
import type { ReactNode } from "react";
import { Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { templateExample } from "@rezumi/resume/template-sample";

type PartProps = { title: string; children: ReactNode };

function Part(props: PartProps) {
	return (
		<div>
			<Typography type="h3" className="text-xl">
				{props.title}
			</Typography>
			<div className="mt-3 grid gap-5">{props.children}</div>
		</div>
	);
}

type ResumeExampleProps = { examples: TemplateExamples };

/**
 * The sample resume as words: what the picture above shows, readable by everyone, a screen reader and a search engine
 * included. It's written in the sample's language, so a page in a language without samples marks it as English.
 */
export function ResumeExample(props: ResumeExampleProps) {
	const { i18n } = useLingui();
	const { locale, example } = templateExample(props.examples, i18n.locale);
	const { headline } = example;
	const words = i18n.number(example.words);
	return (
		<section aria-labelledby="resume-example" className="mt-16">
			<Typography type="h2" id="resume-example" className="text-3xl">
				{t`Resume example: ${headline}`}
			</Typography>
			<p className="mt-3 max-w-3xl text-body text-muted">
				{t`The person and employers are made up. Word count of this one-page sample: ${words}.`}
			</p>
			<div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
				<div className="grid content-start gap-10">
					{example.summary && (
						<Part title={t`Summary`}>
							<p lang={locale} dir="ltr" className="text-pretty">
								{example.summary}
							</p>
						</Part>
					)}
					{example.experience.length > 0 && (
						<Part title={t`Experience`}>
							{example.experience.map((job) => (
								<div key={`${job.company}-${job.period}`} lang={locale} dir="ltr">
									<p className="font-semibold">{job.position}</p>
									<p className="text-body-sm text-muted">
										{job.company} · {job.period}
									</p>
									<ul className="mt-2 grid list-disc gap-1.5 ps-5 marker:text-muted">
										{job.bullets.map((bullet) => (
											<li key={bullet}>{bullet}</li>
										))}
									</ul>
								</div>
							))}
						</Part>
					)}
				</div>
				<div className="grid content-start gap-10">
					{example.education.length > 0 && (
						<Part title={t`Education`}>
							{example.education.map((school) => (
								<div key={`${school.school}-${school.period}`} lang={locale} dir="ltr">
									<p className="font-semibold">{school.title}</p>
									<p className="text-body-sm text-muted">
										{school.school} · {school.period}
									</p>
								</div>
							))}
						</Part>
					)}
					{example.skills.length > 0 && (
						<Part title={t`Skills`}>
							<ul lang={locale} dir="ltr" className="grid gap-1.5">
								{example.skills.map((skill) => (
									<li key={skill}>{skill}</li>
								))}
							</ul>
						</Part>
					)}
				</div>
			</div>
		</section>
	);
}
