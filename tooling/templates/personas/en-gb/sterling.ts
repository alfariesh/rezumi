import type { Persona } from "../persona";

/** Sterling: a corporate finance director in London. */
export const sterling: Persona = {
	name: "Edward Ashworth-Lyle",
	headline: "Director · Corporate Finance",
	email: "edward.ashworthlyle@example.com",
	phone: "020 7946 0817",
	location: "London",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/edward-ashworth-lyle-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Corporate finance adviser with 12 years in M&A and capital markets** for infrastructure, energy and consumer businesses across the UK and Northern Europe. Closed 19 transactions worth £3.1bn in total.",
	experience: [
		{
			company: "Holloway Crane Capital",
			position: "Director, Corporate Finance",
			location: "London",
			period: "Apr 2021 – Present",
			bullets: [
				"Led the £410m sale of a building materials group to a Dutch strategic buyer, seven months to signing.",
				"Managed a £140m rights issue for a listed water utility, 1.6 times subscribed.",
				"Structured the firm's first green bond: £225m for a large-scale solar developer.",
				"Lead four associates and analysts; built the modelling templates the whole team uses.",
			],
		},
		{
			company: "Holloway Crane Capital",
			position: "Associate, Mergers & Acquisitions",
			location: "London",
			period: "Jan 2018 – Mar 2021",
			bullets: [
				"Executed nine buy- and sell-side mandates worth £1.2bn, mainly healthcare, logistics and food.",
				"Ran data rooms and auction processes with up to 30 interested parties.",
				"Built valuation models for over 40 pitches; six became mandates.",
			],
		},
		{
			company: "Pellbridge Advisory",
			position: "Analyst, Transaction Services",
			location: "Birmingham",
			period: "Aug 2012 – Jul 2016",
			bullets: ["Prepared financial due diligence and valuation reports on 25 transactions."],
		},
	],
	education: [
		{
			school: "London School of Economics",
			degree: "MSc",
			area: "Finance",
			grade: "Distinction",
			location: "London",
			period: "2016 – 2017",
		},
		{
			school: "University of Warwick",
			degree: "BSc (Hons)",
			area: "Economics",
			grade: "2:1",
			location: "Coventry",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Corporate Finance Qualification",
			issuer: "ICAEW",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transactions",
			keywords: ["M&A", "Equity", "Debt Finance", "Green Bonds"],
		},
		{
			name: "Analysis",
			keywords: ["Financial Modelling", "DCF & LBO", "Valuation"],
		},
		{
			name: "Tools",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 0,
		},
		{
			language: "French",
			fluency: "Professional",
			level: 0,
		},
		{
			language: "Dutch",
			fluency: "Good",
			level: 0,
		},
	],
	interests: [
		{
			name: "Marathons",
		},
		{
			name: "Chess",
		},
		{
			name: "Student mentoring",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
