import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in Berlin. */
export const ivory: Persona = {
	name: "Thuy Linh Pham",
	headline: "Senior Produktdesignerin · Designsysteme",
	email: "linh.pham@example.com",
	phone: "+49 30 23125183",
	location: "Berlin",
	website: {
		url: "https://example.com",
		label: "thuylinhpham.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/linh-pham-systeme",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/linh-pham-systeme",
			link: "https://example.com",
		},
	],
	summary:
		"**Produktdesignerin mit zehn Jahren Erfahrung in Gesundheits- und Mobilitäts-Apps.** Ich baue Designsysteme, mit denen Teams schneller einheitliche Oberflächen liefern, und stütze große Änderungen auf Interviews, Usability-Tests und Zahlen nach dem Start.",
	experience: [
		{
			company: "Lindenpuls Gesundheit",
			position: "Senior Produktdesignerin, Designsysteme",
			location: "Berlin",
			period: "03/2022 – heute",
			bullets: [
				"Designsystem „Laterne“ mit 140 Komponenten für neun Teams auf Web, iOS und Android geleitet.",
				"Umsetzungszeit neuer Screens um 38 % verkürzt und UI-Fehler in der QA halbiert.",
				"Videosprechstunde nach 30 Interviews neu gestaltet; Abschlussquote von 61 % auf 79 % erhöht.",
			],
		},
		{
			company: "Bordstein Mobilität",
			position: "Produktdesignerin",
			location: "Berlin",
			period: "07/2019 – 02/2022",
			bullets: [
				"App für 45.000 Fahrer gestaltet und jede Version an drei Standorten getestet.",
				"Aufladen des Guthabens vereinfacht; 27 % weniger Supportanfragen zu Zahlungen.",
			],
		},
		{
			company: "Studio Neunpunkt",
			position: "UI/UX-Designerin",
			location: "Potsdam",
			period: "08/2016 – 06/2019",
			bullets: ["Websites und Apps für über 20 Kunden aus Handel, Banken und Bildung gestaltet."],
		},
	],
	projects: [
		{
			name: "Designsystem „Laterne“",
			period: "2022 – 2025",
			description: "Tokens, Figma-Bibliothek und React-Komponenten; in 18 Monaten von zwei auf neun Teams gewachsen.",
		},
		{
			name: "Terminbuchung für Ältere",
			period: "2024",
			description: "Feldstudie mit 24 Personen über 60; größere Schrift und Sprachhinweise verdoppelten die Buchungen.",
		},
	],
	education: [
		{
			school: "Fachhochschule Potsdam",
			degree: "Bachelor of Arts",
			area: "Interfacedesign",
			grade: "Note 1,5",
			location: "Potsdam",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Design",
			keywords: ["Designsysteme", "Interaktionsdesign", "Prototyping", "Barrierefreiheit"],
		},
		{
			name: "Forschung",
			keywords: ["Interviews", "Usability-Tests", "Tagebuchstudien"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Gold, Digitale Gesundheit",
			awarder: "Spree Digitaldesignpreis",
			date: "2024",
		},
		{
			title: "Finalistin, Inklusives Design",
			awarder: "Forum Offener Zugang",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
