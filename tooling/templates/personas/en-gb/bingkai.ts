import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local government finance in London. */
export const bingkai: Persona = {
	name: "Dr Nadia Rahman",
	headline: "Research Fellow · Local Government Finance",
	email: "nadia.rahman@example.com",
	phone: "020 7946 0827",
	location: "London",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nadia-rahman-policy",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0001-8820-4157",
			link: "https://example.com",
		},
	],
	summary:
		"**Political scientist with eleven years of research on local government finance, grant schemes and public services in rural areas.** I design fieldwork, present findings to government departments and councils, and teach policy analysis.",
	experience: [
		{
			company: "Centre for Rooted Policy",
			position: "Research Fellow",
			location: "London",
			period: "Mar 2021 – Present",
			bullets: [
				"Lead the local finance programme: 6 researchers, £1.2m external funding, 11 studies since 2021.",
				"Surveyed 1,200 parish councils on grant spending; findings cited in a funding formula review in 2024.",
			],
		},
		{
			company: "London Metropolitan University",
			position: "Associate Lecturer, Public Administration",
			location: "London",
			period: "Feb 2022 – Present",
			bullets: ["Policy analysis and research methods for 90 students a term; supervised 14 dissertations."],
		},
		{
			company: "Village Ledger Project",
			position: "Research Assistant",
			location: "Norwich",
			period: "Jul 2015 – Jul 2019",
			bullets: ["Household surveys in 60 villages across Norfolk and Suffolk; trained 40 fieldworkers."],
		},
	],
	education: [
		{
			school: "University of East Anglia",
			degree: "PhD",
			area: "Political Science and Public Policy",
			location: "Norwich",
			period: "2017 – 2021",
		},
		{
			school: "King's College London",
			degree: "MA",
			area: "Public Policy",
			grade: "Distinction",
			location: "London",
			period: "2012 – 2015",
		},
	],
	publications: [
		{
			title: "Who gets the village grant? Evidence from 1,200 parishes",
			publisher: "Journal of Local Public Finance 8(2)",
			date: "2025",
			description: "With M. Ellis and P. Raman",
		},
		{
			title: "Performance-based funding and the quality of public services",
			publisher: "Shires Policy Review 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Research Grant, £300,000",
			awarder: "Commonfield Research Fund",
			date: "2023",
		},
		{
			title: "Best Paper, Local Policy",
			awarder: "Market Towns Policy Congress",
			date: "2024",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Bengali",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "Arabic",
			fluency: "Good",
			level: 4,
		},
	],
	titles: {
		awards: "Awards & Grants",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
