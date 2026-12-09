import type { Persona } from "../persona";

/** Nusa: a performance marketer in Manchester. */
export const nusa: Persona = {
	name: "Jade Oyelaran",
	headline: "Digital Marketing Manager · Performance & Social",
	email: "jade.oyelaran@example.com",
	phone: "0161 496 0121",
	location: "Manchester",
	website: {
		url: "https://example.com",
		label: "jadeoyelaran.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/jade-oyelaran-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@jade.oyelaran.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Digital marketing manager with four years in paid ads, content and social for consumer brands.** I plan campaigns with clear targets, test new creative every week and move budget to where it sells. I have managed £1.6m in ad spend.",
	experience: [
		{
			company: "Homenook Furniture",
			position: "Digital Marketing Manager",
			location: "Manchester",
			period: "Mar 2024 – Present",
			bullets: [
				"Run Meta, Google and TikTok ads on £40,000 a month; ROAS up from 2.9 to 4.6 in a year.",
				"Weekly tests with 25 new creatives; cost per purchase down 38%.",
				"Grew Instagram and TikTok from 40,000 to 210,000 followers.",
			],
		},
		{
			company: "Cobbleyard Agency",
			position: "Junior Digital Marketing Manager",
			location: "Salford",
			period: "Sep 2022 – Feb 2024",
			bullets: [
				"Ran ads for nine clients in food, education and property on £300,000 a year.",
				"Cut cost per lead for a housebuilder from £35 to £15 with new landing pages.",
			],
		},
		{
			company: "Nana Pearl's Bakes",
			position: "Social Media Intern",
			location: "Stockport",
			period: "Jan 2022 – May 2022",
			bullets: ["Wrote and scheduled 150 posts; online orders up 60% during the internship."],
		},
	],
	education: [
		{
			school: "Manchester Metropolitan University",
			degree: "BA (Hons)",
			area: "Digital Media and Communications",
			grade: "2:1",
			location: "Manchester",
			period: "2019 – 2022",
		},
	],
	skills: [
		{
			name: "Paid Ads",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Content & Social",
			keywords: ["Copywriting", "Short-form video", "CapCut", "Canva"],
		},
		{
			name: "Analysis",
			keywords: ["GA4", "Looker Studio", "A/B testing", "Excel"],
		},
	],
	certifications: [
		{
			title: "Google Ads Search Certification",
			issuer: "Google",
			date: "2024",
		},
		{
			title: "Meta Certified Digital Marketing Associate",
			issuer: "Meta",
			date: "2023",
		},
		{
			title: "Google Analytics Certification",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2023",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Yoruba",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Korean",
			fluency: "Good",
			level: 3,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
