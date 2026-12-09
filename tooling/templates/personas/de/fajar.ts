import type { Persona } from "../persona";

/** Fajar: a communication graduate in Mainz. */
export const fajar: Persona = {
	name: "Clara Hellwig",
	headline: "Absolventin Publizistik · PR & Content",
	email: "clara.hellwig@example.com",
	phone: "+49 171 3920042",
	location: "Mainz",
	website: {
		url: "https://example.com",
		label: "clarahellwig.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/clara-hellwig-pr",
			link: "https://example.com",
		},
	],
	summary:
		"**Publizistikabsolventin auf dem Weg in die erste Stelle in PR oder Content.** In Praktikum und Werkstudentenstelle habe ich Pressemitteilungen geschrieben, die wirklich gedruckt werden, Redaktionspläne erstellt und Zahlen ausgewertet. Vier Jahre Campusmedien haben mich schnell gemacht: bei Fristen, Interviews und kurzen Videos.",
	education: [
		{
			school: "Johannes Gutenberg-Universität Mainz",
			degree: "Bachelor of Arts",
			area: "Publizistik",
			grade: "Note 1,6",
			location: "Mainz",
			period: "10/2022 – 03/2026",
			description:
				"Bachelorarbeit: Wie Städte auf Instagram auf Beschwerden antworten, Inhaltsanalyse von 2.400 Kommentaren.",
		},
	],
	experience: [
		{
			company: "Agentur Blaugras",
			position: "Werkstudentin PR & Content",
			location: "Wiesbaden (hybrid)",
			period: "10/2025 – 03/2026",
			bullets: [
				"18 Pressemitteilungen für vier Kunden aus Food und Tourismus verfasst; 12 in regionalen und nationalen Medien.",
				"Wöchentlichen Medienspiegel mit über 300 Artikeln aufgebaut.",
				"Produktvorstellung mit 120 Gästen und 35 Medienleuten mitorganisiert.",
			],
		},
		{
			company: "Nordwald Reisen",
			position: "Praktikantin Social Media",
			location: "Mainz",
			period: "06/2025 – 08/2025",
			bullets: [
				"Dreimonatigen Redaktionsplan für Instagram und TikTok erstellt; von 8.000 auf 21.000 Follower.",
				"30 Kurzvideos geschnitten; ein Clip über einen Wasserfall erreichte 1,2 Mio. Aufrufe.",
			],
		},
	],
	volunteer: [
		{
			organization: "Campuszeitung Rheinblatt",
			location: "Mainz",
			period: "2023 – 2026",
			description:
				"Chefredakteurin (2025): 24 Autoren geleitet, 140 Beiträge veröffentlicht, Website auf 45.000 Leser im Monat ausgebaut.",
		},
		{
			organization: "Hochschulradio Welle Drei",
			location: "Mainz",
			period: "2022 – 2024",
			description: "Moderation und Produktion einer wöchentlichen Talksendung: 52 Folgen, 9.000 Podcast-Abrufe.",
		},
	],
	skills: [
		{
			name: "PR",
			keywords: ["Pressemitteilungen", "Medienbeobachtung", "Events"],
		},
		{
			name: "Content",
			keywords: ["Texten", "Kurzvideos", "Redaktionsplanung"],
		},
		{
			name: "Tools",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2026",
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
	interests: [
		{
			name: "Podcasts",
		},
		{
			name: "Straßenfotografie",
		},
		{
			name: "Backen",
		},
	],
	titles: {
		volunteer: "Campusmedien",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
