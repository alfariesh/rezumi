import type { Persona } from "../persona";

/** Tenun: a city planner in an invented town in Baden-Württemberg. */
export const tenun: Persona = {
	photo: "de-tenun.webp",
	name: "Friederike Albers",
	headline: "Stadtplanerin · Infrastruktur & Flächennutzung",
	email: "friederike.albers@example.com",
	phone: "+49 171 3920016",
	location: "Eschenwerder, Baden-Württemberg",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/friederike-albers-plan",
			link: "https://example.com",
		},
	],
	summary:
		"**Stadtplanerin mit acht Jahren Erfahrung in der Kommunalverwaltung**, zuständig für Entwicklungskonzepte und Infrastrukturbudgets einer Stadt mit 240.000 Einwohnern. Ich verbinde Geodaten mit Haushaltsentscheidungen.",
	experience: [
		{
			company: "Stadt Eschenwerder, Stadtplanungsamt",
			position: "Sachgebietsleiterin Infrastruktur",
			location: "Eschenwerder",
			period: "04/2022 – heute",
			bullets: [
				"Infrastrukturkapitel des Stadtentwicklungskonzepts 2040 mit neun Fachämtern koordiniert.",
				"GIS-Dashboard mit 1.850 Straßen-, Kanal- und Wasservorhaben aufgebaut, seit 2023 Teil jeder Haushaltsberatung.",
				"Anteil finanzierter Prioritätsprojekte in zwei Haushalten von 54 % auf 81 % erhöht.",
			],
		},
		{
			company: "Stadt Eschenwerder, Stadtplanungsamt",
			position: "Stadtplanerin",
			location: "Eschenwerder",
			period: "03/2018 – 03/2022",
			bullets: ["Bürgerwerkstätten in zwölf Stadtteilen mit rund 3.000 Teilnehmenden im Jahr durchgeführt."],
		},
		{
			company: "Planungsbüro Feldmark & Tal",
			position: "Junior-Planerin",
			location: "Freiburg",
			period: "09/2013 – 02/2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "Karlsruher Institut für Technologie",
			degree: "Master of Science",
			area: "Regionalwissenschaft und Raumplanung",
			grade: "Note 1,3",
			location: "Karlsruhe",
			period: "2019 – 2021",
			description:
				"Berufsbegleitend. Masterarbeit: Räumliche Priorisierung von Kanalinvestitionen in hochwassergefährdeten Quartieren.",
		},
		{
			school: "Universität Stuttgart",
			degree: "Bachelor of Science",
			area: "Architektur und Stadtplanung",
			grade: "Note 1,7",
			location: "Stuttgart",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{
			title: "Eintragung als Stadtplanerin",
			issuer: "Architektenkammer Baden-Württemberg",
			date: "2022",
		},
		{
			title: "Moderation von Bürgerbeteiligung",
			issuer: "Kommunalkolleg Südwest",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Mitarbeiterin des Jahres",
			awarder: "Stadt Eschenwerder",
			date: "2024",
		},
		{
			title: "2. Platz, Innovation im öffentlichen Dienst",
			awarder: "Städtenetz Oberrhein",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Planung",
			keywords: ["Bauleitplanung", "BauGB", "Umweltprüfung"],
		},
		{
			name: "Geodaten",
			keywords: ["QGIS", "ArcGIS", "Flächenkartierung"],
		},
		{
			name: "Daten & Haushalt",
			keywords: ["Excel", "Investitionsplanung", "Kennzahlen"],
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 0,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 0,
		},
		{
			language: "Französisch",
			fluency: "Gut (B2)",
			level: 0,
		},
	],
	titles: {
		certifications: "Fortbildung & Zertifikate",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
