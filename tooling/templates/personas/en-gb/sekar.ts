import type { Persona } from "../persona";

/** Sekar: a textile designer and natural dye researcher in Galashiels. */
export const sekar: Persona = {
	name: "Isla Robertson-Kerr",
	headline: "Textile Designer & Natural Dye Researcher",
	email: "isla.robertsonkerr@example.com",
	phone: "07700 900040",
	location: "Galashiels, Scottish Borders",
	website: {
		url: "https://example.com",
		label: "islarobertsonkerr.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@isla.rk.textiles",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/isla-rk-textiles",
			link: "https://example.com",
		},
	],
	summary:
		"**Textile designer bringing plant dyes and hand weaving into contemporary collections.** For ten years I have worked with tweed weavers and knitters in the Borders and Shetland, designing patterns and colour palettes for fashion and interiors and documenting the techniques. I also teach and research.",
	experience: [
		{
			company: "Woad & Weld Atelier",
			position: "Founder and Lead Textile Designer",
			location: "Galashiels",
			period: "Jun 2021 – Present",
			bullets: [
				"Four collections a year with 22 weavers and dyers; revenue has tripled since 2022.",
				"Developed 14 plant dyes from madder, woad and alder bark with grade 4 wash fastness.",
			],
		},
		{
			company: "Tweedside College of Craft",
			position: "Visiting Lecturer in Textile Design",
			location: "Hawick",
			period: "Feb 2022 – Present",
			bullets: [
				"Dyeing techniques and surface design for 60 students a term.",
				"Lead a two-year study of 120 historic tweed patterns (£60,000).",
			],
		},
		{
			company: "Five Wynds Cloth Studio",
			position: "Textile Designer",
			location: "Glasgow",
			period: "Aug 2016 – May 2021",
			bullets: ["Designed prints and weaves for eleven collections sold in 45 shops."],
		},
	],
	projects: [
		{
			name: "Borders Tweed Pattern Archive",
			period: "2024 – 2025",
			description: "340 family heirloom cloths photographed and catalogued; 18,000 visits to the open online archive.",
		},
		{
			name: "Colours of the Land, Solo Exhibition",
			period: "2023",
			description: "20 plant-dyed works at the Timber Floor Gallery; 12 sold.",
		},
	],
	education: [
		{
			school: "Heriot-Watt University",
			degree: "MA",
			area: "Textile Design",
			location: "Galashiels",
			period: "2014 – 2016",
			description: "Dissertation: Colourfastness of alder bark dyes on wool and silk.",
		},
		{
			school: "The Glasgow School of Art",
			degree: "BA (Hons)",
			area: "Textile Design",
			grade: "First-class honours",
			location: "Glasgow",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Textile Design",
			keywords: ["Hand weaving", "Pattern development", "Surface design"],
		},
		{
			name: "Colour",
			keywords: ["Plant dyes", "Woad", "Fastness testing"],
		},
		{
			name: "Research",
			keywords: ["Field documentation", "Interviews", "Archiving"],
		},
		{
			name: "Tools",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Gold, Textile Craft",
			awarder: "Evening Loom Craft Awards",
			date: "2025",
		},
		{
			title: "Best Young Designer",
			awarder: "Northern Cloth Week",
			date: "2022",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "French",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Japanese",
			fluency: "Basic",
			level: 2,
		},
	],
	interests: [
		{
			name: "Embroidery",
		},
		{
			name: "Fiddle",
		},
		{
			name: "Dye garden",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
