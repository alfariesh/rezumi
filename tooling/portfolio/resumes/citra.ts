import type { Persona } from "../../templates/personas/persona";

/** Kirana, the soft left sidebar: a brand and visual designer at a studio in Bali. */
export const citra: Persona = {
	photo: "kirana.jpg",
	name: "Citra Maharani",
	headline: "Brand & Visual Designer",
	email: "citra.maharani@email.com",
	phone: "+62 817 5550 6125",
	location: "Denpasar, Bali",
	website: { url: "https://citramaharani.design", label: "citramaharani.design" },
	details: [
		{ icon: "behance-02", text: "behance.net/citramaharani", link: "https://behance.net/citramaharani" },
		{ icon: "dribbble", text: "dribbble.com/citramaharani", link: "https://dribbble.com/citramaharani" },
	],
	summary:
		"**Brand designer with nine years shaping identities for hospitality, food and lifestyle brands.** I turn a brief into a clear visual system, from logo and type to packaging and signage, and keep it consistent as a brand grows. My work for Balinese makers has won two national design awards.",
	experience: [
		{
			company: "Studio Lontar Kreatif",
			position: "Senior Brand Designer",
			location: "Denpasar",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead identity projects for 25+ clients, from boutique villas to a coffee chain with 40 outlets.",
				"Rebranded a Balinese skincare label; stockists grew from 12 to 85 in a year.",
				"Built the studio’s brand-guideline template; handover fell from three weeks to one.",
			],
		},
		{
			company: "Ombak Digital",
			position: "Visual Designer",
			location: "Jakarta",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Designed campaigns and social content for 10 retail and F&B brands; one campaign reached 6 million people.",
				"Created a shared illustration library that halved monthly content production time.",
			],
		},
		{
			company: "Rumah Kopi Senja",
			position: "Graphic Designer",
			location: "Bandung",
			period: "Aug 2017 – Jun 2019",
			bullets: ["Designed packaging for 18 coffee products and menus for 6 cafés, in-house."],
		},
	],
	projects: [
		{
			name: "Tenun Lestari identity",
			period: "2024",
			description:
				"Identity, packaging and pop-up store for a weaving cooperative of 120 artisans; sales doubled at its first Jakarta fair.",
		},
		{
			name: "Ubud Food Walk wayfinding",
			period: "2023",
			description: "Map, signage and icon set for a 3 km culinary trail used by about 9,000 visitors a month.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Bachelor of Design",
			area: "Visual Communication Design",
			grade: "GPA 3.68",
			location: "Bandung",
			period: "2013 – 2017",
		},
	],
	awards: [
		{
			title: "Gold, Packaging Design",
			awarder: "Penghargaan Desain Nusantara",
			date: "2024",
		},
		{
			title: "Best Brand Identity, SME category",
			awarder: "Festival Grafis Indonesia",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Brand",
			keywords: ["Identity systems", "Brand guidelines", "Art direction"],
		},
		{
			name: "Design",
			keywords: ["Packaging", "Typography", "Illustration", "Wayfinding"],
		},
		{
			name: "Production",
			keywords: ["Print production", "Colour management", "Mockup"],
		},
		{
			name: "Tools",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{ title: "Adobe Certified Professional: Illustrator", issuer: "Adobe", date: "2021" },
		{
			title: "Brand Strategy Fundamentals",
			issuer: "Sekolah Merek Nusantara",
			date: "2023",
		},
	],
	languages: [
		{ language: "Indonesian", fluency: "Native", level: 5 },
		{ language: "English", fluency: "Professional", level: 4 },
		{ language: "Balinese", fluency: "Conversational", level: 3 },
	],
	interests: [{ name: "Hand lettering" }, { name: "Traditional textiles" }, { name: "Ceramics" }],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
