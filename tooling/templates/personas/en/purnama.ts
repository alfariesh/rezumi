import type { Persona } from "../persona";

/** Purnama: a senior relationship manager in private banking in Boston. */
export const purnama: Persona = {
	name: "Sophia Marchetti",
	headline: "Senior Relationship Manager · Private Banking",
	email: "s.marchetti@example.com",
	phone: "+1 617 555 0168",
	location: "Boston, Massachusetts",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/sophia-marchetti-pb", link: "https://example.com" }],
	summary:
		"**Private banker with fourteen years in wealth management**, now advising 48 families with combined assets of $1.4 billion. I build portfolios around a family’s goals, from business succession to a child’s education abroad, and keep clients for the long term: none of my top 20 relationships has left in five years.",
	experience: [
		{
			company: "Beacon & Thorne Private Bank",
			position: "Senior Relationship Manager, Private Banking",
			location: "Boston",
			period: "Jan 2022 – Present",
			bullets: [
				"Manage 48 ultra-high-net-worth families with $1.4B in assets; grew the book by 38% in three years.",
				"Brought in $210M of net new money in 2025, first among 26 private bankers.",
				"Coach three junior relationship managers; two promoted within 18 months.",
			],
		},
		{
			company: "Beacon & Thorne Private Bank",
			position: "Relationship Manager, Private Banking",
			location: "Boston",
			period: "Jul 2018 – Dec 2021",
			bullets: [
				"Grew an inherited book of 35 clients from $180M to $620M in assets.",
				"Built bond and fund portfolios with zero findings in four compliance audits.",
				"Introduced quarterly family reviews with tax and legal advisers, adopted by the whole desk in 2021.",
			],
		},
		{
			company: "Harbor Union Bank",
			position: "Relationship Manager, Premier Banking",
			location: "Providence",
			period: "Mar 2014 – Jun 2018",
			bullets: [
				"Served 220 premier clients holding $340M in deposits and funds; raised fee income by 52%.",
				"Ranked in the bank’s top three for investment referrals in 2016 and 2017.",
			],
		},
		{
			company: "Harbor Union Bank",
			position: "Graduate Program, Personal Banker",
			location: "Providence",
			period: "Aug 2011 – Feb 2014",
			bullets: ["Completed the graduate program, then grew branch deposits by $14 million."],
		},
	],
	education: [
		{
			school: "Babson College",
			degree: "Master of Business Administration",
			area: "Finance (evening)",
			location: "Wellesley",
			period: "2016 – 2018",
		},
		{
			school: "Boston College",
			degree: "Bachelor of Science",
			area: "Management",
			grade: "GPA 3.57",
			location: "Chestnut Hill",
			period: "2007 – 2011",
		},
	],
	awards: [
		{
			title: "Private Banker of the Year",
			awarder: "Beacon & Thorne Private Bank",
			date: "2024",
			description: "Highest growth and client retention across the bank’s private banking network.",
		},
		{
			title: "Best Net New Money",
			awarder: "Beacon & Thorne Private Bank",
			date: "2022",
			description: "$160 million of new client money in one year.",
		},
		{
			title: "President’s Club, Premier Banking",
			awarder: "Harbor Union Bank",
			date: "2016, 2017",
			description: "Top 2% of premier relationship managers, two years running.",
		},
	],
	skills: [
		{ name: "Wealth advisory", keywords: ["Portfolio construction", "Fixed income", "Succession planning"] },
		{ name: "Client growth", keywords: ["Prospecting", "Family office", "KYC & AML"] },
	],
	certifications: [
		{ title: "Series 7 and Series 66", issuer: "FINRA and NASAA", date: "2014" },
		{ title: "Certified Financial Planner", issuer: "CFP Board", date: "2020" },
		{ title: "Life Insurance Producer License", issuer: "Commonwealth of Massachusetts", date: "2019" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Italian", fluency: "Fluent", level: 5 },
		{ language: "Mandarin", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
