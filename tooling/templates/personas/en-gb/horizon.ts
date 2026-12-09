import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in London. */
export const horizon: Persona = {
	name: "Vikram Bhandari",
	headline: "Head of Data Analytics · E-commerce",
	email: "vikram.bhandari@example.com",
	phone: "020 7946 0120",
	location: "London",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/vikram-bhandari-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/vikram-bhandari-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Head of analytics with twelve years in banking, logistics and e-commerce.** I build teams that answer revenue questions: which promotions pay off, where demand is moving and what a change really did. Now at an online marketplace with 9 million shoppers a month.",
	experience: [
		{
			company: "Marketfold",
			position: "Head of Data Analytics",
			location: "London",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead 24 analysts and analytics engineers; grew the team from nine people since 2022.",
				"Single metrics layer in dbt and BigQuery for 1,800 weekly users; query costs down 46%.",
				"Launched an experimentation platform running 220 tests a year; £21m incremental revenue in 2025.",
			],
		},
		{
			company: "Marketfold",
			position: "Analytics Team Lead, Marketplace",
			location: "London",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Introduced sales forecasts for every seller; stockouts down 23%.",
				"Built the promotion ROI model that governs £6m every quarter.",
			],
		},
		{
			company: "Crateway Logistics",
			position: "Senior Data Analyst",
			location: "Milton Keynes",
			period: "Jun 2016 – Dec 2019",
			bullets: [
				"Delivery time model for 140 depots; late parcels down 18%.",
				"Automated 35 weekly reports, saving 60 working hours a week.",
			],
		},
		{
			company: "Wexcombe Bank",
			position: "Data Analyst, Credit Risk",
			location: "London",
			period: "Aug 2013 – May 2016",
			bullets: ["Built an early-warning model for 1.2 million credit cards; arrears down 0.8 percentage points."],
		},
	],
	projects: [
		{
			name: "Targeted Vouchers",
			period: "2024",
			description: "Uplift model for shoppers who only buy with a voucher; same revenue on 28% less promo budget.",
		},
		{
			name: "Analytics Academy",
			period: "2023 – 2025",
			description: "In-house SQL and dashboard courses; 420 staff trained.",
		},
	],
	education: [
		{
			school: "University College London",
			degree: "BSc (Hons)",
			area: "Economics and Statistics",
			grade: "First-class honours",
			location: "London",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Analytics",
			keywords: ["Experimentation", "Causal inference", "Forecasting", "Segmentation"],
		},
		{
			name: "Data Science",
			keywords: ["Uplift models", "Time series", "Credit scoring"],
		},
		{
			name: "Leadership",
			keywords: ["Hiring", "OKRs", "Mentoring", "Stakeholders"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Data-Led Leadership",
			issuer: "Tarnside Management Academy",
			date: "2024",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Hindi",
			fluency: "Fluent",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
