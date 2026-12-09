import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Nebraska. */
export const pilar: Persona = {
	name: "Samuel Dawson",
	headline: "Credit Risk Manager · Regional & Farm Banking",
	email: "samuel.dawson@example.com",
	phone: "+1 402 555 0159",
	location: "Omaha, Nebraska",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/samuel-dawson-risk", link: "https://example.com" }],
	summary:
		"**Credit risk manager with fourteen years in regional, commercial and community banking.** I run credit risk for a regional bank with a $3.8 billion loan book, from scorecards and limits to the reports the board and regulators read. My aim: keep lending to small businesses and farms growing while bad loans stay low.",
	experience: [
		{
			company: "Goldenrod Fork Regional Bank",
			position: "Credit Risk Manager",
			location: "Omaha",
			period: "Jun 2021 – Present",
			bullets: [
				"Lead a team of 8 analysts overseeing a $3.8 billion portfolio across 46 branches.",
				"Brought nonperforming loans down from 2.4% to 1.1% in three years with an early-warning watchlist and tighter small-business limits.",
				"Built the bank’s first application scorecard for personal loans; approval time fell from five days to one.",
			],
		},
		{
			company: "Haymow Commercial Bank",
			position: "Senior Credit Analyst, Small Business",
			location: "Des Moines",
			period: "Mar 2016 – May 2021",
			bullets: [
				"Reviewed 600+ small-business and commercial loan proposals worth $740 million; 94% of my recommendations were upheld by the credit committee.",
				"Restructured 180 pandemic-hit loans; 86% were back to current within a year.",
			],
		},
		{
			company: "Windbreak Community Bank",
			position: "Loan Officer",
			location: "Kearney",
			period: "Aug 2012 – Feb 2016",
			bullets: ["Managed 350 small-business and farm loans; kept arrears under 2% for three years running."],
		},
	],
	education: [
		{
			school: "Creighton University",
			degree: "Master of Business Administration",
			area: "Finance",
			grade: "GPA 3.82",
			location: "Omaha",
			period: "2022 – 2024",
		},
		{
			school: "University of Nebraska–Lincoln",
			degree: "Bachelor of Science",
			area: "Accounting",
			grade: "GPA 3.61",
			location: "Lincoln",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{ title: "Credit Risk Certification (CRC)", issuer: "Risk Management Association", date: "2022" },
		{ title: "Financial Risk Manager (FRM)", issuer: "GARP", date: "2020" },
		{ title: "Small-Business Credit Analysis", issuer: "Heartland Banking Institute", date: "2017" },
		{ title: "Basel III Credit Risk Modeling", issuer: "Midwest Risk Academy", date: "2023" },
	],
	skills: [
		{ name: "Credit risk", keywords: ["Scorecards", "Limit setting", "Stress testing", "CECL"] },
		{ name: "Regulation", keywords: ["Call reports", "Basel III", "FDIC exams"] },
		{ name: "Tools", keywords: ["SQL", "Python", "SAS", "Excel"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "Czech", fluency: "Conversational", level: 3 },
	],
	columns: { certifications: 2, skills: 3, languages: 3 },
	layout: { main: ["summary", "experience", "education", "certifications"], sidebar: ["skills", "languages"] },
};
