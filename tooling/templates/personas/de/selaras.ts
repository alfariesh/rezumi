import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in Munich. */
export const selaras: Persona = {
	name: "Maximilian Thurner",
	headline: "Leiter Produktstrategie · Fintech & Mittelstandskredite",
	email: "m.thurner@example.com",
	phone: "+49 89 99998130",
	location: "München",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/m-thurner-strategie",
			link: "https://example.com",
		},
	],
	summary:
		"**Produktstratege mit zwölf Jahren Erfahrung in Unternehmensberatung und Fintech.** Ich bewerte den Markt, rechne den Business Case und mache daraus eine Roadmap mit klaren Wetten. Heute gestalte ich Kreditprodukte, über die jährlich 300 Mio. € an kleine Unternehmen fließen.",
	experience: [
		{
			company: "Kreditbrücke Isar",
			position: "Leiter Produktstrategie",
			location: "München",
			period: "06/2023 – heute",
			bullets: [
				"Strategie für Factoring und Betriebsmittelkredite verantwortet; Jahresvolumen von 85 auf 300 Mio. € gesteigert.",
				"Risikobasierte Preise eingeführt; Ausfälle nach 90 Tagen von 4,1 % auf 2,6 % gesenkt, 18 % mehr Zusagen.",
			],
		},
		{
			company: "Eschkamp Strategieberatung",
			position: "Projektleiter",
			location: "München & Wien",
			period: "09/2019 – 05/2023",
			bullets: [
				"Elf Projekte für Banken, Versicherer und Zahlungsdienste mit bis zu 8 Beratern geleitet.",
				"Digitales Kreditkonzept für eine Regionalbank entwickelt; Mittelstandskredite wuchsen im ersten Jahr um 27 %.",
			],
		},
		{
			company: "Eschkamp Strategieberatung",
			position: "Analyst, dann Berater",
			location: "München",
			period: "08/2013 – 06/2018",
			bullets: ["Marktmodelle und Kostenprogramme für 15 Unternehmen erstellt; eines spart 19 Mio. € im Jahr."],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "Master of Business Administration",
			area: "Unternehmensführung",
			location: "Fontainebleau & Singapur",
			period: "2018 – 2019",
		},
		{
			school: "Ludwig-Maximilians-Universität München",
			degree: "Bachelor of Science",
			area: "Volkswirtschaftslehre",
			grade: "Note 1,4",
			location: "München",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Strategie",
			keywords: ["Marktanalyse", "Business Case", "Pricing", "OKRs"],
		},
		{
			name: "Fintech & Risiko",
			keywords: ["Kreditrisiko", "Unit Economics", "BaFin-Regulierung"],
		},
		{
			name: "Tools",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
			date: "2023",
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
			fluency: "Verhandlungssicher (C2)",
			level: 5,
		},
		{
			language: "Französisch",
			fluency: "Gut (B2)",
			level: 4,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
