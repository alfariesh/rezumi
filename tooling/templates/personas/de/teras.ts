import type { Persona } from "../persona";

/** Teras: a business graduate applying to a trainee program in Nuremberg. */
export const teras: Persona = {
	name: "Annalena Riedl",
	headline: "Absolventin BWL · Bewerbung Traineeprogramm",
	email: "annalena.riedl@example.com",
	phone: "+49 171 3920032",
	location: "Nürnberg",
	details: [
		{
			icon: "",
			label: "Verfügbar ab",
			text: "Januar 2027",
		},
		{
			icon: "",
			label: "Einsatzort",
			text: "Bundesweit",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/annalena-riedl-bwl",
			link: "https://example.com",
		},
	],
	summary:
		"**BWL-Absolventin (Note 1,3) mit Schwerpunkt Rechnungswesen für den Einstieg bei einem öffentlichen Unternehmen.** In einem sechsmonatigen Praktikum in der Wirtschaftsprüfung habe ich Belege geprüft, Abschlüsse gelesen und Unterlagen termintreu geführt. Ich arbeite sorgfältig und übernehme gern Verantwortung, etwa als Kassenwartin.",
	education: [
		{
			school: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
			degree: "Bachelor of Arts",
			area: "Wirtschaftswissenschaften",
			grade: "Note 1,3",
			location: "Nürnberg",
			period: "10/2022 – 09/2026",
		},
	],
	experience: [
		{
			company: "Kanzlei Hopf, Zeitler & Partner",
			position: "Praktikantin Wirtschaftsprüfung",
			location: "Nürnberg",
			period: "02/2025 – 07/2025",
			bullets: [
				"Über 600 Ein- und Verkaufsbelege bei fünf Mandanten aus Hotellerie, Handel und Landwirtschaft geprüft.",
				"Anlagevermögen und Forderungen aufbereitet; fehlende Abschreibungen über 18.000 € entdeckt.",
			],
		},
		{
			company: "Friedrich-Alexander-Universität",
			position: "Tutorin Buchführung",
			location: "Nürnberg",
			period: "10/2024 – 02/2025",
			bullets: ["Wöchentliche Tutorien für 90 Erstsemester gehalten und 350 Übungen korrigiert."],
		},
	],
	volunteer: [
		{
			organization: "Fachschaft Wirtschaft",
			location: "Nürnberg",
			period: "2024 – 2025",
			description:
				"Kassenwartin: Budget von 21.000 € für 14 Veranstaltungen verwaltet, Kassenprüfung ohne Beanstandung.",
		},
		{
			organization: "Steuerhilfe Pegnitztal",
			location: "Nürnberg",
			period: "2024 – 2025",
			description: "Ehrenamtlich 140 Selbstständigen in zwei Jahren bei Fragen zu ELSTER geholfen.",
		},
	],
	skills: [
		{
			name: "Rechnungswesen",
			keywords: ["HGB", "IFRS", "Jahresabschluss"],
		},
		{
			name: "Steuern",
			keywords: ["Umsatzsteuer", "Lohnsteuer", "ELSTER"],
		},
		{
			name: "Tools",
			keywords: ["Excel", "DATEV", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Grundlagen Lohn und Umsatzsteuer",
			issuer: "Frankenkolleg Wirtschaft",
			date: "2025",
		},
		{
			title: "Microsoft Office Specialist: Excel Associate",
			issuer: "Microsoft",
			date: "2024",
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
			language: "Spanisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	awards: [
		{
			title: "1. Platz, Fallwettbewerb Bilanzierung",
			awarder: "Forum Junge Bilanz",
			date: "2025",
		},
		{
			title: "Leistungsstipendium",
			awarder: "Pegnitz Bildungsstiftung",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Engagement & Ehrenamt",
	},
	columns: {
		volunteer: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
