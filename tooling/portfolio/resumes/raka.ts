import type { Persona } from "../../templates/personas/persona";

/** Horizon: the head of data analytics at an e-commerce marketplace in Jakarta. */
export const raka: Persona = {
	photo: "horizon.jpg",
	name: "Raka Mahendra",
	headline: "Head of Data Analytics · E-commerce",
	email: "raka.mahendra@email.com",
	phone: "+62 811 5553 2690",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/rakamahendra", link: "https://linkedin.com/in/rakamahendra" },
		{ icon: "github", text: "github.com/rakamahendra", link: "https://github.com/rakamahendra" },
	],
	summary:
		"**Analytics leader with twelve years in banking, logistics and e-commerce.** I build teams that answer the questions behind revenue: which promotions pay back, where demand is heading and what a change is really worth. I now run analytics for a marketplace of 9 million monthly buyers.",
	experience: [
		{
			company: "Seranta",
			position: "Head of Data Analytics",
			location: "Jakarta",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead 24 analysts and analytics engineers; grew the team from nine in 2022.",
				"Built a shared metrics layer on dbt and BigQuery, used by 1,800 people a week; cut warehouse query costs by 46%.",
				"Launched an experimentation platform running 220 tests a year, credited with IDR 310 billion in extra GMV in 2025.",
			],
		},
		{
			company: "Seranta",
			position: "Analytics Lead, Marketplace",
			location: "Jakarta",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Shipped seller-level demand forecasts; stock-outs fell by 23%.",
				"Designed the promo ROI model that allocates IDR 90 billion a quarter.",
			],
		},
		{
			company: "Jalur Kirim",
			position: "Senior Data Analyst",
			location: "Jakarta",
			period: "Jun 2016 – Dec 2019",
			bullets: [
				"Built a delivery-time model for 140 hubs; late parcels fell by 18%.",
				"Automated 35 weekly reports, saving regional teams 60 hours a week.",
			],
		},
		{
			company: "Bank Cakrawala Nusantara",
			position: "Data Analyst, Credit Risk",
			location: "Jakarta",
			period: "Aug 2013 – May 2016",
			bullets: [
				"Built an early-warning scorecard for 1.2 million credit cards; 30-day arrears fell by 0.8 percentage points.",
			],
		},
	],
	projects: [
		{
			name: "Smart voucher allocation",
			period: "2024",
			description:
				"Uplift model that targets vouchers at buyers who would not order otherwise; same GMV on 28% less promo spend.",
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
			school: "IPB University",
			degree: "Bachelor of Statistics",
			area: "Statistics",
			grade: "GPA 3.64",
			location: "Bogor",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analytics",
			keywords: ["Experimentation", "Causal inference", "Forecasting", "Segmentation"],
		},
		{
			name: "Data science",
			keywords: ["Uplift models", "Time series", "Credit scoring"],
		},
		{
			name: "Leadership",
			keywords: ["Hiring", "OKR", "Coaching", "Stakeholder management"],
		},
		{ name: "Tools", keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"] },
	],
	certifications: [
		{ title: "Google Cloud Professional Data Engineer", issuer: "Google Cloud", date: "2021" },
		{ title: "dbt Analytics Engineering Certification", issuer: "dbt Labs", date: "2023" },
		{
			title: "Data-Driven Leadership",
			issuer: "Akademi Manajemen Nusantara",
			date: "2024",
		},
	],
	languages: [
		{ language: "Indonesian", fluency: "Native", level: 5 },
		{ language: "English", fluency: "Professional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
