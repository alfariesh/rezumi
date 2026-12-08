import type { Persona } from "../persona";

/** Tunas, the first-job page: an Information Systems graduate in Ohio looking for a data analyst role. */
export const tunas: Persona = {
	name: "Ethan Brooks",
	headline: "Information Systems Graduate · Data Analyst",
	email: "ethan.brooks@example.com",
	phone: "+1 614 555 0176",
	location: "Columbus, Ohio",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/ethan-brooks-data", link: "https://example.com" },
		{ icon: "github", text: "github.com/ethan-brooks-data", link: "https://example.com" },
	],
	summary:
		"**Recent Information Systems graduate looking for a first role as a data or business analyst.** Two internships taught me to clean messy data, build dashboards people actually open and explain the numbers to non-technical teams. Quick learner, comfortable with SQL, Python and Power BI.",
	education: [
		{
			school: "The Ohio State University",
			degree: "Bachelor of Science",
			area: "Information Systems",
			grade: "GPA 3.68 / 4.00",
			location: "Columbus",
			period: "Aug 2022 – May 2026",
			description:
				"Capstone: forecasting weekly demand for 1,200 grocery items with gradient boosting, 14% more accurate than the store’s moving average.",
		},
	],
	experience: [
		{
			company: "Buckthorn Market",
			position: "Data Analyst Intern",
			location: "Columbus (hybrid)",
			period: "Jan 2026 – May 2026",
			bullets: [
				"Built a Power BI dashboard on seller performance for 3,400 merchants, now reviewed weekly by the category team.",
				"Wrote SQL checks that caught duplicate orders worth $12,000 in one quarter.",
				"Presented monthly insights to the category lead; two of my recommendations went into the Q3 promo plan.",
			],
		},
		{
			company: "Great Lakes Freightways",
			position: "Business Analyst Intern",
			location: "Cleveland",
			period: "Jun 2025 – Aug 2025",
			bullets: [
				"Mapped the warehouse returns process with 12 staff interviews; the new flow cut handling time by 20%.",
				"Wrote the user requirements for a returns tracking form that IT built in the next sprint.",
			],
		},
	],
	projects: [
		{
			name: "Sales dashboard for small shops",
			period: "2025",
			description: "Google Sheets and Looker Studio dashboard for 15 food trucks in a campus community program.",
		},
		{
			name: "Public transit ridership analysis",
			period: "2024",
			description: "Python analysis of 2 million open-data trips; placed 2nd of 48 teams in a campus data competition.",
		},
	],
	volunteer: [
		{
			organization: "Information Systems Student Association",
			location: "Columbus",
			period: "2023 – 2024",
			description:
				"Head of Research & Data: ran a student survey of 900 respondents and a free SQL class for 120 freshmen.",
		},
	],
	certifications: [
		{ title: "Google Data Analytics Professional Certificate", issuer: "Google", date: "2025" },
		{ title: "Power BI Data Analyst Associate", issuer: "Microsoft", date: "2026" },
	],
	skills: [
		{ name: "Data", keywords: ["SQL", "Python (pandas)", "Excel"] },
		{ name: "Visualization", keywords: ["Power BI", "Looker Studio", "Tableau"] },
		{ name: "Analysis", keywords: ["Process mapping", "Forecasting", "A/B testing"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "German", fluency: "Basic", level: 2 },
	],
	titles: { volunteer: "Campus Leadership" },
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
	columns: { projects: 2, certifications: 2, skills: 3, languages: 3 },
};
