import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Essen. */
export const cobalt: Persona = {
	name: "Sabine Kortmann",
	headline: "Leiterin Steuern · Betriebsprüfung & Tax Compliance",
	email: "sabine.kortmann@example.com",
	phone: "+49 171 3920033",
	location: "Essen",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/sabine-kortmann-tax",
			link: "https://example.com",
		},
	],
	summary:
		"**Steuerberaterin mit 14 Jahren Erfahrung in Betriebsprüfung und Tax Compliance** für Energie- und Rohstoffkonzerne, heute Leiterin Steuern eines kommunalen Energiekonzerns mit 8,9 Mrd. € Umsatz. Ich sorge für saubere Erklärungen in 23 Gesellschaften und für einen klaren Blick des Vorstands auf Steuerrisiken.",
	experience: [
		{
			company: "Emscherkraft Energie AG",
			position: "Leiterin Steuern",
			location: "Essen",
			period: "01/2021 – heute",
			bullets: [
				"Führung von 16 Mitarbeitenden für Körperschaft-, Gewerbe- und Umsatzsteuer; vier Jahre ohne verspätete Erklärung.",
				"9 Betriebsprüfungen und 4 Einspruchsverfahren begleitet; Nachforderungen um 130 Mio. € (71 %) reduziert.",
			],
		},
		{
			company: "Emscherkraft Energie AG",
			position: "Senior Steuerprüferin, Interne Revision",
			location: "Essen",
			period: "03/2017 – 12/2020",
			bullets: [
				"Steuerpositionen von 15 Gesellschaften im Jahr geprüft; 21 Mio. € Vorsteuer zurückgeholt.",
				"Konzernhandbuch Steuerprüfung verfasst, seit 2019 Standard der Revision.",
			],
		},
		{
			company: "Steuerkanzlei Baldeney",
			position: "Steuerassistentin, dann Steuerberaterin",
			location: "Dortmund",
			period: "08/2012 – 02/2017",
			bullets: ["25 Mandanten aus Bergbau, Anlagenbau und Forstwirtschaft bei Erklärungen und Prüfungen betreut."],
		},
	],
	education: [
		{
			school: "Universität Münster",
			degree: "Master of Laws",
			area: "Steuerwissenschaften",
			grade: "Note 1,5",
			location: "Münster",
			period: "2015 – 2017",
		},
		{
			school: "Universität Duisburg-Essen",
			degree: "Bachelor of Science",
			area: "Betriebswirtschaftslehre",
			grade: "Note 1,7",
			location: "Essen",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Steuerberaterin",
			issuer: "Steuerberaterkammer Westfalen-Lippe",
			date: "2016",
		},
		{
			title: "Fachberaterin Internationales Steuerrecht",
			issuer: "Steuerkolleg Ruhrtal",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Tax Compliance Officer",
			issuer: "Institut für Steuerrisiko Lippe",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Steuern",
			keywords: ["Körperschaftsteuer", "Umsatzsteuer", "Verrechnungspreise", "Einsprüche"],
		},
		{
			name: "Governance",
			keywords: ["Tax CMS", "COSO", "Vorstandsberichte"],
		},
		{
			name: "Systeme",
			keywords: ["SAP S/4HANA", "DATEV", "IDEA", "Power BI"],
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
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
