import type { Persona } from "../persona";

/** Kirana, the soft left sidebar: a brand and visual designer at a studio in Melbourne. */
export const kirana: Persona = {
	name: "Chloe Nguyen",
	headline: "Brand & Visual Designer",
	email: "chloe.nguyen@example.com",
	phone: "+61 491 570 156",
	location: "Melbourne, Australia",
	website: { url: "https://example.com", label: "chloenguyen.example" },
	details: [
		{ icon: "behance-02", text: "behance.net/chloe-nguyen-brand", link: "https://example.com" },
		{ icon: "dribbble", text: "dribbble.com/chloe-nguyen-brand", link: "https://example.com" },
	],
	summary:
		"**Brand designer with nine years shaping identities for hospitality, food and lifestyle brands.** I turn a brief into a clear visual system, from logo and type to packaging and signage, and keep it consistent as a brand grows. My work for small makers has won two national design awards.",
	experience: [
		{
			company: "Saltbrush Studio",
			position: "Senior Brand Designer",
			location: "Melbourne",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead identity projects for 25+ clients, from boutique hotels to a 40-store coffee chain.",
				"Rebranded a Tasmanian skincare label; stockists grew from 12 to 85 in a year.",
				"Built the studio’s brand-guideline template; handover fell from three weeks to one.",
			],
		},
		{
			company: "Tidewater Digital",
			position: "Visual Designer",
			location: "Sydney",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Designed campaigns and social content for 10 retail and food brands; one campaign reached 6 million people.",
				"Created a shared illustration library that halved monthly content production time.",
			],
		},
		{
			company: "Magpie Lane Coffee",
			position: "Graphic Designer",
			location: "Melbourne",
			period: "Feb 2017 – Jun 2019",
			bullets: ["Designed packaging for 18 coffee products and menus for 6 cafés, in-house."],
		},
	],
	projects: [
		{
			name: "Loom & Field identity",
			period: "2024",
			description:
				"Identity, packaging and pop-up store for a weaving cooperative of 120 makers; sales doubled at its first design fair.",
		},
		{
			name: "Harbor Food Walk wayfinding",
			period: "2023",
			description: "Map, signage and icon set for a 3 km food trail used by about 9,000 visitors a month.",
		},
	],
	education: [
		{
			school: "RMIT University",
			degree: "Bachelor of Design",
			area: "Communication Design",
			grade: "GPA 3.7",
			location: "Melbourne",
			period: "2013 – 2016",
		},
	],
	awards: [
		{ title: "Gold, Packaging Design", awarder: "Southern Design Awards", date: "2024" },
		{ title: "Best Brand Identity, Small Business", awarder: "Festival of Graphic Arts", date: "2023" },
	],
	skills: [
		{ name: "Brand", keywords: ["Identity systems", "Brand guidelines", "Art direction"] },
		{ name: "Design", keywords: ["Packaging", "Typography", "Illustration", "Wayfinding"] },
		{ name: "Production", keywords: ["Print production", "Color management", "Mockups"] },
		{ name: "Tools", keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"] },
	],
	certifications: [
		{ title: "Adobe Certified Professional: Illustrator", issuer: "Adobe", date: "2021" },
		{ title: "Brand Strategy Fundamentals", issuer: "Open Brand School", date: "2023" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Vietnamese", fluency: "Professional", level: 4 },
		{ language: "Italian", fluency: "Conversational", level: 3 },
	],
	interests: [{ name: "Hand lettering" }, { name: "Vintage textiles" }, { name: "Ceramics" }],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
