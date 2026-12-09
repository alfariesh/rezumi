import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Newcastle upon Tyne. */
export const tunas: Persona = {
	name: "Kwame Asante",
	headline: "Information Systems Graduate · Data Analyst",
	email: "kwame.asante@example.com",
	phone: "07700 900144",
	location: "Newcastle upon Tyne",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/kwame-asante-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/kwame-asante-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Information systems graduate looking for a first role as a data or business analyst.** Through a placement and part-time work I have learnt to clean messy data, build dashboards people actually use, and explain the numbers plainly. Confident with SQL, Python and Power BI.",
	education: [
		{
			school: "Newcastle University",
			degree: "BSc (Hons)",
			area: "Information Systems",
			grade: "First-class honours",
			location: "Newcastle upon Tyne",
			period: "2022 – 2026",
			description:
				"Dissertation: weekly sales forecasts for 1,200 grocery lines using gradient boosting, 14% more accurate than a moving average.",
		},
	],
	experience: [
		{
			company: "Tynebasket",
			position: "Part-time Data Analyst",
			location: "Newcastle (hybrid)",
			period: "Oct 2025 – Mar 2026",
			bullets: [
				"Built a Power BI dashboard on 3,400 suppliers, used by the buying team every week.",
				"Wrote SQL checks that uncovered £38,000 of duplicate orders in a single quarter.",
				"Presented monthly analysis; two recommendations went into promotion planning.",
			],
		},
		{
			company: "Wearmouth Freight Lines",
			position: "Business Analyst Placement",
			location: "Sunderland",
			period: "Jul 2025 – Sep 2025",
			bullets: [
				"Mapped the returns process through 12 warehouse interviews; processing time down 20%.",
				"Wrote requirements for a returns form that IT built in the following sprint.",
			],
		},
	],
	projects: [
		{
			name: "Small Shop Sales Dashboard",
			period: "2025",
			description: "Google Sheets and Looker Studio dashboard for 15 takeaways on a local high street.",
		},
		{
			name: "City Bus Data Analysis",
			period: "2024",
			description: "Python analysis of 2 million open journey records; 2nd of 48 teams in a university hackathon.",
		},
	],
	volunteer: [
		{
			organization: "Information Systems Society",
			location: "Newcastle",
			period: "2023 – 2024",
			description: "Led the data team: a survey of 900 students and a free SQL course for 120 first-years.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Data",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualisation",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Analysis",
			keywords: ["Process mapping", "Forecasting", "A/B testing"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Twi",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "French",
			fluency: "Basic",
			level: 2,
		},
	],
	titles: {
		volunteer: "Involvement",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
