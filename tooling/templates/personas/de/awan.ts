import type { Persona } from "../persona";

/** Awan: a social media and community manager in Freiburg. */
export const awan: Persona = {
	name: "Finja Sommerfeld",
	headline: "Social-Media- & Community-Managerin",
	email: "finja.sommerfeld@example.com",
	phone: "+49 171 3920037",
	location: "Freiburg im Breisgau",
	details: [
		{
			icon: "instagram",
			text: "@finja.sommerfeld.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/finja-sommerfeld",
			link: "https://example.com",
		},
	],
	summary:
		"**Social-Media- und Community-Managerin mit drei Jahren Erfahrung in Lifestyle-Marken.** Ich plane Inhalte, die Menschen speichern und teilen, betreue die Community dahinter, von der Chatgruppe bis zum Monatstreffen, und lese aus den Zahlen, was wirkt. Bei Kiesel & Sohle habe ich eine Community mit 38.000 Mitgliedern aufgebaut.",
	experience: [
		{
			company: "Kiesel & Sohle",
			position: "Social-Media- & Community-Managerin",
			location: "Freiburg",
			period: "02/2025 – heute",
			bullets: [
				"Instagram, TikTok und Community eines Schuh- und Taschenlabels; in 18 Monaten von 64.000 auf 210.000 Follower.",
				"Sohlenclub gegründet: 38.000 Mitglieder, die 2,4-mal so oft wieder kaufen.",
				"120 kleine Creator im Jahr mit festem Budget von 50.000 €; Kosten pro Verkauf um 41 % gesenkt.",
			],
		},
		{
			company: "Stille Bucht Hotels",
			position: "Social-Media-Managerin",
			location: "Konstanz",
			period: "09/2023 – 01/2025",
			bullets: [
				"Inhalte für vier Boutiquehotels; Direktbuchungen über Instagram von 6 % auf 15 % gesteigert.",
				"Antwortzeit auf Nachrichten von drei Stunden auf 20 Minuten verkürzt.",
			],
		},
		{
			company: "Dreisamgeschichten",
			position: "Praktikantin Content",
			location: "Freiburg",
			period: "02/2023 – 07/2023",
			bullets: [
				"90 Kurzvideos über lokale Gastronomie geschrieben und geschnitten; eine Serie mit über 2 Mio. Aufrufen.",
			],
		},
	],
	education: [
		{
			school: "Albert-Ludwigs-Universität Freiburg",
			degree: "Bachelor of Arts",
			area: "Medienkulturwissenschaft",
			grade: "Note 1,6",
			location: "Freiburg",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "Stadtspaziergänge „Langsam, Freiburg“",
			period: "2025 – heute",
			description: "Monatliche Touren für Clubmitglieder; bisher 1.600 Teilnehmende.",
		},
		{
			name: "Fotoaktion #RausVorDieTür",
			period: "2025",
			description: "4.300 Beiträge aus der Kundschaft; die besten wurden zum Jahreskatalog.",
		},
	],
	skills: [
		{
			name: "Social Media",
			keywords: ["Contentplanung", "Kurzvideos", "Texten"],
		},
		{
			name: "Community",
			keywords: ["Aufbau", "Events", "Creator-Kooperationen"],
		},
		{
			name: "Analyse",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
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
	interests: [
		{
			name: "Analogfotografie",
		},
		{
			name: "Freiwasserschwimmen",
		},
	],
	certifications: [
		{
			title: "Meta Certified Community Manager",
			issuer: "Meta",
			date: "2024",
		},
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2023",
		},
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
