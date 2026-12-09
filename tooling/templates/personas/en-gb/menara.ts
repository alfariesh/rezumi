import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in London. */
export const menara: Persona = {
	name: "Joanna Whitfield, CFA",
	headline: "Project Finance Manager · Roads & Ports",
	email: "joanna.whitfield@example.com",
	phone: "020 7946 0138",
	location: "London",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/joanna-whitfield-pf",
			link: "https://example.com",
		},
	],
	summary:
		"**CFA charterholder with twelve years in infrastructure finance**, now responsible for roads and ports at a government-owned company. I have closed project loans, bonds and PPP contracts worth £2.6bn, with models banks trust and structures regulators approve.",
	experience: [
		{
			company: "Kingsway Crossings Ltd",
			position: "Project Finance Manager",
			location: "London",
			period: "Jan 2022 – Present",
			bullets: [
				"Closed a £1.2bn syndicated loan with seven banks for 112 km of motorway, 65 basis points under budget.",
				"Structured the first green bond (£380m, 3.1 times covered) for two port expansions.",
				"Lead five analysts; bank reviews done in ten days, not four weeks, thanks to a standard model.",
			],
		},
		{
			company: "Albion Infrastructure Bank",
			position: "Senior Manager, Infrastructure Finance",
			location: "London",
			period: "Mar 2017 – Dec 2021",
			bullets: [
				"Approved and monitored £800m of lending for roads, power stations and water schemes, with no defaults.",
				"Led due diligence on eleven PPP bids.",
			],
		},
		{
			company: "Hawthorn Gale Advisory",
			position: "Analyst, Transaction Services",
			location: "London",
			period: "Aug 2014 – Feb 2017",
			bullets: ["Financial models for 14 public tenders, from feasibility study to financial close."],
		},
	],
	education: [
		{
			school: "Bayes Business School",
			degree: "MSc",
			area: "Corporate Finance",
			grade: "Distinction",
			location: "London",
			period: "2013 – 2014",
		},
		{
			school: "University of Nottingham",
			degree: "MEng (Hons)",
			area: "Civil Engineering",
			grade: "2:1",
			location: "Nottingham",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Project Finance",
			keywords: ["Financial modelling", "Credit structuring", "Syndicated loans"],
		},
		{
			name: "Capital Markets",
			keywords: ["Green bonds", "Medium-term notes", "Credit ratings"],
		},
		{
			name: "Public Sector",
			keywords: ["PPP contracts", "Availability payments", "Government guarantees"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Italian",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Spanish",
			fluency: "Good",
			level: 3,
		},
	],
	awards: [
		{
			title: "Road Financing of the Year",
			awarder: "European Infrastructure Finance Awards",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
