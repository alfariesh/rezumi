import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in Wuppertal. */
export const cahaya: Persona = {
	name: "Sebastian Grothe",
	headline: "Cloud-Architekt · Datenplattform & BI",
	email: "sebastian.grothe@example.com",
	phone: "+49 171 3920043",
	location: "Wuppertal",
	profiles: [
		{
			network: "LinkedIn",
			username: "sebastian-grothe-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "sebastian-grothe-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Cloud- und Datenarchitekt, der regulierte Finanzsysteme prüfungssicher in die Cloud bringt.** Dreizehn Jahre Erfahrung in Bank und Versicherung, zuletzt vier Jahre als Leiter Datenplattform und BI für vier Versicherer. Ich plane zuerst Kosten, Sicherheit und Compliance, dann Daten, denen 2.000 Nutzer vertrauen.",
	experience: [
		{
			company: "Ulmenhof Versicherungsgruppe",
			position: "Leiter Datenplattform & BI",
			location: "Wuppertal",
			period: "03/2022 – heute",
			bullets: [
				"Führung von 16 Data Engineers und BI-Entwicklern für vier Versicherer mit 3,2 Mio. Versicherten.",
				"140 TB aus Oracle und Teradata in ein Lakehouse auf Azure überführt; Infrastrukturkosten um 38 % gesenkt.",
				"900 Excel-Berichte durch 60 geprüfte Power-BI-Dashboards ersetzt; Monatsabschluss in vier statt neun Tagen.",
			],
		},
		{
			company: "Ulmenhof Versicherungsgruppe",
			position: "Cloud-Architekt",
			location: "Wuppertal",
			period: "01/2019 – 02/2022",
			bullets: [
				"Landing Zone auf Azure und AWS entworfen; C5- und ISO-27001-Prüfung ohne größere Feststellung.",
				"41 Anwendungen für Schäden und Verträge migriert, seither 99,95 % verfügbar.",
				"FinOps eingeführt und in zwei Jahren 2,4 Mio. € Cloudkosten gespart.",
			],
		},
		{
			company: "Federkiel Sparbank",
			position: "Senior BI-Entwickler",
			location: "Krefeld",
			period: "07/2013 – 12/2018",
			bullets: [
				"Erstes Data Warehouse der Bank für 1,8 Mio. Privatkunden und 120 Berichte aufgebaut.",
				"Monatliches Meldewesen automatisiert; ein statt sechs Tage Vorbereitung.",
			],
		},
	],
	education: [
		{
			school: "FernUniversität in Hagen",
			degree: "Master of Science",
			area: "Wirtschaftsinformatik",
			grade: "Note 1,6",
			location: "Hagen",
			period: "2015 – 2018",
		},
		{
			school: "Bergische Universität Wuppertal",
			degree: "Bachelor of Science",
			area: "Informationstechnologie",
			grade: "Note 1,7",
			location: "Wuppertal",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Cloud",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Datenplattform",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Datenmodelle"],
		},
		{
			name: "Governance",
			keywords: ["Data Governance", "ISO 27001", "BaFin VAIT", "FinOps"],
		},
	],
	certifications: [
		{
			title: "Azure Solutions Architect Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "Databricks Certified Data Engineer Professional",
			issuer: "Databricks",
			date: "2024",
		},
		{
			title: "TOGAF Enterprise Architecture Foundation",
			issuer: "The Open Group",
			date: "2020",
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
			language: "Französisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
