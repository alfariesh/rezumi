import type { Persona } from "../persona";

/** Purnama: a private banker in Birmingham. */
export const purnama: Persona = {
	name: "Harriet Kaur-Bains",
	headline: "Senior Relationship Manager · Private Banking",
	email: "harriet.kaurbains@example.com",
	phone: "0121 496 0188",
	location: "Birmingham",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/harriet-kaur-bains",
			link: "https://example.com",
		},
	],
	summary:
		"**Private banker with fourteen years in wealth management**, now looking after 48 families with combined assets of £950m. I shape portfolios around each family's goals, from business succession to school fees. I have not lost one of my 20 largest relationships in five years.",
	experience: [
		{
			company: "Edgbaston Ward Private Bank",
			position: "Senior Relationship Manager, Private Banking",
			location: "Birmingham",
			period: "Jan 2022 – Present",
			bullets: [
				"Manage 48 high-net-worth families with £950m; assets under management up 38% in three years.",
				"Brought in £140m of net new money in 2025, first out of 26.",
				"Mentor three junior bankers; two promoted within 18 months.",
			],
		},
		{
			company: "Edgbaston Ward Private Bank",
			position: "Relationship Manager, Private Banking",
			location: "Birmingham",
			period: "Jul 2018 – Dec 2021",
			bullets: [
				"Grew an inherited book of 35 clients from £125m to £420m.",
				"Bond and fund portfolios with no findings across four audits.",
				"Introduced quarterly meetings with clients' tax advisers and solicitors.",
			],
		},
		{
			company: "Severn Shire Bank",
			position: "Premier Client Manager",
			location: "Worcester",
			period: "Mar 2014 – Jun 2018",
			bullets: [
				"Looked after 220 premier clients with £230m; fee income up 52%.",
				"One of the bank's top three managers in 2016 and 2017.",
			],
		},
		{
			company: "Severn Shire Bank",
			position: "Graduate Trainee, then Banking Officer",
			location: "Worcester",
			period: "Aug 2011 – Feb 2014",
			bullets: ["Completed the graduate scheme; branch deposits up £9m."],
		},
	],
	education: [
		{
			school: "Aston University",
			degree: "MBA",
			area: "Finance (part-time)",
			location: "Birmingham",
			period: "2016 – 2018",
		},
		{
			school: "University of Birmingham",
			degree: "BSc (Hons)",
			area: "Economics",
			grade: "2:1",
			location: "Birmingham",
			period: "2008 – 2011",
		},
	],
	awards: [
		{
			title: "Private Banker of the Year",
			awarder: "Edgbaston Ward Private Bank",
			date: "2024",
			description: "Best client growth and retention in private banking.",
		},
		{
			title: "Most New Money",
			awarder: "Edgbaston Ward Private Bank",
			date: "2022",
			description: "£110m of new client money in a single year.",
		},
		{
			title: "Top Performers' Club",
			awarder: "Severn Shire Bank",
			date: "2016, 2017",
			description: "Two years running in the top 2% of managers.",
		},
	],
	skills: [
		{
			name: "Wealth Management",
			keywords: ["Portfolio construction", "Bonds", "Succession planning"],
		},
		{
			name: "Client Development",
			keywords: ["Prospecting", "Family offices", "AML"],
		},
	],
	certifications: [
		{
			title: "Chartered Wealth Manager",
			issuer: "CISI",
			date: "2020",
		},
		{
			title: "Investment Management Certificate",
			issuer: "CFA Society of the UK",
			date: "2014",
		},
		{
			title: "Diploma in Regulated Financial Planning",
			issuer: "Chartered Insurance Institute",
			date: "2019",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Punjabi",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "French",
			fluency: "Good",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
