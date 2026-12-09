import type { Persona } from "../persona";

/** Lintasan, the timeline: a junior data analyst and statistics graduate at a grocery delivery app in Sydney. */
export const lintasan: Persona = {
	name: "Emily Zhao",
	headline: "Junior Data Analyst · Statistics Graduate",
	email: "emily.zhao@example.com",
	phone: "+61 491 570 158",
	location: "Sydney, Australia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/emily-zhao-stats", link: "https://example.com" },
		{ icon: "github", text: "github.com/emily-zhao-stats", link: "https://example.com" },
	],
	summary:
		"**Statistics graduate and junior data analyst with two years of hands-on work** in quick commerce, insurance and survey research. I write clean SQL, build dashboards teams open every week and check each number before it reaches a slide. I am now growing into experimentation and forecasting.",
	experience: [
		{
			company: "Greengrocer Go",
			position: "Junior Data Analyst",
			location: "Sydney (hybrid)",
			period: "Jun 2025 – Present",
			bullets: [
				"Built a daily stock-out dashboard in Looker Studio for 62 local warehouses; lost sales fell by 11% in two quarters.",
				"Analyzed 14 promo A/B tests with the growth team and stopped two campaigns that cost A$42,000 a month.",
			],
		},
		{
			company: "Banksia Mutual Insurance",
			position: "Data Analyst Intern",
			location: "Sydney",
			period: "Jul 2024 – Dec 2024",
			bullets: ["Cleaned 300,000 health-claim records and flagged 1,900 likely duplicates for review."],
		},
		{
			company: "Headland Survey Research",
			position: "Research Intern",
			location: "Newcastle",
			period: "Nov 2023 – Feb 2024",
			bullets: ["Weighted and analyzed a household survey of 1,200 respondents in R for a city transport report."],
		},
	],
	education: [
		{
			school: "UNSW Sydney",
			degree: "Bachelor of Science",
			area: "Statistics",
			grade: "Distinction average",
			location: "Sydney",
			period: "Feb 2022 – Dec 2024",
		},
	],
	projects: [
		{
			name: "Sydney air quality forecast",
			period: "2025",
			description:
				"Python and Streamlit app on two years of open sensor data; forecasts PM2.5 a day ahead within 9 µg/m³.",
		},
		{
			name: "Market food price dashboard",
			period: "2024",
			description:
				"Tableau Public dashboard of weekly fruit, vegetable and egg prices at 35 Sydney markets; 3,000+ views.",
		},
	],
	skills: [
		{ name: "Data", keywords: ["SQL", "Python (pandas)", "BigQuery"] },
		{ name: "Statistics", keywords: ["Regression", "A/B testing", "Survey weighting"] },
		{ name: "Visualization", keywords: ["Looker Studio", "Tableau", "R (ggplot2)"] },
	],
	certifications: [
		{ title: "Tableau Desktop Specialist", issuer: "Tableau", date: "2024" },
		{ title: "Google Cloud Certified Associate Data Practitioner", issuer: "Google Cloud", date: "2026" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Mandarin", fluency: "Fluent", level: 5 },
		{ language: "Korean", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
	columns: { projects: 2, skills: 3, certifications: 2, languages: 3 },
};
