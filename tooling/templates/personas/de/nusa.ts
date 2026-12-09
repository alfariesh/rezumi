import type { Persona } from "../persona";

/** Nusa: a performance marketer in Hamburg. */
export const nusa: Persona = {
	name: "Jasmin Wegener",
	headline: "Online-Marketing-Managerin · Performance & Social",
	email: "jasmin.wegener@example.com",
	phone: "+49 40 66969121",
	location: "Hamburg",
	website: {
		url: "https://example.com",
		label: "jasminwegener.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/jasmin-wegener-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@jasmin.wegener.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Online-Marketing-Managerin mit vier Jahren Erfahrung in Anzeigen, Content und Social Media für Konsummarken.** Ich plane Kampagnen mit klaren Zielen, teste jede Woche neue Motive und verschiebe Budget dorthin, wo verkauft wird. Bisher 2,1 Mio. € Werbebudget verantwortet.",
	experience: [
		{
			company: "Pfirsich & Kiefer Wohnen",
			position: "Online-Marketing-Managerin",
			location: "Hamburg",
			period: "03/2024 – heute",
			bullets: [
				"Anzeigen auf Meta, Google und TikTok mit 55.000 € Monatsbudget gesteuert; ROAS in einem Jahr von 2,9 auf 4,6 erhöht.",
				"Wöchentliche Tests mit 25 neuen Motiven eingeführt; Kosten pro Kauf um 38 % gesenkt.",
				"Instagram und TikTok von 40.000 auf 210.000 Follower ausgebaut.",
			],
		},
		{
			company: "Agentur Stellwerk Neun",
			position: "Junior Online-Marketing-Managerin",
			location: "Hamburg",
			period: "09/2022 – 02/2024",
			bullets: [
				"Anzeigen für neun Kunden aus Food, Bildung und Immobilien mit 400.000 € Jahresbudget betreut.",
				"Kosten pro Anfrage eines Hausbauers mit neuen Landingpages von 45 € auf 20 € gesenkt.",
			],
		},
		{
			company: "Tante Dorles Küche",
			position: "Praktikantin Social Media",
			location: "Lüneburg",
			period: "01/2022 – 05/2022",
			bullets: ["150 Beiträge geschrieben und geplant; Onlinebestellungen im Praktikum um 60 % gestiegen."],
		},
	],
	education: [
		{
			school: "Leuphana Universität Lüneburg",
			degree: "Bachelor of Arts",
			area: "Kulturwissenschaften, Digitale Medien",
			grade: "Note 1,7",
			location: "Lüneburg",
			period: "2018 – 2022",
		},
	],
	skills: [
		{
			name: "Anzeigen",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Content & Social",
			keywords: ["Texten", "Kurzvideos", "CapCut", "Canva"],
		},
		{
			name: "Analyse",
			keywords: ["GA4", "Looker Studio", "A/B-Tests", "Excel"],
		},
	],
	certifications: [
		{
			title: "Google Ads Search Certification",
			issuer: "Google",
			date: "2024",
		},
		{
			title: "Meta Certified Digital Marketing Associate",
			issuer: "Meta",
			date: "2023",
		},
		{
			title: "Google Analytics Certification",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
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
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Spanisch",
			fluency: "Gut (B1)",
			level: 3,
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
