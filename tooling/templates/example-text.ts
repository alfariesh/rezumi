import type { Persona } from "./personas/persona";
import type { TemplateExample, TemplateSampleLocale } from "@rezumi/resume/template-sample";
import { formatResumeDates, readLegacyDates } from "@rezumi/schema/resume/dates";

/** `**bold**` marks out, as the page shows plain words. */
const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");

/** The words of a persona's resume, without the name and contact details: the part of an example that needs no PDF. */
export function exampleText(
	persona: Persona,
	locale: TemplateSampleLocale,
): Omit<TemplateExample, "words" | "reading"> {
	// As the PDF prints them: a persona may say "Dec 2018" where an Indonesian resume says "Des 2018".
	const period = (text: string) => formatResumeDates(readLegacyDates(text, { locale, single: false }), { locale });
	return {
		headline: persona.headline,
		summary: plain(persona.summary),
		experience: (persona.experience ?? []).map((job) => ({
			position: job.position,
			company: job.company,
			period: period(job.period),
			bullets: job.bullets.map(plain),
		})),
		education: (persona.education ?? []).map((school) => ({
			title: [school.degree, school.area].filter(Boolean).join(", "),
			school: school.school,
			period: period(school.period),
		})),
		skills: (persona.skills ?? []).map((skill) =>
			skill.keywords?.length ? `${skill.name}: ${skill.keywords.join(", ")}` : skill.name,
		),
	};
}
