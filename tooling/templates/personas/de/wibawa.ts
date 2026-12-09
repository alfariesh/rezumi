import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Stuttgart. */
export const wibawa: Persona = {
	photo: "de-wibawa.webp",
	name: "Tobias Kessler",
	headline: "Bilanzbuchhalter · Finanzen & Steuern",
	email: "tobias.kessler@example.com",
	phone: "+49 171 3920015",
	location: "Stuttgart",
	details: [
		{
			icon: "",
			label: "Geburtsdatum",
			text: "14.05.1993",
		},
		{
			icon: "",
			label: "Staatsangehörigkeit",
			text: "Deutsch",
		},
		{
			icon: "",
			label: "Kündigungsfrist",
			text: "3 Monate zum Quartalsende",
		},
		{
			icon: "",
			label: "Führerschein",
			text: "Klasse B",
		},
	],
	summary:
		"**Bilanzbuchhalter mit neun Jahren Erfahrung in Prüfung und Unternehmensfinanzen**, zuständig für Abschlüsse und Steuern eines Stahlverarbeiters mit 60 Mio. € Umsatz. Sicher in SAP und DATEV; Ziel ist eine Stelle im öffentlichen Dienst.",
	experience: [
		{
			company: "Stahlbau Neckartor GmbH",
			position: "Bilanzbuchhalter",
			location: "Stuttgart",
			period: "01/2023 – heute",
			bullets: [
				"Monatsabschlüsse für drei Geschäftsbereiche verantwortet; Dauer von 12 auf 6 Arbeitstage halbiert.",
				"Umsatzsteuer-Voranmeldungen und Lohnsteuer termingerecht erstellt, zwei Jahre ohne Verspätung.",
			],
		},
		{
			company: "Stahlbau Neckartor GmbH",
			position: "Finanzbuchhalter",
			location: "Stuttgart",
			period: "08/2020 – 12/2022",
			bullets: ["14 Bankkonten und Kreditoren monatlich abgestimmt; offene Altposten über 210.000 € geklärt."],
		},
		{
			company: "Kanzlei Hägele, Ruoff & Partner",
			position: "Prüfungsassistent",
			location: "Heilbronn",
			period: "09/2017 – 07/2020",
			bullets: ["Jahresabschlussprüfungen bei über 20 Mandanten aus Industrie, Großhandel und Genossenschaften."],
		},
	],
	education: [
		{
			school: "Universität Hohenheim",
			degree: "Bachelor of Science",
			area: "Wirtschaftswissenschaften",
			grade: "Note 1,9",
			location: "Stuttgart",
			period: "2013 – 2017",
			description:
				"Bachelorarbeit: Einfluss der Steuerplanung auf die Bilanzpolitik börsennotierter Industrieunternehmen.",
		},
	],
	volunteer: [
		{
			organization: "Haushaltshilfe Neckartal e. V.",
			location: "",
			period: "2019 – heute",
			description: "Ehrenamtlicher Trainer für Haushaltsplanung und Buchführung; über 300 Teilnehmende in 25 Kursen.",
		},
	],
	certifications: [
		{
			title: "Geprüfter Bilanzbuchhalter",
			issuer: "IHK Region Stuttgart",
			date: "2022",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Finanzwesen",
			issuer: "Neckar-Kolleg",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Buchhaltung",
			keywords: ["Monatsabschluss", "HGB", "Kontenabstimmung"],
		},
		{
			name: "Steuern",
			keywords: ["Umsatzsteuer", "Lohnsteuer", "Gewerbesteuer"],
		},
		{
			name: "Tools",
			keywords: ["SAP S/4HANA", "DATEV", "Excel", "Power BI"],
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
			fluency: "Gut (B2)",
			level: 0,
		},
		{
			language: "Italienisch",
			fluency: "Grundkenntnisse",
			level: 0,
		},
	],
	titles: {
		volunteer: "Ehrenamt",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
