import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in Hanover. */
export const menara: Persona = {
	name: "Christoph Wendland, CFA",
	headline: "Manager Projektfinanzierung · Straßen & Häfen",
	email: "c.wendland@example.com",
	phone: "+49 171 3920038",
	location: "Hannover",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/c-wendland-pf",
			link: "https://example.com",
		},
	],
	summary:
		"**CFA Charterholder mit zwölf Jahren Erfahrung in der Infrastrukturfinanzierung**, heute zuständig für Straßen und Häfen einer landeseigenen Gesellschaft. Ich habe Projektkredite, Anleihen und ÖPP-Verträge über 1,9 Mrd. € abgeschlossen, mit Modellen, denen Banken vertrauen, und Strukturen, die die Aufsicht genehmigt.",
	experience: [
		{
			company: "Leinetal Infrastrukturgesellschaft",
			position: "Manager Projektfinanzierung",
			location: "Hannover",
			period: "01/2022 – heute",
			bullets: [
				"Konsortialkredit über 890 Mio. € mit sieben Banken für 112 km Autobahn abgeschlossen, 65 Basispunkte unter Plan.",
				"Ersten Green Bond strukturiert (280 Mio. €, 3,1-fach überzeichnet) für zwei Hafenausbauten.",
				"Führung von fünf Analysten; Bankenprüfung dank Standardmodell in zehn Tagen statt vier Wochen.",
			],
		},
		{
			company: "Förderbank Nordmark",
			position: "Senior Referent, Infrastrukturfinanzierung",
			location: "Kiel",
			period: "03/2017 – 12/2021",
			bullets: [
				"Kredite über 600 Mio. € für Straßen, Kraftwerke und Wasserprojekte vergeben und begleitet, ohne Ausfall.",
				"Due Diligence für elf ÖPP-Angebote geleitet.",
			],
		},
		{
			company: "Wacholder & Fink Beratung",
			position: "Analyst, Transaktionsberatung",
			location: "Hamburg",
			period: "08/2014 – 02/2017",
			bullets: ["Finanzmodelle für 14 öffentliche Ausschreibungen erstellt, von der Machbarkeit bis zum Abschluss."],
		},
	],
	education: [
		{
			school: "Universität Mannheim",
			degree: "Master of Science",
			area: "Betriebswirtschaftslehre (Finance)",
			grade: "Note 1,4",
			location: "Mannheim",
			period: "2012 – 2014",
		},
		{
			school: "Technische Universität Braunschweig",
			degree: "Bachelor of Science",
			area: "Bauingenieurwesen",
			grade: "Note 1,8",
			location: "Braunschweig",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Projektfinanzierung",
			keywords: ["Finanzmodelle", "Kreditstruktur", "Konsortialkredite"],
		},
		{
			name: "Kapitalmarkt",
			keywords: ["Green Bonds", "Schuldscheine", "Ratings"],
		},
		{
			name: "Öffentliche Hand",
			keywords: ["ÖPP-Verträge", "Verfügbarkeitsmodelle", "Bürgschaften"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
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
		{
			language: "Spanisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	awards: [
		{
			title: "Straßenfinanzierung des Jahres",
			awarder: "Infrastrukturpreis Nordkante",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
