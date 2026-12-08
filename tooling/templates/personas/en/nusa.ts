import type { Persona } from "../persona";

/** Nusa, the bold page: a digital marketing specialist at a home-goods brand in Atlanta. */
export const nusa: Persona = {
	name: "Kayla Robinson",
	headline: "Digital Marketing Specialist · Performance & Social",
	email: "kayla.robinson@example.com",
	phone: "+1 404 555 0121",
	location: "Atlanta, Georgia",
	website: { url: "https://example.com", label: "kaylarobinson.example" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/kayla-robinson-growth", link: "https://example.com" },
		{ icon: "instagram", text: "@kayla.robinson.growth", link: "https://example.com" },
	],
	summary:
		"**Digital marketer with four years running paid ads, content and social for consumer brands.** I plan campaigns around clear targets, test new creative every week and move budget to what sells. I have managed $2.4 million in ad spend across Meta, Google and TikTok.",
	experience: [
		{
			company: "Peachtree & Pine Home",
			position: "Digital Marketing Specialist",
			location: "Atlanta",
			period: "Mar 2024 – Present",
			bullets: [
				"Run Meta, Google and TikTok ads on a $60,000 monthly budget; return on ad spend rose from 2.9 to 4.6 in a year.",
				"Set up weekly creative tests with the design team: 25 new ads a week, cost per purchase down 38%.",
				"Grew Instagram and TikTok from 40,000 to 210,000 followers with short videos and creator collaborations.",
			],
		},
		{
			company: "Ninth Switch Media",
			position: "Digital Marketing Coordinator",
			location: "Atlanta",
			period: "Sep 2022 – Feb 2024",
			bullets: [
				"Managed paid social and search for 9 clients in food, education and real estate, with $450,000 in yearly spend.",
				"Cut a home builder’s cost per lead from $48 to $21 with new landing pages and audience tests.",
			],
		},
		{
			company: "Miss Dottie’s Kitchen",
			position: "Social Media Intern",
			location: "Decatur",
			period: "Jan 2022 – May 2022",
			bullets: [
				"Wrote and scheduled 150 posts for a home-cooked food brand; online orders grew 60% during the internship.",
			],
		},
	],
	education: [
		{
			school: "Georgia State University",
			degree: "Bachelor of Arts",
			area: "Communication",
			grade: "GPA 3.61",
			location: "Atlanta",
			period: "2018 – 2022",
		},
	],
	skills: [
		{ name: "Paid media", keywords: ["Meta Ads", "Google Ads", "TikTok Ads"] },
		{ name: "Content & social", keywords: ["Copywriting", "Short-form video", "CapCut", "Canva"] },
		{ name: "Analytics", keywords: ["GA4", "Looker Studio", "A/B testing", "Excel"] },
	],
	certifications: [
		{ title: "Google Ads Search Certification", issuer: "Google", date: "2024" },
		{ title: "Meta Certified Digital Marketing Associate", issuer: "Meta", date: "2023" },
		{ title: "Google Analytics Certification", issuer: "Google", date: "2025" },
		{ title: "Content Marketing Certification", issuer: "HubSpot Academy", date: "2023" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "French", fluency: "Conversational", level: 3 },
	],
	columns: { skills: 3, certifications: 2, languages: 3 },
	layout: { main: ["summary", "experience", "education"], sidebar: ["skills", "certifications", "languages"] },
};
