import type { Persona } from "../persona";

/** Selaras, the split header: a former management consultant leading product strategy at a London lending fintech. */
export const selaras: Persona = {
	name: "Nikhil Kapoor",
	headline: "Product Strategy Lead · Fintech & SME Lending",
	email: "nikhil.kapoor@example.com",
	phone: "+44 20 7946 0358",
	location: "London, United Kingdom",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/nikhil-kapoor-sme", link: "https://example.com" }],
	summary:
		"**Product strategist with twelve years across management consulting and fintech.** I size the market, build the business case and turn it into a roadmap of clear bets, then stay close to delivery until the numbers move. I now shape loan products that put £320 million a year into small firms.",
	experience: [
		{
			company: "Ledgerbridge",
			position: "Product Strategy Lead",
			location: "London",
			period: "Jun 2023 – Present",
			bullets: [
				"Own strategy for invoice financing and working-capital loans; yearly lending grew from £90 million to £320 million.",
				"Built risk-based pricing with the credit team; 90-day defaults fell from 4.1% to 2.6% while approvals rose 18%.",
			],
		},
		{
			company: "Ashcombe Strategy Group",
			position: "Engagement Manager",
			location: "London & Dublin",
			period: "Sep 2019 – May 2023",
			bullets: [
				"Led 11 engagements for banks, insurers and e-wallets in the UK and Ireland, with teams of up to 8 consultants.",
				"Designed a digital lending blueprint for a regional bank; its SME loan book grew 27% in the first year.",
			],
		},
		{
			company: "Ashcombe Strategy Group",
			position: "Business Analyst, then Consultant",
			location: "London",
			period: "Aug 2013 – Jun 2018",
			bullets: [
				"Built market models and cost programs for 15 banks, telecoms and retailers; one saved £21 million a year.",
			],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "Master of Business Administration",
			area: "Business Administration",
			location: "Fontainebleau & Singapore",
			period: "2018 – 2019",
		},
		{
			school: "University of Warwick",
			degree: "Bachelor of Science",
			area: "Economics",
			grade: "First-class honors",
			location: "Coventry",
			period: "2010 – 2013",
		},
	],
	skills: [
		{ name: "Strategy", keywords: ["Market sizing", "Business case", "Pricing", "OKRs"] },
		{ name: "Fintech & risk", keywords: ["Credit risk", "Unit economics", "FCA regulation"] },
		{ name: "Tools", keywords: ["SQL", "Excel", "Tableau", "Jira"] },
	],
	certifications: [
		{ title: "Financial Risk Manager (FRM)", issuer: "GARP", date: "2021" },
		{ title: "Professional Scrum Product Owner I", issuer: "Scrum.org", date: "2023" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Hindi", fluency: "Fluent", level: 5 },
		{ language: "French", fluency: "Professional", level: 4 },
	],
	columns: { skills: 3, certifications: 2, languages: 3 },
	layout: { main: ["summary", "experience", "education"], sidebar: ["skills", "certifications", "languages"] },
};
