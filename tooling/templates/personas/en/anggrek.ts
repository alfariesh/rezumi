import type { Persona } from "../persona";

/** Anggrek: a guest experience director at a boutique resort group in Byron Bay. */
export const anggrek: Persona = {
	name: "Amelia Rose Hartley",
	headline: "Director of Guest Experience · Boutique Resorts",
	email: "amelia.hartley@example.com",
	phone: "+61 491 570 157",
	location: "Byron Bay, Australia",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/amelia-hartley-guest", link: "https://example.com" }],
	summary:
		"**Hospitality leader with fourteen years in luxury and boutique hotels across New South Wales, Queensland and Tasmania.** I run guest experience for five resorts, turning a relaxed coastal welcome into service standards a team can deliver every day. Guest scores, repeat stays and staff retention are the numbers I answer for.",
	experience: [
		{
			company: "Saltpan & Fig Resorts",
			position: "Director of Guest Experience",
			location: "Byron Bay",
			period: "Apr 2021 – Present",
			bullets: [
				"Lead guest experience across five resorts and 212 villas and suites, with 9 managers and 140 front-of-house staff.",
				"Raised the group’s average review score from 9.1 to 9.6 and repeat stays from 18% to 31% in three years.",
			],
		},
		{
			company: "Coral Lantern Hotels",
			position: "Guest Relations & Front Office Manager",
			location: "Port Douglas",
			period: "Jan 2016 – Mar 2021",
			bullets: [
				"Opened a 64-room beachfront hotel; reached 82% occupancy and a 4.8 guest rating in its first full year.",
			],
		},
		{
			company: "The Old Customs House Hotel",
			position: "Guest Relations Officer",
			location: "Hobart",
			period: "Aug 2012 – Dec 2015",
			bullets: [
				"Hosted 300+ VIP and wedding groups a year; trained 25 new staff in heritage tours and guest etiquette.",
			],
		},
	],
	education: [
		{
			school: "Griffith University",
			degree: "Master of Business",
			area: "International Tourism and Hotel Management",
			grade: "GPA 6.4 / 7.0",
			location: "Gold Coast",
			period: "2018 – 2020",
		},
		{
			school: "University of Tasmania",
			degree: "Bachelor of Business",
			area: "Tourism Management",
			grade: "Distinction average",
			location: "Hobart",
			period: "2009 – 2012",
		},
	],
	skills: [
		{ name: "Guest experience", keywords: ["Service design", "Luxury standards", "Service recovery"] },
		{ name: "Leadership", keywords: ["Staff training", "Multi-property teams", "Budgeting"] },
		{ name: "Systems", keywords: ["Opera PMS", "Revinate", "ReviewPro"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "French", fluency: "Fluent", level: 5 },
		{ language: "Japanese", fluency: "Conversational", level: 3 },
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{ title: "Hotel Leadership Program", issuer: "Southern Hospitality Institute", date: "2019" },
	],
	awards: [
		{
			title: "Best Guest Experience, Boutique Resort Group",
			awarder: "Pacific Coast Hospitality Awards",
			date: "2025",
		},
	],
	columns: { skills: 3, languages: 3, certifications: 2 },
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
