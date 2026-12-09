import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Oldenburg. */
export const pilar: Persona = {
	name: "Hendrik Janßen",
	headline: "Leiter Kreditrisiko · Regional- & Agrarbank",
	email: "hendrik.janssen@example.com",
	phone: "+49 171 3920026",
	location: "Oldenburg",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/hendrik-janssen-risiko",
			link: "https://example.com",
		},
	],
	summary:
		"**Kreditrisikomanager mit vierzehn Jahren Erfahrung in Regional- und Genossenschaftsbanken.** Ich verantworte das Risiko eines Kreditbuchs von 3,5 Mrd. €, von Scorecards und Limits bis zu den Berichten für Vorstand und Aufsicht. Mein Ziel: Kredite für Mittelstand und Höfe ausbauen und Ausfälle niedrig halten.",
	experience: [
		{
			company: "Torfkamp Regionalbank",
			position: "Leiter Kreditrisiko",
			location: "Oldenburg",
			period: "06/2021 – heute",
			bullets: [
				"Führung von 8 Analysten für ein Portfolio von 3,5 Mrd. € in 46 Filialen.",
				"Quote notleidender Kredite mit Frühwarnliste und engeren Limits in drei Jahren von 2,4 % auf 1,1 % gesenkt.",
				"Erste Antrags-Scorecard für Privatkredite entwickelt; Entscheidung in einem statt fünf Tagen.",
			],
		},
		{
			company: "Moorhof Handelsbank",
			position: "Senior Kreditanalyst, Firmenkunden",
			location: "Bremen",
			period: "03/2016 – 05/2021",
			bullets: [
				"Über 600 Kreditanträge mit 690 Mio. € geprüft; 94 % meiner Voten vom Kreditausschuss bestätigt.",
				"180 Kredite in der Pandemie restrukturiert; 86 % nach einem Jahr wieder planmäßig bedient.",
			],
		},
		{
			company: "Wattkante Genossenschaftsbank",
			position: "Firmenkundenbetreuer",
			location: "Aurich",
			period: "08/2012 – 02/2016",
			bullets: ["350 Kredite an Höfe und Kleinbetriebe betreut; Rückstände drei Jahre unter 2 %."],
		},
	],
	education: [
		{
			school: "Carl von Ossietzky Universität Oldenburg",
			degree: "Master of Business Administration",
			area: "Risikomanagement (berufsbegleitend)",
			grade: "Note 1,5",
			location: "Oldenburg",
			period: "2022 – 2024",
		},
		{
			school: "Universität Osnabrück",
			degree: "Bachelor of Science",
			area: "Wirtschaftswissenschaft",
			grade: "Note 1,9",
			location: "Osnabrück",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "Zertifizierter Kreditrisikomanager",
			issuer: "Bankenkolleg Nordwest",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "Kreditanalyse im Mittelstand",
			issuer: "Weser Finanzakademie",
			date: "2017",
		},
		{
			title: "Kreditrisikomodelle nach Basel III",
			issuer: "Institut für Bankrisiko Küste",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Kreditrisiko",
			keywords: ["Scorecards", "Limitsteuerung", "Stresstests", "IFRS 9"],
		},
		{
			name: "Regulierung",
			keywords: ["MaRisk", "Basel III", "KWG"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Python", "SAS", "Excel"],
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
			language: "Niederländisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
