import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in Berlin. */
export const aksara: Persona = {
	name: "Johanna Wiedemann",
	headline: "Redakteurin Reportage & Content-Strategin",
	email: "johanna.wiedemann@example.com",
	phone: "+49 30 23125117",
	location: "Berlin",
	website: {
		url: "https://example.com",
		label: "johannawiedemann.example",
	},
	summary:
		"Ich betreue lange Geschichten über Städte, Essen und die Menschen, die beides am Laufen halten, und sorge dafür, dass sie ihr Publikum finden. In zehn Jahren führte mein Weg von der Lokalredaktion an die Spitze des Reportageressorts eines Magazins, das monatlich 2,3 Millionen Menschen erreicht: gedruckt, online und als Podcast.",
	experience: [
		{
			company: "Kellerlicht Magazin",
			position: "Ressortleiterin Reportage & Content-Strategin",
			location: "Berlin",
			period: "02/2022 – heute",
			bullets: [
				"Leitung von sechs Autoren und zwei Fotografen; zehn lange Reportagen im Monat beauftragt und redigiert.",
				"Themenplanung auf Leserdaten umgestellt; mittlere Lesezeit von 2:40 auf 6:15 Minuten gesteigert.",
				"Wochenpodcast „Wartezimmer“ entwickelt und moderiert, 45.000 Hörer im Monat.",
				"Bezahl-Newsletter gestartet: 18.000 Abonnements im ersten Jahr.",
			],
		},
		{
			company: "Der Stadtspiegelbote",
			position: "Autorin",
			location: "Hamburg",
			period: "06/2018 – 01/2022",
			bullets: [
				"Über 60 Reportagen zu Stadtleben und Daseinsvorsorge verfasst; drei wurden im Stadtrat zitiert.",
				"Ersten SEO- und Überschriftenleitfaden der Redaktion erstellt; Suchzugriffe auf Reportagen verdoppelt.",
			],
		},
		{
			company: "Elbauen-Kurier",
			position: "Volontärin, dann Redakteurin",
			location: "Magdeburg",
			period: "08/2015 – 05/2018",
			bullets: ["Kultur, Bildung und Kommunalpolitik für eine Tageszeitung, vier Beiträge pro Woche."],
		},
	],
	publications: [
		{
			title: "Die Straße, die zweimal im Jahr untergeht",
			publisher: "Kellerlicht Magazin",
			date: "09/2024",
			description: "Hochwasser in einem Dorf an der Oder.",
		},
		{
			title: "Letzte Schicht in der Eckbäckerei",
			publisher: "Kellerlicht Magazin",
			date: "03/2023",
			description: "Ein Jahr in einem 70 Jahre alten Familienbetrieb.",
		},
	],
	education: [
		{
			school: "Universität Leipzig",
			degree: "Bachelor of Arts",
			area: "Kommunikations- und Medienwissenschaft",
			grade: "Note 1,5",
			location: "Leipzig",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Redaktion",
			keywords: ["Redigieren", "Themenplanung", "Faktencheck"],
		},
		{
			name: "Strategie",
			keywords: ["Redaktionspläne", "SEO", "Google Analytics"],
		},
		{
			name: "Audio",
			keywords: ["Skript", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Beste Reportage",
			awarder: "Spreebogen-Magazinpreis",
			date: "2024",
		},
		{
			title: "Finalistin, Lokaljournalismus",
			awarder: "Forum Stadtreporter",
			date: "2020",
		},
	],
	titles: {
		publications: "Ausgewählte Reportagen",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
