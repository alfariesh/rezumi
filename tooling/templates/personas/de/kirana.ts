import type { Persona } from "../persona";

/** Kirana: a brand designer in Hamburg. */
export const kirana: Persona = {
	photo: "de-kirana.webp",
	name: "Mira Vogt",
	headline: "Marken- & Grafikdesignerin",
	email: "mira.vogt@example.com",
	phone: "+49 40 66969142",
	location: "Hamburg",
	website: {
		url: "https://example.com",
		label: "miravogt.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/mira-vogt-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/mira-vogt-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Markendesignerin mit neun Jahren Erfahrung in Gastronomie, Lebensmitteln und Lifestyle.** Aus einem Briefing entwickle ich ein klares visuelles System, von Logo und Schrift bis zu Verpackung und Leitsystem, und halte es konsistent, wenn die Marke wächst. Zwei Designpreise für Arbeiten mit kleinen Manufakturen.",
	experience: [
		{
			company: "Studio Salzwiese",
			position: "Senior Markendesignerin",
			location: "Hamburg",
			period: "03/2022 – heute",
			bullets: [
				"Über 25 Markenprojekte geleitet, vom Boutiquehotel bis zur Kaffeekette mit 40 Filialen.",
				"Hautpflegemarke von Föhr neu gestaltet; Verkaufsstellen in einem Jahr von 12 auf 85 gestiegen.",
				"Vorlage für Markenhandbücher entwickelt; Übergabe in einer statt drei Wochen.",
			],
		},
		{
			company: "Agentur Fleetblick",
			position: "Grafikdesignerin",
			location: "Hamburg",
			period: "07/2019 – 02/2022",
			bullets: [
				"Kampagnen und Social-Media-Inhalte für zehn Marken gestaltet; eine erreichte 6 Mio. Menschen.",
				"Gemeinsame Illustrationsbibliothek aufgebaut und Produktionszeit halbiert.",
			],
		},
		{
			company: "Kaffeerösterei Elsternest",
			position: "Grafikdesignerin",
			location: "Bremen",
			period: "02/2017 – 06/2019",
			bullets: ["Verpackungen für 18 Kaffeesorten und Speisekarten für 6 Cafés gestaltet."],
		},
	],
	projects: [
		{
			name: "Webgut: Markenauftritt",
			period: "2024",
			description:
				"Logo, Verpackung und Pop-up-Laden für eine Genossenschaft mit 120 Webereien; Umsatz auf der ersten Messe verdoppelt.",
		},
		{
			name: "Leitsystem Hafenschmaus",
			period: "2023",
			description: "Karte, Schilder und Icons für einen 3 km langen Genussweg mit 9.000 Gästen im Monat.",
		},
	],
	education: [
		{
			school: "Hochschule für Künste Bremen",
			degree: "Bachelor of Arts",
			area: "Integriertes Design",
			grade: "Note 1,5",
			location: "Bremen",
			period: "2013 – 2016",
		},
	],
	awards: [
		{
			title: "Gold, Verpackungsdesign",
			awarder: "Strandgut Designpreis",
			date: "2024",
		},
		{
			title: "Beste Marke, Kleinunternehmen",
			awarder: "Grafikfestival Elbufer",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Marke",
			keywords: ["Erscheinungsbilder", "Markenhandbücher", "Art Direction"],
		},
		{
			name: "Gestaltung",
			keywords: ["Verpackung", "Typografie", "Illustration", "Leitsysteme"],
		},
		{
			name: "Produktion",
			keywords: ["Druckvorstufe", "Farbmanagement", "Mockups"],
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
			title: "Grundlagen der Markenstrategie",
			issuer: "Offene Markenschule",
			date: "2023",
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Schwedisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	interests: [
		{
			name: "Handlettering",
		},
		{
			name: "Alte Textilien",
		},
		{
			name: "Keramik",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
