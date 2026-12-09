import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Edinburgh. */
export const summit: Persona = {
	name: "Dr Alasdair Munro",
	headline: "Chief Financial Officer · Energy & Consumer Goods",
	email: "alasdair.munro@example.com",
	phone: "0131 496 0712",
	location: "Edinburgh",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/alasdair-munro-cfo",
			link: "https://example.com",
		},
	],
	summary:
		"**Chief financial officer with 25 years in listed energy and consumer goods companies.** Led the listing of a power producer, refinanced £1.4bn of debt and delivered more than £110m of cost savings.",
	experience: [
		{
			company: "Lammerlaw Power plc",
			position: "Chief Financial Officer (CFO)",
			location: "Edinburgh",
			period: "Jan 2019 – Present",
			bullets: [
				"Led the 2021 IPO on the London Stock Exchange, raising £420m at the top of the price range.",
				"Refinanced £1.4bn of project debt: tenor extended to 12 years, interest costs down 180 basis points.",
				"Secured funding for a 1.4 GW pipeline (40% renewable) through green loans and joint ventures.",
				"Responsible for finance, tax, treasury and investor relations, with 140 staff.",
			],
		},
		{
			company: "Glenmorrow Foods plc",
			position: "Group Finance Director",
			location: "Glasgow",
			period: "Mar 2013 – Dec 2018",
			bullets: [
				"Cost programme across nine factories saved £80m; EBITDA margin up from 11% to 15%.",
				"Released £110m of working capital and issued the company's first £200m corporate bond.",
			],
		},
		{
			company: "Carse Agri Trading",
			position: "Group Treasurer",
			location: "Aberdeen",
			period: "Jul 2007 – Feb 2013",
			bullets: ["Set up a central treasury for 22 companies; hedged £480m of annual export revenue."],
		},
		{
			company: "Lindsay Rennie & Co.",
			position: "Auditor to Audit Manager",
			location: "Edinburgh",
			period: "Sep 2000 – Jun 2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "University of Edinburgh",
			degree: "PhD",
			area: "Finance",
			location: "Edinburgh",
			period: "2005 – 2007",
		},
		{
			school: "University of St Andrews",
			degree: "MA (Hons)",
			area: "Economics",
			location: "St Andrews",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Stepwell Bursary Trust",
			location: "",
			period: "2016 – Present",
			description: "Treasurer; 380 bursaries awarded.",
		},
		{
			organization: "Energy Transition CFO Council",
			location: "",
			period: "2020 – Present",
			description: "Advisory board member.",
		},
	],
	certifications: [
		{
			title: "Chartered Accountant, CA",
			issuer: "ICAS",
			date: "2004",
		},
		{
			title: "Member, MCT",
			issuer: "Association of Corporate Treasurers",
			date: "2009",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 0,
		},
		{
			language: "German",
			fluency: "Professional",
			level: 0,
		},
		{
			language: "Scottish Gaelic",
			fluency: "Conversational",
			level: 0,
		},
	],
	titles: {
		volunteer: "Boards & Charity Work",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
