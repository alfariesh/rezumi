import type { Persona } from "../persona";

/** Sterling, the classic finance page: a vice president in corporate finance at an investment bank in New York. */
export const sterling: Persona = {
	name: "Daniel Whitaker",
	headline: "Vice President · Corporate Finance",
	email: "daniel.whitaker@example.com",
	phone: "+1 212 555 0143",
	location: "New York, NY",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/daniel-whitaker-cf", link: "https://example.com" }],
	summary:
		"**Corporate finance banker with twelve years in M&A and capital markets**, covering infrastructure, energy and consumer clients in North America. Executed 19 transactions worth $4.1 billion, from acquisitions to green bonds.",
	experience: [
		{
			company: "Wrenfield Hollis Partners",
			position: "Vice President, Corporate Finance",
			location: "New York",
			period: "Apr 2021 – Present",
			bullets: [
				"Led execution of a $520 million cross-border acquisition of a cement producer for a Canadian building group, from valuation to signing in seven months.",
				"Co-led a $180 million follow-on offering for a listed toll-road operator, 1.6 times oversubscribed.",
				"Structured the bank’s first $300 million green bond, for a geothermal developer, priced 35 bps inside guidance.",
				"Manage a team of four associates and analysts; built the deal model templates now used across the coverage group.",
			],
		},
		{
			company: "Wrenfield Hollis Partners",
			position: "Associate, Mergers & Acquisitions",
			location: "New York",
			period: "Jan 2018 – Mar 2021",
			bullets: [
				"Executed nine sell-side and buy-side mandates worth $1.6 billion, mainly in healthcare, logistics and food.",
				"Ran due diligence data rooms and buyer processes with up to 30 bidders.",
				"Built valuation and merger models for 40+ pitches; six became mandates.",
			],
		},
		{
			company: "Penhallow Advisory",
			position: "Analyst, Transaction Services",
			location: "Philadelphia",
			period: "Aug 2012 – Jul 2016",
			bullets: [
				"Prepared financial due diligence and valuation reports for 25 deals; promoted to senior analyst in two years.",
			],
		},
	],
	education: [
		{
			school: "Columbia Business School",
			degree: "Master of Business Administration",
			area: "Finance",
			grade: "Dean’s List",
			location: "New York",
			period: "2016 – 2017",
		},
		{
			school: "Villanova University",
			degree: "Bachelor of Science",
			area: "Accounting",
			grade: "GPA 3.68, cum laude",
			location: "Villanova, PA",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{ title: "CFA Charterholder", issuer: "CFA Institute", date: "2019" },
		{ title: "Series 79 and Series 63", issuer: "FINRA and NASAA", date: "2018" },
	],
	skills: [
		{ name: "Transactions", keywords: ["M&A", "Equity capital markets", "Debt financing"] },
		{ name: "Analysis", keywords: ["Financial modeling", "DCF & LBO", "Valuation"] },
		{ name: "Tools", keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "French", fluency: "Professional", level: 0 },
	],
	interests: [{ name: "Marathon running" }, { name: "Chess" }, { name: "Mentoring finance students" }],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
	columns: { certifications: 2, skills: 3, languages: 3, interests: 3 },
};
