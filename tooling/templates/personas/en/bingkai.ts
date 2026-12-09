import type { Persona } from "../persona";

/** Bingkai: a public policy analyst at a think tank in Washington, DC who also teaches public administration. */
export const bingkai: Persona = {
	name: "Amara Diallo",
	headline: "Senior Policy Analyst · State & Local Finance",
	email: "amara.diallo@example.com",
	phone: "+1 202 555 0174",
	location: "Washington, DC",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/amara-diallo-policy", link: "https://example.com" },
		{ icon: "id-card", text: "ORCID 0000-0003-5556-4082", link: "https://example.com" },
	],
	summary:
		"**Policy researcher with eleven years on local finance, rural grants and basic services in the American South.** I design field studies, turn the evidence into briefs that agencies and local governments can act on, and teach public policy analysis to undergraduates.",
	experience: [
		{
			company: "Meridian Hill Policy Center",
			position: "Senior Policy Analyst",
			location: "Washington, DC",
			period: "Mar 2021 – Present",
			bullets: [
				"Lead the local finance program: 6 researchers, $1.8 million in grants and 11 studies since 2021.",
				"Surveyed 1,200 towns on how they spend rural grants; the findings shaped a state funding formula in 2024.",
			],
		},
		{
			company: "Anacostia University",
			position: "Adjunct Lecturer, Public Administration",
			location: "Washington, DC",
			period: "Feb 2022 – Present",
			bullets: ["Teach Public Policy Analysis and Research Methods to 90 students a semester; supervised 14 theses."],
		},
		{
			company: "Rural Voices Project",
			position: "Research Officer",
			location: "Atlanta",
			period: "Jul 2015 – Jul 2019",
			bullets: ["Ran household surveys in 60 towns in Georgia and Alabama; trained 40 local interviewers."],
		},
	],
	education: [
		{
			school: "Georgetown University",
			degree: "Master of Public Policy",
			area: "Policy Analysis",
			location: "Washington, DC",
			period: "2019 – 2021",
		},
		{
			school: "University of Georgia",
			degree: "Bachelor of Arts",
			area: "Political Science",
			grade: "GPA 3.76",
			location: "Athens, Georgia",
			period: "2011 – 2015",
		},
	],
	publications: [
		{
			title: "Who captures the rural grant? Evidence from 1,200 American towns",
			publisher: "Review of Local Public Finance 8(2)",
			date: "2025",
			description: "With M. Lindholm and P. Hartley",
		},
		{
			title: "Performance-based transfers and the quality of basic services in the South",
			publisher: "Journal of Applied State Policy 12(1)",
			date: "2024",
		},
	],
	awards: [
		{ title: "Research grant, $240,000", awarder: "Commonground Policy Research Fund", date: "2023" },
		{ title: "Best Paper, Public Policy Track", awarder: "National Congress on Local Government", date: "2024" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "French", fluency: "Fluent", level: 5 },
		{ language: "Wolof", fluency: "Professional", level: 4 },
	],
	titles: { awards: "Awards & Grants" },
	columns: { awards: 2, languages: 3 },
	layout: { main: ["summary", "experience", "education", "publications"], sidebar: ["awards", "languages"] },
};
