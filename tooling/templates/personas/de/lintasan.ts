import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Dortmund. */
export const lintasan: Persona = {
	name: "Nele Hartwich",
	headline: "Junior Data Analystin · Statistikabsolventin",
	email: "nele.hartwich@example.com",
	phone: "+49 171 3920035",
	location: "Dortmund",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nele-hartwich-stats",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/nele-hartwich-stats",
			link: "https://example.com",
		},
	],
	summary:
		"**Statistikabsolventin und Junior Data Analystin mit zwei Jahren Praxis** in Lieferdienst, Versicherung und Umfrageforschung. Ich schreibe sauberes SQL, baue Dashboards, die jede Woche genutzt werden, und prüfe jede Zahl, bevor sie auf eine Folie kommt.",
	experience: [
		{
			company: "Frischkiste Flitz",
			position: "Junior Data Analystin",
			location: "Dortmund (hybrid)",
			period: "06/2025 – heute",
			bullets: [
				"Tägliches Dashboard zu Fehlbeständen in 62 Lagern gebaut; entgangener Umsatz in zwei Quartalen um 11 % gesenkt.",
				"14 A/B-Tests zu Aktionen ausgewertet und zwei Kampagnen gestoppt, die 26.000 € im Monat kosteten.",
			],
		},
		{
			company: "Haselhof Versicherungsverein",
			position: "Werkstudentin Datenanalyse",
			location: "Münster",
			period: "07/2024 – 12/2024",
			bullets: ["300.000 Leistungsdaten bereinigt und 1.900 mögliche Dubletten zur Prüfung markiert."],
		},
		{
			company: "Umfragelabor Hellweg",
			position: "Praktikantin Sozialforschung",
			location: "Bochum",
			period: "11/2023 – 02/2024",
			bullets: ["Haushaltsbefragung mit 1.200 Teilnehmenden in R für einen Verkehrsbericht gewichtet und ausgewertet."],
		},
	],
	education: [
		{
			school: "Technische Universität Dortmund",
			degree: "Bachelor of Science",
			area: "Statistik",
			grade: "Note 1,6",
			location: "Dortmund",
			period: "10/2021 – 03/2025",
		},
	],
	projects: [
		{
			name: "Luftqualität im Ruhrgebiet",
			period: "2025",
			description: "App mit Python und Streamlit auf offenen Messdaten; PM2,5-Prognose für den nächsten Tag.",
		},
		{
			name: "Preise auf dem Wochenmarkt",
			period: "2024",
			description: "Tableau-Dashboard zu Obst-, Gemüse- und Eierpreisen auf 35 Märkten; über 3.000 Aufrufe.",
		},
	],
	skills: [
		{
			name: "Daten",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Statistik",
			keywords: ["Regression", "A/B-Tests", "Gewichtung"],
		},
		{
			name: "Visualisierung",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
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
			language: "Koreanisch",
			fluency: "Grundkenntnisse",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
