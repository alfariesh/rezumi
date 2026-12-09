import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Bochum. */
export const tunas: Persona = {
	photo: "de-tunas.webp",
	name: "Daniel Nowak",
	headline: "Absolvent Wirtschaftsinformatik · Data Analyst",
	email: "daniel.nowak@example.com",
	phone: "+49 171 3920044",
	location: "Bochum",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/daniel-nowak-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/daniel-nowak-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Absolvent der Wirtschaftsinformatik auf der Suche nach dem Berufseinstieg als Data oder Business Analyst.** Als Werkstudent und Praktikant habe ich gelernt, unsaubere Daten aufzubereiten, Dashboards zu bauen, die wirklich genutzt werden, und Zahlen verständlich zu erklären. Sicher in SQL, Python und Power BI.",
	education: [
		{
			school: "Ruhr-Universität Bochum",
			degree: "Bachelor of Science",
			area: "Wirtschaftsinformatik",
			grade: "Note 1,7",
			location: "Bochum",
			period: "10/2022 – 03/2026",
			description:
				"Bachelorarbeit: Wöchentliche Absatzprognose für 1.200 Lebensmittel mit Gradient Boosting, 14 % genauer als der gleitende Durchschnitt.",
		},
	],
	experience: [
		{
			company: "Marktplatz Zechenkiez",
			position: "Werkstudent Datenanalyse",
			location: "Essen (hybrid)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Power-BI-Dashboard zur Leistung von 3.400 Händlern gebaut, das der Einkauf wöchentlich nutzt.",
				"SQL-Prüfungen geschrieben, die in einem Quartal doppelte Bestellungen über 11.000 € aufdeckten.",
				"Monatliche Auswertungen vorgestellt; zwei Empfehlungen flossen in die Aktionsplanung ein.",
			],
		},
		{
			company: "Ruhrbogen Spedition",
			position: "Praktikant Business Analysis",
			location: "Duisburg",
			period: "07/2025 – 09/2025",
			bullets: [
				"Retourenprozess mit 12 Interviews im Lager aufgenommen; Bearbeitungszeit um 20 % gesenkt.",
				"Anforderungen für ein Retourenformular verfasst, das die IT im nächsten Sprint umsetzte.",
			],
		},
	],
	projects: [
		{
			name: "Umsatz-Dashboard für kleine Läden",
			period: "2025",
			description: "Dashboard in Google Sheets und Looker Studio für 15 Imbisse im Viertel.",
		},
		{
			name: "Analyse von Nahverkehrsdaten",
			period: "2024",
			description: "Python-Analyse von 2 Millionen offenen Fahrtdaten; Platz 2 von 48 Teams im Hochschulwettbewerb.",
		},
	],
	volunteer: [
		{
			organization: "Fachschaft Wirtschaftsinformatik",
			location: "Bochum",
			period: "2023 – 2024",
			description:
				"Leitung des Datenteams: Umfrage unter 900 Studierenden und kostenloser SQL-Kurs für 120 Erstsemester.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Daten",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualisierung",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Analyse",
			keywords: ["Prozessaufnahme", "Prognosen", "A/B-Tests"],
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Polnisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
	],
	titles: {
		volunteer: "Engagement",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
