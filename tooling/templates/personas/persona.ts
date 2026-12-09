/**
 * The fictional people the gallery samples show: one per template in each sample language (`templateSampleLocales`), a
 * different person in each, not a translation. Every name, company, address, number and link is made up; the photos
 * are Unsplash portraits or AI-generated faces, each listed with its source in `.agents/docs/template-showcase-sources.json`.
 */
import type { ResumeData } from "@rezumi/schema/resume/data";
import type { Template } from "@rezumi/schema/templates";
import type { Locale } from "@rezumi/utils/locale";
import { sampleResumeData } from "@rezumi/schema/resume/sample";

type Link = { url: string; label: string };

type Dated = { period: string };

/** Section keys a page can place. */
type SectionKey = "summary" | keyof ResumeData["sections"];

export type Persona = {
	/** The portrait, a file in `tooling/templates/photos`; without it the sample shows no photo. */
	photo?: string;
	name: string;
	headline: string;
	email: string;
	phone: string;
	location: string;
	website?: Link;
	/** Extra contact lines; with a label they read as personal details ("Date of birth: …") where a template has them. */
	details?: readonly { icon: string; label?: string; text: string; link?: string }[];
	profiles?: readonly { network: string; username: string; url: string }[];
	/** `**text**` is set in bold. */
	summary: string;
	experience?: readonly (Dated & { company: string; position: string; location: string; bullets: readonly string[] })[];
	education?: readonly (Dated & {
		school: string;
		degree: string;
		area: string;
		grade?: string;
		location: string;
		description?: string;
	})[];
	projects?: readonly (Dated & { name: string; description: string; website?: Link })[];
	skills?: readonly {
		name: string;
		keywords?: readonly string[];
		proficiency?: string;
		level?: number;
		icon?: string;
	}[];
	languages?: readonly { language: string; fluency: string; level: number }[];
	interests?: readonly { name: string; keywords?: readonly string[]; icon?: string }[];
	awards?: readonly { title: string; awarder: string; date: string; description?: string }[];
	certifications?: readonly { title: string; issuer: string; date: string; description?: string }[];
	publications?: readonly { title: string; publisher: string; date: string; description?: string }[];
	volunteer?: readonly (Dated & { organization: string; location: string; description: string })[];
	references?: readonly { name: string; position: string; phone: string; description?: string }[];
	/** Section titles other than the template's own ("Grants" for Awards). */
	titles?: Partial<Record<SectionKey, string>>;
	/** Sections set in columns, so short lists sit side by side in a one-column template (Skills in 3). */
	columns?: Partial<Record<keyof ResumeData["sections"], number>>;
	/** Where the sections go: a one-column template prints the sidebar's after the main ones. */
	layout: { main: readonly SectionKey[]; sidebar: readonly SectionKey[] };
	/** Last changes to the resume, after the template's preset (Vector turns tool logos on). */
	finish?: (data: ResumeData) => void;
};

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const inline = (text: string) => escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const paragraph = (text = "") => (text ? `<p>${inline(text)}</p>` : "");

const bullets = (items: readonly string[]) =>
	items.length > 0 ? `<ul>${items.map((item) => `<li><p>${inline(item)}</p></li>`).join("")}</ul>` : "";

const noLink = { url: "", label: "", inlineLink: false };

/** The persona's resume on `template`, with section titles in `locale`, without the preset (the script applies it). */
export function buildPersonaResume(persona: Persona, template: Template, locale: Locale, photoUrl = ""): ResumeData {
	const id = (section: string, index: number) => `${template}-${section}-${index + 1}`;
	const data = structuredClone(sampleResumeData);
	const sections = data.sections;

	data.picture = { ...data.picture, url: photoUrl, hidden: !photoUrl };
	data.basics = {
		name: persona.name,
		headline: persona.headline,
		email: persona.email,
		phone: persona.phone,
		location: persona.location,
		website: persona.website ?? { url: "", label: "" },
		customFields: (persona.details ?? []).map((detail, index) => ({
			id: id("detail", index),
			icon: detail.icon,
			...(detail.label ? { label: detail.label } : {}),
			text: detail.text,
			link: detail.link ?? "",
		})),
	};
	data.summary = { ...data.summary, title: persona.titles?.summary ?? "", content: paragraph(persona.summary) };

	const fill = <K extends keyof ResumeData["sections"]>(key: K, items: ResumeData["sections"][K]["items"]) => {
		Object.assign(sections[key], {
			title: persona.titles?.[key] ?? "",
			columns: persona.columns?.[key] ?? 1,
			hidden: false,
			items,
		});
	};

	fill(
		"profiles",
		(persona.profiles ?? []).map((profile, index) => ({
			id: id("profile", index),
			hidden: false,
			icon: "",
			iconColor: "",
			network: profile.network,
			username: profile.username,
			website: { url: profile.url, label: profile.url.replace(/^https?:\/\/(www\.)?/, ""), inlineLink: false },
		})),
	);
	fill(
		"experience",
		(persona.experience ?? []).map((job, index) => ({
			id: id("experience", index),
			hidden: false,
			company: job.company,
			position: job.position,
			location: job.location,
			period: job.period,
			website: noLink,
			roles: [],
			description: bullets(job.bullets),
		})),
	);
	fill(
		"education",
		(persona.education ?? []).map((school, index) => ({
			id: id("education", index),
			hidden: false,
			school: school.school,
			degree: school.degree,
			area: school.area,
			grade: school.grade ?? "",
			location: school.location,
			period: school.period,
			website: noLink,
			description: paragraph(school.description),
		})),
	);
	fill(
		"projects",
		(persona.projects ?? []).map((project, index) => ({
			id: id("project", index),
			hidden: false,
			name: project.name,
			period: project.period,
			website: project.website ? { ...project.website, inlineLink: false } : noLink,
			description: paragraph(project.description),
		})),
	);
	fill(
		"skills",
		(persona.skills ?? []).map((skill, index) => ({
			id: id("skill", index),
			hidden: false,
			icon: skill.icon ?? "",
			iconColor: "",
			name: skill.name,
			proficiency: skill.proficiency ?? "",
			level: skill.level ?? 0,
			keywords: [...(skill.keywords ?? [])],
		})),
	);
	fill(
		"languages",
		(persona.languages ?? []).map((language, index) => ({
			id: id("language", index),
			hidden: false,
			language: language.language,
			fluency: language.fluency,
			level: language.level,
		})),
	);
	fill(
		"interests",
		(persona.interests ?? []).map((interest, index) => ({
			id: id("interest", index),
			hidden: false,
			icon: interest.icon ?? "",
			iconColor: "",
			name: interest.name,
			keywords: [...(interest.keywords ?? [])],
		})),
	);
	fill(
		"awards",
		(persona.awards ?? []).map((award, index) => ({
			id: id("award", index),
			hidden: false,
			title: award.title,
			awarder: award.awarder,
			date: award.date,
			website: noLink,
			description: paragraph(award.description),
		})),
	);
	fill(
		"certifications",
		(persona.certifications ?? []).map((certification, index) => ({
			id: id("certification", index),
			hidden: false,
			title: certification.title,
			issuer: certification.issuer,
			date: certification.date,
			website: noLink,
			description: paragraph(certification.description),
		})),
	);
	fill(
		"publications",
		(persona.publications ?? []).map((publication, index) => ({
			id: id("publication", index),
			hidden: false,
			title: publication.title,
			publisher: publication.publisher,
			date: publication.date,
			website: noLink,
			description: paragraph(publication.description),
		})),
	);
	fill(
		"volunteer",
		(persona.volunteer ?? []).map((volunteer, index) => ({
			id: id("volunteer", index),
			hidden: false,
			organization: volunteer.organization,
			location: volunteer.location,
			period: volunteer.period,
			website: noLink,
			description: paragraph(volunteer.description),
		})),
	);
	fill(
		"references",
		(persona.references ?? []).map((reference, index) => ({
			id: id("reference", index),
			hidden: false,
			name: reference.name,
			position: reference.position,
			website: noLink,
			phone: reference.phone,
			description: paragraph(reference.description),
		})),
	);
	data.customSections = [];

	data.metadata.template = template;
	data.metadata.page.locale = locale;
	data.metadata.layout.pages = [
		{ fullWidth: false, main: [...persona.layout.main], sidebar: [...persona.layout.sidebar] },
	];
	return data;
}
