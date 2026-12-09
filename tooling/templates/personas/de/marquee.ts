import type { Persona } from "../persona";

/** Marquee: a creative producer in Munich. */
export const marquee: Persona = {
	name: "Valentin Rauch",
	headline: "Creative Producer · Film & Markeninhalte",
	email: "valentin.rauch@example.com",
	phone: "+49 89 99998149",
	location: "München",
	website: {
		url: "https://example.com",
		label: "valentinrauch.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "valentin.rauch.film",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@valentin-rauch-film",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "valentin-rauch-film",
			url: "https://example.com",
		},
	],
	summary:
		"**Creative Producer, der Ideen pünktlich und im Budget auf die Leinwand bringt.** Elf Jahre Erfahrung mit Musikvideos, Kurzfilmen und Markenkampagnen: über 90 Produktionen mit Budgets bis 400.000 €. Ich stelle die Crew zusammen, finde Drehorte und halte Regie, Kunden und Labels auf einer Linie.",
	experience: [
		{
			company: "Wanderspule Film",
			position: "Senior Creative Producer",
			location: "München",
			period: "02/2022 – heute",
			bullets: [
				"25 Kampagnen und Musikvideos im Jahr für Telekommunikation, Lebensmittel und Labels, Budgets von 25.000 bis 400.000 €.",
				"96 % der Projekte im Budget abgeschlossen; Marge von 18 % auf 27 % gesteigert.",
				"Netzwerk mit 140 Freien in sechs Städten aufgebaut; eine Woche weniger Vorlauf pro Dreh.",
			],
		},
		{
			company: "Verandalicht Filmproduktion",
			position: "Producer",
			location: "München",
			period: "03/2018 – 01/2022",
			bullets: [
				"38 Musikvideos produziert; elf mit über 10 Mio. Aufrufen.",
				"Erste Kurzfilmreihe des Hauses verantwortet: drei Filme, zwei auf internationalen Festivals.",
			],
		},
		{
			company: "Sechzehn Meilen Produktion",
			position: "Produktionskoordinator",
			location: "Nürnberg",
			period: "07/2015 – 02/2018",
			bullets: ["Über 60 Werbedrehs koordiniert, von Genehmigungen und Casting bis zur Postproduktion."],
		},
	],
	projects: [
		{
			name: "„Zurück zum See“, Kurzfilm",
			period: "2025",
			description: "19-minütiges Drama vom Walchensee; auf 14 Festivals gezeigt, zwei Preise.",
		},
		{
			name: "Kampagne „Stimmen vom Land“",
			period: "2024",
			description:
				"Dokumentarische Kampagne in sechs Orten für einen Mobilfunkanbieter; 28 Mio. Aufrufe, Markenerinnerung plus 19 Punkte.",
		},
	],
	education: [
		{
			school: "Filmakademie Baden-Württemberg",
			degree: "Diplom",
			area: "Produktion",
			grade: "Note 1,6",
			location: "Ludwigsburg",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Produktion",
			keywords: ["Budget", "Drehplan", "Crew", "Motivsuche"],
		},
		{
			name: "Kreation",
			keywords: ["Treatments", "Casting", "Pitches"],
		},
		{
			name: "Tools",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Bester Kurzfilm",
			awarder: "Filmfest Seeufer",
			date: "2025",
		},
		{
			title: "Silber, Filmhandwerk",
			awarder: "Werbewoche Süd",
			date: "2024",
		},
		{
			title: "Bestes Musikvideo",
			awarder: "Klangbild Preis",
			date: "2021",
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
			language: "Italienisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
