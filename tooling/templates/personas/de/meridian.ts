import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Cologne. */
export const meridian: Persona = {
	photo: "de-meridian.webp",
	name: "Selin Aksoy",
	headline: "Senior Produktmanagerin · Zahlungsverkehr",
	email: "selin.aksoy@example.com",
	phone: "+49 221 4710142",
	location: "Köln",
	website: {
		url: "https://example.com",
		label: "selinaksoy.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/selin-aksoy-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Produktmanagerin mit acht Jahren Erfahrung im digitalen Zahlungsverkehr**, vom Händler-Onboarding bis zum Checkout mit 4 Millionen Nutzern im Monat. Aus Nutzerforschung und Daten entwickle ich Roadmaps, die Entwicklungsteams überzeugen, und liefere in kleinen, messbaren Schritten.",
	experience: [
		{
			company: "Groschenlauf",
			position: "Senior Produktmanagerin",
			location: "Köln",
			period: "03/2022 – heute",
			bullets: [
				"Leitung des Checkout-Teams mit 11 Personen; Quote erfolgreicher Zahlungen in einem Jahr von 91 % auf 97,5 % erhöht.",
				"Geteilte Rechnungen und gespeicherte Karten eingeführt, heute 18 % des Monatsvolumens.",
				"Wöchentliche Experimentrunde mit Data Science aufgebaut: über 40 A/B-Tests im Jahr.",
			],
		},
		{
			company: "Groschenlauf",
			position: "Produktmanagerin, Händlerplattform",
			location: "Köln",
			period: "01/2019 – 02/2022",
			bullets: [
				"Händler-Onboarding durch automatische Dokumentenprüfung von fünf Tagen auf unter eine Stunde verkürzt.",
				"Zahl aktiver Kleinhändler mit einem Self-Service-Dashboard von 60.000 auf 310.000 gesteigert.",
			],
		},
		{
			company: "Frachtlotse West",
			position: "Junior Produktmanagerin",
			location: "Düsseldorf",
			period: "07/2016 – 12/2018",
			bullets: [
				"Live-Sendungsverfolgung für 1.200 Fahrer eingeführt; ein Drittel weniger Rückfragen zum Lieferstatus.",
			],
		},
	],
	education: [
		{
			school: "RWTH Aachen",
			degree: "Bachelor of Science",
			area: "Wirtschaftsingenieurwesen",
			grade: "Note 1,8",
			location: "Aachen",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Produkt",
			keywords: ["Discovery", "Roadmapping", "Pricing", "OKRs"],
		},
		{
			name: "Daten",
			keywords: ["SQL", "A/B-Tests", "Amplitude", "Looker"],
		},
		{
			name: "Umsetzung",
			keywords: ["Scrum", "Spezifikationen", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Risikomanagement im Zahlungsverkehr",
			issuer: "Rheinische Zahlungsakademie",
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
			language: "Türkisch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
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
