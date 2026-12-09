import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in Hamburg. */
export const graphite: Persona = {
	name: "Karim Nasser",
	headline: "Engineering Manager · Zahlungsinfrastruktur",
	email: "karim.nasser@example.com",
	phone: "+49 40 66969116",
	location: "Hamburg",
	website: {
		url: "https://example.com",
		label: "karimnasser.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "karim-nasser-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "karim-nasser-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Engineering Manager und ehemaliger Backend-Entwickler mit elf Jahren Fintech-Erfahrung**, heute verantwortlich für ein Zahlungsgateway mit 1,6 Mrd. € Monatsvolumen. Geld soll beim ersten Mal richtig ankommen: idempotente APIs, faire Rufbereitschaft und Audits ohne Drama.",
	experience: [
		{
			company: "Talerfluss",
			position: "Engineering Manager, Zahlungskern",
			location: "Hamburg",
			period: "02/2023 – heute",
			bullets: [
				"18 Entwickler in drei Teams für Kartenzahlung, SEPA und Händlerauszahlung; acht eingestellt, drei befördert.",
				"API-Verfügbarkeit von 99,90 % auf 99,98 % erhöht und Störungsminuten um 70 % gesenkt.",
				"40 Services ohne größere Feststellung durch PCI DSS 4.0 geführt.",
			],
		},
		{
			company: "Talerfluss",
			position: "Senior Backend-Entwickler",
			location: "Hamburg",
			period: "03/2020 – 01/2023",
			bullets: [
				"Doppelte Buchführung in Go und PostgreSQL für 2 Mio. Transaktionen am Tag; Abgleich in vier Stunden statt drei Tagen.",
				"Abrechnung auf Kafka umgestellt; Händler erhalten ihr Geld am selben Tag.",
			],
		},
		{
			company: "Quarzberg Kredit",
			position: "Backend-Entwickler",
			location: "Lübeck",
			period: "08/2015 – 02/2020",
			bullets: [
				"APIs für Auszahlung und Rückzahlung in Java für 600.000 Kreditnehmer entwickelt.",
				"Regelwerk gegen Betrug ergänzt; im ersten Jahr verdächtige Anträge über 2,9 Mio. € gestoppt.",
			],
		},
	],
	education: [
		{
			school: "Technische Universität Hamburg",
			degree: "Bachelor of Science",
			area: "Informatik-Ingenieurwesen",
			grade: "Note 1,8",
			location: "Hamburg",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Backend",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Zahlungen",
			keywords: ["Buchung & Abgleich", "ISO 20022", "SEPA", "PCI DSS"],
		},
		{
			name: "Plattform",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Führung",
			keywords: ["Recruiting", "Störungsmanagement", "Coaching", "OKRs"],
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "PCI Professional (PCIP)",
			issuer: "PCI Security Standards Council",
			date: "2023",
		},
		{
			title: "Führung in der Softwareentwicklung",
			issuer: "Alster Tech-Kolleg",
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
			language: "Arabisch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
