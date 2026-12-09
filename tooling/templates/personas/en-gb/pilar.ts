import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Belfast. */
export const pilar: Persona = {
	name: "Ciarán Mulholland",
	headline: "Head of Credit Risk · Regional & Agricultural Banking",
	email: "ciaran.mulholland@example.com",
	phone: "028 9649 6026",
	location: "Belfast",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ciaran-mulholland-risk",
			link: "https://example.com",
		},
	],
	summary:
		"**Credit risk manager with fourteen years in regional banks and credit unions.** I own the risk on a £2.4bn loan book, from scorecards and limits to reporting for the board and the PRA. My aim: grow lending to SMEs and farmers while keeping defaults low.",
	experience: [
		{
			company: "Drumbeg Bank",
			position: "Head of Credit Risk",
			location: "Belfast",
			period: "Jun 2021 – Present",
			bullets: [
				"Lead 8 analysts covering a £2.4bn portfolio across 46 branches.",
				"Impaired loan ratio down from 2.4% to 1.1% in three years through an early-warning list and tighter limits.",
				"Built the first application scorecard for personal loans; decisions in one day, not five.",
			],
		},
		{
			company: "Foyleside Commercial Bank",
			position: "Senior Credit Analyst, Business Banking",
			location: "Derry~Londonderry",
			period: "Mar 2016 – May 2021",
			bullets: [
				"Assessed over 600 lending applications worth £520m; 94% of my recommendations approved by credit committee.",
				"Restructured 180 loans during the pandemic; 86% back on schedule a year later.",
			],
		},
		{
			company: "Sperrin Farmers' Credit Union",
			position: "Business Relationship Officer",
			location: "Omagh",
			period: "Aug 2012 – Feb 2016",
			bullets: ["Managed 350 loans to farmers and small firms; arrears below 2% for three years."],
		},
	],
	education: [
		{
			school: "Queen's University Belfast",
			degree: "MBA",
			area: "Risk Management (part-time)",
			grade: "Distinction",
			location: "Belfast",
			period: "2022 – 2024",
		},
		{
			school: "Ulster University",
			degree: "BSc (Hons)",
			area: "Business Studies",
			grade: "2:1",
			location: "Coleraine",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "Chartered Banker",
			issuer: "Chartered Banker Institute",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "SME Credit Analysis",
			issuer: "Mourne Finance Academy",
			date: "2017",
		},
		{
			title: "Basel III Credit Risk Models",
			issuer: "Institute of Regional Banking Risk",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Credit Risk",
			keywords: ["Scorecards", "Limit management", "Stress testing", "IFRS 9"],
		},
		{
			name: "Regulation",
			keywords: ["PRA Rulebook", "Basel III", "Consumer Duty"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Python", "SAS", "Excel"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Irish",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Spanish",
			fluency: "Good",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
