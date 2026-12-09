import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in Berlin. */
export const horizon: Persona = {
	photo: "de-horizon.webp",
	name: "Jonas Reinhardt",
	headline: "Leiter Datenanalyse · E-Commerce",
	email: "jonas.reinhardt@example.com",
	phone: "+49 30 23125120",
	location: "Berlin",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/jonas-reinhardt-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/jonas-reinhardt-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Analytics-Leiter mit zwölf Jahren Erfahrung in Bank, Logistik und E-Commerce.** Ich baue Teams auf, die Umsatzfragen beantworten: welche Aktionen sich lohnen, wohin sich die Nachfrage bewegt und was eine Änderung wirklich bringt. Heute für einen Marktplatz mit 9 Mio. Käufern im Monat.",
	experience: [
		{
			company: "Korbinett",
			position: "Leiter Datenanalyse",
			location: "Berlin",
			period: "04/2022 – heute",
			bullets: [
				"Führung von 24 Analysten und Analytics Engineers; Team seit 2022 von neun Personen aufgebaut.",
				"Einheitliche Kennzahlen mit dbt und BigQuery für 1.800 Nutzer pro Woche; Abfragekosten um 46 % gesenkt.",
				"Experimentierplattform mit 220 Tests im Jahr eingeführt; 28 Mio. € zusätzlicher Umsatz 2025.",
			],
		},
		{
			company: "Korbinett",
			position: "Teamleiter Analytics, Marktplatz",
			location: "Berlin",
			period: "01/2020 – 03/2022",
			bullets: [
				"Absatzprognosen je Händler eingeführt; 23 % weniger Fehlbestände.",
				"ROI-Modell für Aktionen entwickelt, das 8 Mio. € pro Quartal steuert.",
			],
		},
		{
			company: "Paketlauf Mitte",
			position: "Senior Datenanalyst",
			location: "Berlin",
			period: "06/2016 – 12/2019",
			bullets: [
				"Laufzeitmodell für 140 Depots erstellt; 18 % weniger verspätete Pakete.",
				"35 Wochenberichte automatisiert und 60 Arbeitsstunden pro Woche gespart.",
			],
		},
		{
			company: "Havelländer Kreditbank",
			position: "Datenanalyst, Kreditrisiko",
			location: "Potsdam",
			period: "08/2013 – 05/2016",
			bullets: ["Frühwarnmodell für 1,2 Mio. Kreditkarten erstellt; Zahlungsrückstände um 0,8 Prozentpunkte gesenkt."],
		},
	],
	projects: [
		{
			name: "Gezielte Gutscheine",
			period: "2024",
			description:
				"Uplift-Modell für Käufer, die sonst nicht bestellen; gleicher Umsatz mit 28 % weniger Aktionsbudget.",
		},
		{
			name: "Analytics-Akademie",
			period: "2023 – 2025",
			description: "Interner Kurs zu SQL und Dashboards; 420 Mitarbeitende geschult.",
		},
	],
	education: [
		{
			school: "Humboldt-Universität zu Berlin",
			degree: "Bachelor of Science",
			area: "Volkswirtschaftslehre, Schwerpunkt Statistik",
			grade: "Note 1,7",
			location: "Berlin",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analytics",
			keywords: ["Experimente", "Kausalanalyse", "Prognosen", "Segmentierung"],
		},
		{
			name: "Data Science",
			keywords: ["Uplift-Modelle", "Zeitreihen", "Kreditscoring"],
		},
		{
			name: "Führung",
			keywords: ["Recruiting", "OKRs", "Coaching", "Stakeholder"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Datengestützte Führung",
			issuer: "Havel Management-Kolleg",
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
			fluency: "Verhandlungssicher (C1)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
