import type { Persona } from "../persona";

/** Mozaik: a brand designer in Bristol. */
export const mozaik: Persona = {
	name: "Leon Hargreaves",
	headline: "Brand Designer · Identity, Packaging, Motion",
	email: "leon.hargreaves@example.com",
	phone: "0117 496 0129",
	location: "Bristol",
	website: {
		url: "https://example.com",
		label: "leonhargreaves.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/leon-hargreaves-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@leon.hargreaves.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Brand designer with seven years in visual identity** for food, retail and tech. I take brands from strategy workshops to logo, type and packaging through to short animations, and hand over guidelines that in-house teams actually use.",
	experience: [
		{
			company: "Backdoor Studio",
			position: "Senior Brand Designer",
			location: "Bristol",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead brand identity for 18 clients, from coffee roasters to a logistics app with 2 million users.",
				"Redesigned packaging for 22 snack products; sales up 35% in six months.",
			],
		},
		{
			company: "Crinklecrop Snacks",
			position: "In-house Graphic Designer",
			location: "Avonmouth",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Designed packaging and point-of-sale for 40 products in 1,500 shops.",
				"Produced 120 short ads a year and saved £75,000 in agency fees.",
			],
		},
		{
			company: "Gasferry Workshop",
			position: "Junior Designer",
			location: "Bristol",
			period: "Aug 2018 – Dec 2019",
			bullets: ["Logos, menus and signage for over 30 cafés and shops."],
		},
	],
	projects: [
		{
			name: "A New Look for Mendip Coffee Roasters",
			period: "2024",
			description: "Brand, packaging and an animated logo for nine cafés; online sales doubled within a year.",
		},
		{
			name: "Riverside Craft Market Identity",
			period: "2023",
			description: "Posters, 60 signs and animations for a three-day market with 25,000 visitors.",
		},
	],
	education: [
		{
			school: "Falmouth University",
			degree: "BA (Hons)",
			area: "Graphic Design",
			grade: "First-class honours",
			location: "Falmouth",
			period: "2015 – 2018",
		},
	],
	skills: [
		{
			name: "Identity",
			keywords: ["Logo design", "Type systems", "Guidelines"],
		},
		{
			name: "Packaging",
			keywords: ["Dielines", "Print production", "Mock-ups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Logo animation", "Lottie"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Best Visual Identity",
			awarder: "Harbourside Graphic Awards",
			date: "2024",
		},
		{
			title: "Gold, Food Packaging",
			awarder: "West Country Packaging Awards",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 2,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
