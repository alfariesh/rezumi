import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Coventry. */
export const lintasan: Persona = {
	name: "Ellie Brannigan",
	headline: "Junior Data Analyst · Statistics Graduate",
	email: "ellie.brannigan@example.com",
	phone: "07700 900435",
	location: "Coventry",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ellie-brannigan-stats",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/ellie-brannigan-stats",
			link: "https://example.com",
		},
	],
	summary:
		"**Statistics graduate and junior data analyst with two years' experience** in grocery delivery, insurance and survey research. I write tidy SQL, build dashboards people use every week and check every number before it goes on a slide.",
	experience: [
		{
			company: "Tilebarn Grocer",
			position: "Junior Data Analyst",
			location: "Coventry (hybrid)",
			period: "Jun 2025 – Present",
			bullets: [
				"Daily stockout dashboard across 62 depots; lost revenue down 11% over two quarters.",
				"Evaluated 14 promotion A/B tests and stopped two campaigns losing £20,000 a month.",
			],
		},
		{
			company: "Kenilworth Mutual Insurance",
			position: "Part-time Data Analyst",
			location: "Warwick",
			period: "Jul 2024 – Dec 2024",
			bullets: ["Cleaned 300,000 claims records and flagged 1,900 likely duplicates for review."],
		},
		{
			company: "Arden Survey Lab",
			position: "Social Research Intern",
			location: "Birmingham",
			period: "Nov 2023 – Feb 2024",
			bullets: ["Weighted and analysed a 1,200-household survey in R for a transport report."],
		},
	],
	education: [
		{
			school: "University of Warwick",
			degree: "BSc (Hons)",
			area: "Mathematics and Statistics",
			grade: "2:1",
			location: "Coventry",
			period: "2021 – 2025",
		},
	],
	projects: [
		{
			name: "West Midlands Air Quality",
			period: "2025",
			description: "Python and Streamlit app on open monitoring data; next-day PM2.5 forecasts.",
		},
		{
			name: "Market Stall Prices",
			period: "2024",
			description: "Tableau dashboard of fruit, veg and egg prices at 35 markets; over 3,000 views.",
		},
	],
	skills: [
		{
			name: "Data",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Statistics",
			keywords: ["Regression", "A/B testing", "Weighting"],
		},
		{
			name: "Visualisation",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
			date: "2026",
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
			language: "Korean",
			fluency: "Basic",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
