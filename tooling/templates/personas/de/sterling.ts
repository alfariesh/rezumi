import type { Persona } from "../persona";

/** Sterling: a corporate finance director in Frankfurt. */
export const sterling: Persona = {
	name: "Alexander von Rehden",
	headline: "Director · Corporate Finance",
	email: "alexander.vonrehden@example.com",
	phone: "+49 69 90009143",
	location: "Frankfurt am Main",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/a-von-rehden-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Corporate-Finance-Berater mit zwölf Jahren Erfahrung in M&A und Kapitalmarkt** für Infrastruktur-, Energie- und Konsumgüterunternehmen im DACH-Raum. 19 Transaktionen mit einem Volumen von 3,8 Mrd. € abgeschlossen.",
	experience: [
		{
			company: "Bankhaus Severin & Lohe",
			position: "Director, Corporate Finance",
			location: "Frankfurt am Main",
			period: "04/2021 – heute",
			bullets: [
				"Übernahme eines Zementherstellers für 480 Mio. € durch einen österreichischen Baukonzern geleitet, in sieben Monaten bis zum Signing.",
				"Kapitalerhöhung eines börsennotierten Netzbetreibers über 170 Mio. € begleitet, 1,6-fach überzeichnet.",
				"Ersten Green Bond des Hauses strukturiert: 280 Mio. € für einen Geothermie-Entwickler.",
				"Führung von vier Associates und Analysten; Modellvorlagen für das gesamte Team entwickelt.",
			],
		},
		{
			company: "Bankhaus Severin & Lohe",
			position: "Associate, Mergers & Acquisitions",
			location: "Frankfurt am Main",
			period: "01/2018 – 03/2021",
			bullets: [
				"Neun Kauf- und Verkaufsmandate über 1,5 Mrd. € umgesetzt, vor allem in Gesundheit, Logistik und Lebensmitteln.",
				"Datenräume und Bieterverfahren mit bis zu 30 Interessenten gesteuert.",
				"Bewertungsmodelle für über 40 Pitches erstellt; sechs wurden zu Mandaten.",
			],
		},
		{
			company: "Tannhof Transaktionsberatung",
			position: "Analyst, Transaction Services",
			location: "Stuttgart",
			period: "08/2012 – 07/2016",
			bullets: ["Financial Due Diligence und Bewertungsgutachten für 25 Transaktionen erstellt."],
		},
	],
	education: [
		{
			school: "Goethe-Universität Frankfurt",
			degree: "Master of Science",
			area: "Finance",
			grade: "Note 1,4",
			location: "Frankfurt am Main",
			period: "2016 – 2017",
		},
		{
			school: "Universität Mannheim",
			degree: "Bachelor of Science",
			area: "Betriebswirtschaftslehre",
			grade: "Note 1,6",
			location: "Mannheim",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified Valuation Analyst",
			issuer: "Institut für Wertermittlung Main",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transaktionen",
			keywords: ["M&A", "Eigenkapital", "Fremdfinanzierung"],
		},
		{
			name: "Analyse",
			keywords: ["Finanzmodelle", "DCF & LBO", "Bewertung"],
		},
		{
			name: "Tools",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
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
			fluency: "Verhandlungssicher (C2)",
			level: 0,
		},
		{
			language: "Französisch",
			fluency: "Gut (B2)",
			level: 0,
		},
	],
	interests: [
		{
			name: "Marathon",
		},
		{
			name: "Schach",
		},
		{
			name: "Mentoring für Studierende",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
