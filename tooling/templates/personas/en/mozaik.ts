import type { Persona } from "../persona";

/** Mozaik, the bento cards: a brand and visual designer at an independent studio in Montreal. */
export const mozaik: Persona = {
	name: "Felix Moreau",
	headline: "Brand & Visual Designer · Identity, Packaging, Motion",
	email: "felix.moreau@example.com",
	phone: "+1 514 555 0169",
	location: "Montreal, Canada",
	website: { url: "https://example.com", label: "felixmoreau.example" },
	details: [
		{ icon: "behance-02", text: "behance.net/felix-moreau-brand", link: "https://example.com" },
		{ icon: "instagram", text: "@felix.moreau.brand.mtl", link: "https://example.com" },
	],
	summary:
		"**Brand and visual designer with seven years building identity systems** for food, retail and tech brands across Quebec. I take a brand from strategy workshop to logo, type, packaging and short motion pieces, then hand over guidelines that in-house teams actually follow.",
	experience: [
		{
			company: "Atelier Petit Nord",
			position: "Senior Brand Designer",
			location: "Montreal",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead identity work for 18 clients, from a local coffee roaster to a logistics app with 2 million users.",
				"Redesigned packaging for a snack brand’s 22 products; shelf sell-through rose 35% in six months.",
			],
		},
		{
			company: "Maple & Rye Foods",
			position: "In-house Graphic Designer",
			location: "Laval",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Designed packaging and in-store material for 40 SKUs sold in 1,500 grocery stores.",
				"Produced 120 short motion ads a year for Instagram and TikTok, saving C$140,000 in agency fees.",
			],
		},
		{
			company: "Lane Nine Creative",
			position: "Junior Designer",
			location: "Montreal",
			period: "Aug 2018 – Dec 2019",
			bullets: [
				"Drew logos, menus and signage for 30+ cafés and shops; four became the agency’s portfolio case studies.",
			],
		},
	],
	projects: [
		{
			name: "North Ridge Coffee rebrand",
			period: "2024",
			description: "Identity, bag system and animated logo for a roaster with 9 cafés; online sales doubled in a year.",
		},
		{
			name: "Old Port Craft Fair visual system",
			period: "2023",
			description: "Posters, 60 wayfinding signs and motion stings for a three-day fair with 25,000 visitors.",
		},
	],
	education: [
		{
			school: "Concordia University",
			degree: "Bachelor of Fine Arts",
			area: "Design",
			grade: "GPA 3.66",
			location: "Montreal",
			period: "2014 – 2018",
		},
	],
	skills: [
		{ name: "Identity", keywords: ["Logo design", "Type systems", "Brand guidelines"] },
		{ name: "Packaging", keywords: ["Dielines", "Print production", "Mockups"] },
		{ name: "Motion", keywords: ["After Effects", "Logo animation", "Lottie"] },
		{ name: "Tools", keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"] },
	],
	awards: [
		{ title: "Best Identity System", awarder: "Montreal Graphic Week", date: "2024" },
		{ title: "Gold, Food Packaging", awarder: "Laurentian Packaging Awards", date: "2023" },
	],
	columns: { projects: 2, skills: 2, awards: 2 },
	layout: { main: ["summary", "experience", "projects", "education"], sidebar: ["skills", "awards"] },
};
