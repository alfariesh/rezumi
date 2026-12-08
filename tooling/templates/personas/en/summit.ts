import type { Persona } from "../persona";

/** Summit, the executive page: the chief financial officer of a listed energy group in Houston. */
export const summit: Persona = {
	name: "Catherine Halvorsen",
	headline: "Chief Financial Officer · Energy & Consumer Goods",
	email: "catherine.halvorsen@example.com",
	phone: "+1 713 555 0162",
	location: "Houston, Texas",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/c-halvorsen-cfo", link: "https://example.com" }],
	summary:
		"**Chief financial officer with 25 years in listed energy and consumer companies.** Took a power producer public, refinanced $1.1 billion of debt and led cost programs that saved over $90 million. Trusted by boards and lenders.",
	experience: [
		{
			company: "Copperline Energy, Inc.",
			position: "Chief Financial Officer",
			location: "Houston",
			period: "Jan 2019 – Present",
			bullets: [
				"Led the 2021 IPO on the New York Stock Exchange, raising $340 million at the top of the price range.",
				"Refinanced $1.1 billion of project debt, extending tenor to 12 years and cutting interest cost by 180 bps.",
				"Set the funding plan for a 1.4 GW pipeline (40% renewable) through green loans and a joint venture.",
				"Lead finance, tax, treasury and investor relations, 140 people across five subsidiaries.",
			],
		},
		{
			company: "Bright Prairie Foods, Inc.",
			position: "Vice President, Finance",
			location: "Dallas",
			period: "Mar 2013 – Dec 2018",
			bullets: [
				"Led a cost program across nine plants that saved $64 million; EBITDA margin rose from 11% to 15%.",
				"Released $85 million of working capital and issued the group’s first $150 million bond.",
			],
		},
		{
			company: "Marisol Agro Group",
			position: "Group Treasurer",
			location: "Houston & Calgary",
			period: "Jul 2007 – Feb 2013",
			bullets: ["Built a central treasury for 22 entities; hedged $400 million of annual export revenue."],
		},
		{
			company: "Wexler, Dunn & Pratt LLP",
			position: "Auditor to Audit Manager",
			location: "Minneapolis",
			period: "Sep 2000 – Jun 2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Jones Graduate School of Business, Rice University",
			degree: "Master of Business Administration",
			area: "Finance & Strategy",
			location: "Houston, Texas",
			period: "2005 – 2007",
		},
		{
			school: "University of Minnesota",
			degree: "Bachelor of Science in Business",
			area: "Accounting",
			location: "Minneapolis",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Bayou Scholars Foundation",
			location: "",
			period: "2016 – Present",
			description: "Board treasurer; 380 scholarships awarded.",
		},
		{
			organization: "Gulf Coast CFO Forum",
			location: "",
			period: "2020 – Present",
			description: "Advisory board member for energy transition.",
		},
	],
	certifications: [
		{ title: "Certified Public Accountant (CPA)", issuer: "Minnesota Board of Accountancy", date: "2002" },
		{ title: "Certified Treasury Professional (CTP)", issuer: "AFP", date: "2009" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "Spanish", fluency: "Professional", level: 0 },
		{ language: "Norwegian", fluency: "Conversational", level: 0 },
	],
	titles: { volunteer: "Board & Advisory Roles" },
	layout: { main: ["summary", "experience", "education", "volunteer"], sidebar: ["certifications", "languages"] },
	columns: { volunteer: 2, certifications: 2, languages: 3 },
};
