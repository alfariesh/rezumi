import type { Persona } from "../persona";

/** Menara, the accent-topped left sidebar: a project finance manager at a toll road and port developer in Brisbane. */
export const menara: Persona = {
	name: "Andrew MacLeod, CFA",
	headline: "Project Finance Manager · Toll Roads & Ports",
	email: "andrew.macleod@example.com",
	phone: "+61 491 570 159",
	location: "Brisbane, Australia",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/amacleod-pf", link: "https://example.com" }],
	summary:
		"**CFA charterholder with twelve years in infrastructure finance**, now raising capital for the toll roads and ports of a state-owned developer. I have closed A$2.1 billion of project loans, bonds and PPP deals, with models lenders trust and structures regulators approve. I work comfortably between banks, government and construction teams.",
	experience: [
		{
			company: "Moreton Infrastructure Corporation",
			position: "Project Finance Manager",
			location: "Brisbane",
			period: "Jan 2022 – Present",
			bullets: [
				"Closed an A$980 million syndicated loan from seven banks for a 112 km toll road, priced 65 bps below budget.",
				"Structured the company’s first green bond (A$300 million, 3.1× oversubscribed) to fund two port expansions.",
				"Lead five analysts; a standard model template cut lender review from four weeks to ten days.",
			],
		},
		{
			company: "Southern Cross Development Bank",
			position: "Associate Director, Infrastructure Finance",
			location: "Sydney",
			period: "Mar 2017 – Dec 2021",
			bullets: [
				"Arranged and monitored A$650 million of loans for toll roads, power plants and water projects, with no defaults.",
				"Led due diligence on 11 PPP bids, covering traffic, construction and land risk.",
			],
		},
		{
			company: "Wattle & Finch Advisory",
			position: "Analyst, Transaction Advisory",
			location: "Brisbane",
			period: "Aug 2014 – Feb 2017",
			bullets: [
				"Built financial models for 14 government infrastructure tenders, from feasibility study to financial close.",
			],
		},
	],
	education: [
		{
			school: "The University of Melbourne",
			degree: "Master of Finance",
			area: "Finance (merit scholar)",
			location: "Melbourne",
			period: "2013 – 2014",
		},
		{
			school: "The University of Queensland",
			degree: "Bachelor of Engineering",
			area: "Civil Engineering",
			grade: "GPA 6.1 / 7.0",
			location: "Brisbane",
			period: "2009 – 2012",
		},
	],
	skills: [
		{ name: "Project finance", keywords: ["Financial modeling", "Debt structuring", "Syndicated loans"] },
		{ name: "Capital markets", keywords: ["Green bonds", "Private placements", "Credit ratings"] },
		{ name: "Government & PPP", keywords: ["PPP structuring", "Availability payments", "Government guarantees"] },
	],
	certifications: [
		{ title: "CFA Charterholder", issuer: "CFA Institute", date: "2019" },
		{ title: "Certified PPP Professional (CP3P)", issuer: "APMG International", date: "2021" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Mandarin", fluency: "Professional", level: 4 },
		{ language: "German", fluency: "Conversational", level: 3 },
	],
	awards: [{ title: "Toll Road Financing of the Year", awarder: "Coral Sea Infrastructure Awards", date: "2024" }],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
