import type { Persona } from "../../templates/personas/persona";

/** Purnama: a senior relationship manager in private banking in Jakarta. */
export const anindya: Persona = {
	photo: "purnama.jpg",
	name: "Anindya Dewi",
	headline: "Senior Relationship Manager · Private Banking",
	email: "anindya.dewi@email.com",
	phone: "+62 815 5556 0937",
	location: "Jakarta, Indonesia",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/anindyadewi", link: "https://linkedin.com/in/anindyadewi" }],
	summary:
		"**Private banker with fourteen years in wealth management**, now advising 48 families with combined assets of IDR 4.6 trillion. I build portfolios around a family’s goals, from business succession to a child’s education abroad, and keep clients for the long term: none of my top 20 relationships has left in five years.",
	experience: [
		{
			company: "Bank Karsa Utama",
			position: "Senior Relationship Manager, Private Banking",
			location: "Jakarta",
			period: "Jan 2022 – Present",
			bullets: [
				"Manage 48 ultra-high-net-worth families with IDR 4.6T in assets; grew the book by 38% in three years.",
				"Brought in IDR 1.2T of net new money in 2025, first among 26 private bankers.",
				"Coach three junior relationship managers; two promoted within 18 months.",
			],
		},
		{
			company: "Bank Karsa Utama",
			position: "Relationship Manager, Private Banking",
			location: "Jakarta",
			period: "Jul 2018 – Dec 2021",
			bullets: [
				"Grew an inherited book of 35 clients from IDR 0.6T to IDR 2.1T in assets.",
				"Built bond and fund portfolios with zero findings in four compliance audits.",
				"Introduced quarterly family reviews with tax and legal advisers, adopted by the whole desk in 2021.",
			],
		},
		{
			company: "Bank Samudra Raya",
			position: "Relationship Manager, Priority Banking",
			location: "Jakarta",
			period: "Mar 2014 – Jun 2018",
			bullets: [
				"Served 220 priority clients holding IDR 1.3T in funds; raised fee income by 52%.",
				"Ranked in the national top three for bancassurance sales in 2016 and 2017.",
			],
		},
		{
			company: "Bank Samudra Raya",
			position: "Officer Development Program, Personal Banker",
			location: "Jakarta",
			period: "Aug 2011 – Feb 2014",
			bullets: ["Completed the officer programme, then grew branch funds by IDR 85 billion."],
		},
	],
	education: [
		{
			school: "Universitas Prasetiya Mulya",
			degree: "Master of Management",
			area: "Finance (executive)",
			location: "Jakarta",
			period: "2016 – 2018",
		},
		{
			school: "Universitas Indonesia",
			degree: "Bachelor of Economics",
			area: "Management",
			grade: "GPA 3.57",
			location: "Depok",
			period: "2007 – 2011",
		},
	],
	awards: [
		{
			title: "Private Banker of the Year",
			awarder: "Bank Karsa Utama",
			date: "2024",
			description: "Highest growth and client retention across the bank’s private banking network.",
		},
		{
			title: "Best Net New Money",
			awarder: "Bank Karsa Utama",
			date: "2022",
			description: "IDR 640 billion of new client money in one year.",
		},
		{
			title: "President’s Club, Priority Banking",
			awarder: "Bank Samudra Raya",
			date: "2016, 2017",
			description: "Top 2% of priority relationship managers nationwide, two years running.",
		},
	],
	skills: [
		{
			name: "Wealth advisory",
			keywords: ["Portfolio construction", "Fixed income", "Succession planning"],
		},
		{
			name: "Client growth",
			keywords: ["Prospecting", "Family office", "KYC & AML"],
		},
	],
	certifications: [
		{ title: "WMI Licence", issuer: "OJK", date: "2019" },
		{ title: "Certified Financial Planner", issuer: "FPSB Indonesia", date: "2020" },
		{
			title: "Life Insurance Agent Licence",
			issuer: "Asosiasi Asuransi Jiwa Nusantara",
			date: "2014",
		},
	],
	languages: [
		{ language: "Indonesian", fluency: "Native", level: 5 },
		{ language: "English", fluency: "Fluent", level: 5 },
		{ language: "Mandarin", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
