import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Munich. */
export const vector: Persona = {
	name: "Lukas Brenninger",
	headline: "Senior Backend-Entwickler · Zahlungen & Bestellsysteme",
	email: "lukas.brenninger@example.com",
	phone: "+49 89 99998151",
	location: "München",
	website: {
		url: "https://example.com",
		label: "lukasbrenninger.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/lukas-brenninger-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lukas-brenninger-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Backend-Entwickler mit sieben Jahren Erfahrung in Bestell-, Zahlungs- und Logistiksystemen** mit TypeScript und Java. Meine APIs bleiben auch bei Lastspitzen schnell.",
	skills: [
		{
			name: "Sprachen",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Daten & Cloud",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Werkzeuge",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Frontend & Team",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Isarkorb Commerce",
			position: "Senior Backend-Entwickler",
			location: "München",
			period: "01/2024 – heute",
			bullets: [
				"Fachliche Leitung von 5 Entwicklern für Checkout und Zahlung, bis zu 1,8 Mio. Bestellungen am Tag.",
				"Bestellmonolith in 6 Node.js-Services auf Kafka aufgeteilt; p99-Latenz von 1,2 s auf 280 ms gesenkt.",
				"Idempotenzschlüssel und Abgleichjob eingeführt; keine Doppelbuchungen mehr.",
			],
		},
		{
			company: "Isarkorb Commerce",
			position: "Backend-Entwickler",
			location: "München",
			period: "02/2021 – 12/2023",
			bullets: [
				"Aktions-Engine in Java entwickelt: 12.000 Kampagnen im Monat, 300.000 gleichzeitige Nutzer.",
				"Nächtliche Reports auf AWS Lambda umgestellt; Infrastrukturkosten um 62 % gesenkt.",
			],
		},
		{
			company: "Postillon Kurierdienste",
			position: "Softwareentwickler",
			location: "Augsburg",
			period: "08/2019 – 01/2021",
			bullets: ["API zur Sendungsverfolgung in TypeScript für 40 Partnerkuriere, 99,95 % verfügbar."],
		},
	],
	projects: [
		{
			name: "warteschlange-pg",
			period: "2022 – heute",
			description: "Job-Queue für TypeScript auf PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/lukas-brenninger-dev/warteschlange-pg",
			},
		},
		{
			name: "cent-genau",
			period: "2020",
			description: "Exakte Geldarithmetik und Währungsformate; 9.000 npm-Downloads pro Woche.",
		},
	],
	education: [
		{
			school: "Technische Universität München",
			degree: "Bachelor of Science",
			area: "Informatik",
			grade: "Note 1,7",
			location: "München",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2023",
		},
		{
			title: "AWS Certified Developer – Associate",
			issuer: "Amazon Web Services",
			date: "2022",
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
			fluency: "Fließend (C1)",
			level: 0,
		},
	],
	columns: {
		skills: 2,
		certifications: 2,
		languages: 2,
	},
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
