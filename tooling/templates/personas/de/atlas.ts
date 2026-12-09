import type { Persona } from "../persona";

/** Atlas: a UX researcher at a food marketplace in Hamburg. */
export const atlas: Persona = {
	name: "Hannah Petersen",
	headline: "Senior UX-Researcherin · Produktdesign",
	email: "hannah.petersen@example.com",
	phone: "+49 40 66969118",
	location: "Hamburg",
	website: {
		url: "https://example.com",
		label: "hannahpetersen.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/hannah-petersen-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/hannah-petersen-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**UX-Researcherin und Produktdesignerin mit acht Jahren Erfahrung in Konsum- und Agrar-Apps.** Ich plane Studien, die Produktfragen beantworten, führe sie vor Ort mit Höfen, Käufern und Fahrern durch und mache daraus Abläufe, die das Team noch im selben Quartal umsetzt.",
	experience: [
		{
			company: "Hofkreis Nord",
			position: "Senior UX-Researcherin",
			location: "Hamburg",
			period: "05/2022 – heute",
			bullets: [
				"Forschung für die Apps für Höfe und Käufer (450.000 Nutzer im Monat); über 60 Interviews und Usability-Tests im Jahr.",
				"Angebotserstellung auf dem Feld mit Sprach- und Fotoeingabe neu gestaltet; 38 % mehr fertige Angebote.",
				"Archiv mit 300 Erkenntnissen aufgebaut, heute Ausgangspunkt jedes Produktbriefings.",
			],
		},
		{
			company: "Studio Deichlicht",
			position: "Produktdesignerin",
			location: "Hamburg",
			period: "02/2019 – 04/2022",
			bullets: [
				"Web- und App-Produkte für 14 Kunden aus Handel, Gesundheit und Bildung gestaltet.",
				"Designsystem in Figma aufgebaut; erster Prototyp nach acht Tagen statt drei Wochen.",
			],
		},
		{
			company: "Rösterei Möwenpfad",
			position: "UI/UX-Designerin",
			location: "Kiel",
			period: "08/2017 – 01/2019",
			bullets: [
				"Bestell-App für 40 Cafés gestaltet; App-Bestellungen erreichten 30 % des Umsatzes.",
				"Erste Usability-Tests des Unternehmens mit 20 Baristas und Stammgästen durchgeführt.",
			],
		},
	],
	projects: [
		{
			name: "Studie zur Fahrsicherheit",
			period: "2023",
			description: "Tagebuchstudie mit 24 Lieferfahrern über vier Wochen; Grundlage für die heutige Pausenwarnung.",
		},
		{
			name: "Preischeck für Wochenmärkte",
			period: "2021",
			description: "Eigene Fallstudie: ein Preisvergleich für Marktstände, getestet auf drei Hamburger Märkten.",
		},
	],
	education: [
		{
			school: "Muthesius Kunsthochschule",
			degree: "Bachelor of Arts",
			area: "Interface Design",
			grade: "Note 1,6",
			location: "Kiel",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Forschung",
			keywords: ["Interviews", "Usability-Tests", "Tagebuchstudien", "Umfragen"],
		},
		{
			name: "Design",
			keywords: ["Interaktionsdesign", "Prototyping", "Designsysteme"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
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
			language: "Dänisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
