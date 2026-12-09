import type { Persona } from "../persona";

/** Mozaik: a brand designer in Cologne. */
export const mozaik: Persona = {
	name: "Emil Schaffrath",
	headline: "Markendesigner · Identität, Verpackung, Motion",
	email: "emil.schaffrath@example.com",
	phone: "+49 221 4710129",
	location: "Köln",
	website: {
		url: "https://example.com",
		label: "emilschaffrath.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/emil-schaffrath-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@emil.schaffrath.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Markendesigner mit sieben Jahren Erfahrung in Erscheinungsbildern** für Lebensmittel, Handel und Technologie. Ich begleite Marken vom Strategieworkshop über Logo, Schrift und Verpackung bis zu kurzen Animationen und übergebe Richtlinien, mit denen interne Teams wirklich arbeiten.",
	experience: [
		{
			company: "Atelier Kleiner Süden",
			position: "Senior Markendesigner",
			location: "Köln",
			period: "04/2022 – heute",
			bullets: [
				"Markenauftritte für 18 Kunden geleitet, von der Rösterei bis zur Logistik-App mit 2 Mio. Nutzern.",
				"Verpackung für 22 Snackprodukte neu gestaltet; Abverkauf in sechs Monaten um 35 % gestiegen.",
			],
		},
		{
			company: "Rübe & Roggen Lebensmittel",
			position: "Grafikdesigner inhouse",
			location: "Bonn",
			period: "01/2020 – 03/2022",
			bullets: [
				"Verpackungen und Verkaufsmaterial für 40 Artikel in 1.500 Märkten gestaltet.",
				"120 kurze Anzeigenvideos im Jahr produziert und 95.000 € Agenturkosten gespart.",
			],
		},
		{
			company: "Werkstatt Gasse Neun",
			position: "Junior Designer",
			location: "Köln",
			period: "08/2018 – 12/2019",
			bullets: ["Logos, Speisekarten und Schilder für über 30 Cafés und Läden gestaltet."],
		},
	],
	projects: [
		{
			name: "Neuauftritt Rösterei Nordgrat",
			period: "2024",
			description: "Marke, Verpackung und animiertes Logo für neun Cafés; Onlineumsatz in einem Jahr verdoppelt.",
		},
		{
			name: "Auftritt Handwerksmarkt Rheinau",
			period: "2023",
			description: "Plakate, 60 Schilder und Animationen für drei Markttage mit 25.000 Gästen.",
		},
	],
	education: [
		{
			school: "Folkwang Universität der Künste",
			degree: "Bachelor of Arts",
			area: "Kommunikationsdesign",
			grade: "Note 1,5",
			location: "Essen",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Identität",
			keywords: ["Logodesign", "Schriftsysteme", "Richtlinien"],
		},
		{
			name: "Verpackung",
			keywords: ["Stanzformen", "Druckproduktion", "Mockups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Logoanimation", "Lottie"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Bestes Erscheinungsbild",
			awarder: "Kölner Grafikwoche Südstadt",
			date: "2024",
		},
		{
			title: "Gold, Lebensmittelverpackung",
			awarder: "Rheinischer Verpackungspreis Eifel",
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
