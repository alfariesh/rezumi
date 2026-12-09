import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in London. */
export const selaras: Persona = {
	name: "Oliver Achterberg",
	headline: "Head of Product Strategy · Fintech & SME Lending",
	email: "oliver.achterberg@example.com",
	phone: "020 7946 0130",
	location: "London",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/oliver-achterberg-strategy",
			link: "https://example.com",
		},
	],
	summary:
		"**Product strategist with twelve years in management consulting and fintech.** I size markets, build business cases and turn them into roadmaps with clear bets. I now shape lending products that put £800m a year into small businesses.",
	experience: [
		{
			company: "Creditbridge",
			position: "Head of Product Strategy",
			location: "London",
			period: "Jun 2023 – Present",
			bullets: [
				"Strategy for invoice finance and working capital loans; annual volume up from £220m to £800m.",
				"Introduced risk-based pricing; 90-day defaults down from 4.1% to 2.6%, with 18% more approvals.",
			],
		},
		{
			company: "Tallowgate Strategy Partners",
			position: "Engagement Manager",
			location: "London & Amsterdam",
			period: "Sep 2019 – May 2023",
			bullets: [
				"Led eleven projects for banks, insurers and payment firms with up to 8 consultants.",
				"Built a digital lending proposition for a regional bank; SME lending grew 27% in year one.",
			],
		},
		{
			company: "Tallowgate Strategy Partners",
			position: "Analyst, then Consultant",
			location: "London",
			period: "Aug 2013 – Jun 2018",
			bullets: ["Market models and cost programmes for 15 companies; one saved £14m a year."],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "MBA",
			area: "General Management",
			location: "Fontainebleau & Singapore",
			period: "2018 – 2019",
		},
		{
			school: "University of Bristol",
			degree: "BSc (Hons)",
			area: "Economics",
			grade: "First-class honours",
			location: "Bristol",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Strategy",
			keywords: ["Market analysis", "Business cases", "Pricing", "OKRs"],
		},
		{
			name: "Fintech & Risk",
			keywords: ["Credit risk", "Unit economics", "FCA regulation"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Dutch",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "French",
			fluency: "Good",
			level: 4,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
