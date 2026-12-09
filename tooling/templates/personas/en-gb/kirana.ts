import type { Persona } from "../persona";

/** Kirana: a brand designer in Sheffield. */
export const kirana: Persona = {
	name: "Holly Ainsworth",
	headline: "Brand & Graphic Designer",
	email: "holly.ainsworth@example.com",
	phone: "0114 496 0142",
	location: "Sheffield",
	website: {
		url: "https://example.com",
		label: "hollyainsworth.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/holly-ainsworth-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/holly-ainsworth-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Brand designer with nine years in food, drink and lifestyle.** From a single brief I build clear visual systems, from logo to packaging, and keep them consistent as the brand grows. Two design awards for work with small independent businesses.",
	experience: [
		{
			company: "Studio Hartshead",
			position: "Senior Brand Designer",
			location: "Sheffield",
			period: "Mar 2022 – Present",
			bullets: [
				"Led over 25 brand projects, from boutique hotels to a coffee chain with 40 branches.",
				"Rebranded a Peak District skincare label; stockists grew from 12 to 85 in a year.",
				"Built a brand guidelines template; handovers done in a week, not three.",
			],
		},
		{
			company: "Foxglove & Finch Agency",
			position: "Graphic Designer",
			location: "Leeds",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Designed campaigns and social content for ten brands; one reached 6 million people.",
				"Built a shared illustration library and halved production time.",
			],
		},
		{
			company: "Wicker Arches Roasting Co.",
			position: "Graphic Designer",
			location: "Sheffield",
			period: "Feb 2017 – Jun 2019",
			bullets: ["Designed packaging for 18 coffees and menus for 6 cafés."],
		},
	],
	projects: [
		{
			name: "Woven Together: Brand Identity",
			period: "2024",
			description: "Logo, packaging and a pop-up shop for a co-operative of 120 weavers; sales doubled.",
		},
		{
			name: "Old Market Food Trail Signage",
			period: "2023",
			description: "Map, signs and icons for a 3 km food trail with 9,000 visitors a month.",
		},
	],
	education: [
		{
			school: "Sheffield Hallam University",
			degree: "BA (Hons)",
			area: "Graphic Design",
			grade: "First-class honours",
			location: "Sheffield",
			period: "2013 – 2016",
		},
	],
	awards: [
		{
			title: "Gold, Packaging Design",
			awarder: "Steel City Design Awards",
			date: "2024",
		},
		{
			title: "Best Brand, Small Business",
			awarder: "Don Valley Graphics Week",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Brand",
			keywords: ["Visual identity", "Brand guidelines", "Art direction"],
		},
		{
			name: "Design",
			keywords: ["Packaging", "Typography", "Illustration", "Signage"],
		},
		{
			name: "Production",
			keywords: ["Prepress", "Colour management", "Mock-ups"],
		},
		{
			name: "Tools",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{
			title: "Adobe Certified Professional: Illustrator",
			issuer: "Adobe",
			date: "2021",
		},
		{
			title: "Brand Strategy Foundations",
			issuer: "Open Brand School",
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
			language: "Italian",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Japanese",
			fluency: "Good",
			level: 3,
		},
	],
	interests: [
		{
			name: "Calligraphy",
		},
		{
			name: "Vintage textiles",
		},
		{
			name: "Ceramics",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
