import type { Persona } from "../persona";

/** Purnama: a private banker in Frankfurt. */
export const purnama: Persona = {
	photo: "de-purnama.webp",
	name: "Katharina Ostermann",
	headline: "Senior Kundenberaterin · Private Banking",
	email: "k.ostermann@example.com",
	phone: "+49 69 90009188",
	location: "Frankfurt am Main",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/k-ostermann",
			link: "https://example.com",
		},
	],
	summary:
		"**Private Bankerin mit vierzehn Jahren Erfahrung in der Vermögensberatung**, heute für 48 Familien mit zusammen 1,3 Mrd. € Vermögen. Ich richte Portfolios an den Zielen der Familie aus, von der Unternehmensnachfolge bis zum Auslandsstudium der Kinder. Keine meiner 20 größten Kundenbeziehungen ging in fünf Jahren verloren.",
	experience: [
		{
			company: "Privatbank Lohmar & Thorn",
			position: "Senior Kundenberaterin, Private Banking",
			location: "Frankfurt",
			period: "01/2022 – heute",
			bullets: [
				"Betreuung von 48 vermögenden Familien mit 1,3 Mrd. €; Bestand in drei Jahren um 38 % ausgebaut.",
				"2025 netto 190 Mio. € neue Kundengelder gewonnen, Platz 1 von 26.",
				"Drei Nachwuchsberater gefördert; zwei in 18 Monaten befördert.",
			],
		},
		{
			company: "Privatbank Lohmar & Thorn",
			position: "Kundenberaterin, Private Banking",
			location: "Frankfurt",
			period: "07/2018 – 12/2021",
			bullets: [
				"Übernommenen Bestand von 35 Kunden von 170 auf 580 Mio. € ausgebaut.",
				"Anleihe- und Fondsportfolios ohne Beanstandung in vier Prüfungen.",
				"Quartalsgespräche mit Steuer- und Rechtsberatern eingeführt.",
			],
		},
		{
			company: "Mainufer Volkskasse",
			position: "Beraterin Premiumkunden",
			location: "Wiesbaden",
			period: "03/2014 – 06/2018",
			bullets: [
				"220 Premiumkunden mit 310 Mio. € betreut; Provisionserträge um 52 % gesteigert.",
				"2016 und 2017 unter den drei besten Beratern der Bank.",
			],
		},
		{
			company: "Mainufer Volkskasse",
			position: "Trainee, dann Privatkundenberaterin",
			location: "Wiesbaden",
			period: "08/2011 – 02/2014",
			bullets: ["Traineeprogramm abgeschlossen; Einlagen der Filiale um 12 Mio. € erhöht."],
		},
	],
	education: [
		{
			school: "Frankfurt School of Finance & Management",
			degree: "Master of Business Administration",
			area: "Finance (berufsbegleitend)",
			location: "Frankfurt",
			period: "2016 – 2018",
		},
		{
			school: "Johannes Gutenberg-Universität Mainz",
			degree: "Bachelor of Science",
			area: "Wirtschaftswissenschaften",
			grade: "Note 1,8",
			location: "Mainz",
			period: "2008 – 2011",
		},
	],
	awards: [
		{
			title: "Private Bankerin des Jahres",
			awarder: "Privatbank Lohmar & Thorn",
			date: "2024",
			description: "Höchstes Wachstum und beste Kundenbindung im gesamten Private Banking.",
		},
		{
			title: "Beste Neugeldgewinnung",
			awarder: "Privatbank Lohmar & Thorn",
			date: "2022",
			description: "150 Mio. € neue Kundengelder in einem Jahr.",
		},
		{
			title: "Bestenkreis Premiumberatung",
			awarder: "Mainufer Volkskasse",
			date: "2016, 2017",
			description: "Zweimal in Folge unter den besten 2 % der Berater.",
		},
	],
	skills: [
		{
			name: "Vermögensberatung",
			keywords: ["Portfolioaufbau", "Anleihen", "Nachfolgeplanung"],
		},
		{
			name: "Kundengewinnung",
			keywords: ["Akquise", "Family Office", "Geldwäscheprävention"],
		},
	],
	certifications: [
		{
			title: "Certified Financial Planner",
			issuer: "Finanzplaner-Kolleg Main",
			date: "2020",
		},
		{
			title: "Sachkunde Anlageberatung",
			issuer: "IHK Frankfurt am Main",
			date: "2014",
		},
		{
			title: "Versicherungsfachfrau",
			issuer: "IHK Wiesbaden",
			date: "2019",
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
			level: 5,
		},
		{
			language: "Italienisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
