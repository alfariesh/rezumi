import type { Persona } from "../persona";

/** Horizon: the head of data analytics at an e-commerce marketplace in Chicago. */
export const horizon: Persona = {
	name: "David Okonkwo",
	headline: "Head of Data Analytics · E-commerce",
	email: "david.okonkwo@example.com",
	phone: "+1 312 555 0195",
	location: "Chicago, Illinois",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/david-okonkwo-data", link: "https://example.com" },
		{ icon: "github", text: "github.com/david-okonkwo-data", link: "https://example.com" },
	],
	summary:
		"**Analytics leader with twelve years in banking, logistics and e-commerce.** I build teams that answer the questions behind revenue: which promotions pay back, where demand is heading and what a change is really worth. I now run analytics for a marketplace of 9 million monthly buyers.",
	experience: [
		{
			company: "Wickerly",
			position: "Head of Data Analytics",
			location: "Chicago",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead 24 analysts and analytics engineers; grew the team from nine in 2022.",
				"Built a shared metrics layer on dbt and BigQuery, used by 1,800 people a week; cut warehouse query costs by 46%.",
				"Launched an experimentation platform running 220 tests a year, credited with $31 million in extra GMV in 2025.",
			],
		},
		{
			company: "Wickerly",
			position: "Analytics Lead, Marketplace",
			location: "Chicago",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Shipped seller-level demand forecasts; stock-outs fell by 23%.",
				"Designed the promo ROI model that allocates $9 million a quarter.",
			],
		},
		{
			company: "Crosstown Parcel",
			position: "Senior Data Analyst",
			location: "Chicago",
			period: "Jun 2016 – Dec 2019",
			bullets: [
				"Built a delivery-time model for 140 hubs; late parcels fell by 18%.",
				"Automated 35 weekly reports, saving regional teams 60 hours a week.",
			],
		},
		{
			company: "Lakeshore Horizon Bank",
			position: "Data Analyst, Credit Risk",
			location: "Milwaukee",
			period: "Aug 2013 – May 2016",
			bullets: [
				"Built an early-warning scorecard for 1.2 million credit cards; 30-day arrears fell by 0.8 percentage points.",
			],
		},
	],
	projects: [
		{
			name: "Smart coupon allocation",
			period: "2024",
			description:
				"Uplift model that targets coupons at buyers who would not order otherwise; same GMV on 28% less promo spend.",
		},
		{
			name: "Analytics Academy",
			period: "2023 – 2025",
			description:
				"Internal SQL and dashboard course; 420 product, marketing and operations staff certified in self-serve analysis.",
		},
	],
	education: [
		{
			school: "University of Wisconsin–Milwaukee",
			degree: "Bachelor of Science",
			area: "Statistics",
			grade: "GPA 3.64",
			location: "Milwaukee",
			period: "2009 – 2013",
		},
	],
	skills: [
		{ name: "Analytics", keywords: ["Experimentation", "Causal inference", "Forecasting", "Segmentation"] },
		{ name: "Data science", keywords: ["Uplift models", "Time series", "Credit scoring"] },
		{ name: "Leadership", keywords: ["Hiring", "OKRs", "Coaching", "Stakeholder management"] },
		{ name: "Tools", keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"] },
	],
	certifications: [
		{ title: "Google Cloud Professional Data Engineer", issuer: "Google Cloud", date: "2021" },
		{ title: "dbt Analytics Engineering Certification", issuer: "dbt Labs", date: "2023" },
		{ title: "Data-Driven Leadership", issuer: "Prairie Management Academy", date: "2024" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Igbo", fluency: "Professional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
