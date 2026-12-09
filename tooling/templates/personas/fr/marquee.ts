import type { Persona } from "../persona";

/** Marquee: a creative producer in Paris. */
export const marquee: Persona = {
	name: "Thomas Ferreira",
	headline: "Producteur créatif · Films & Contenus de marque",
	email: "thomas.ferreira@example.com",
	phone: "06 39 98 31 49",
	location: "Paris",
	website: {
		url: "https://example.com",
		label: "thomasferreira.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "tferreira.film",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@tferreira",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "tferreira",
			url: "https://example.com",
		},
	],
	summary:
		"**Producteur créatif, je porte les idées à l’écran dans les délais et le budget.** Onze ans de clips, courts métrages et campagnes de marque : plus de 90 productions jusqu’à 1,2 M€ de budget. Je monte les équipes, trouve les décors et garde réalisateurs, clients et labels alignés.",
	experience: [
		{
			company: "Films Rotative",
			position: "Producteur créatif senior",
			location: "Paris",
			period: "02/2022 – aujourd’hui",
			bullets: [
				"25 campagnes et clips par an (télécoms, food, labels), budgets de 80 000 € à 1,2 M€.",
				"96 % des projets livrés dans le budget ; marge de 18 % à 27 %.",
				"Réseau de 140 intermittents dans six villes ; une semaine de prépa gagnée par tournage.",
			],
		},
		{
			company: "Productions du Perron",
			position: "Producteur",
			location: "Paris",
			period: "03/2018 – 01/2022",
			bullets: [
				"38 clips produits ; onze dépassent 10 millions de vues.",
				"Première collection de courts métrages de la société : trois films, deux en festivals internationaux.",
			],
		},
		{
			company: "Seize Bornes Production",
			position: "Coordinateur de production",
			location: "Saint-Denis",
			period: "07/2015 – 02/2018",
			bullets: ["Coordination de plus de 60 tournages pub, des autorisations et castings à la postproduction."],
		},
	],
	projects: [
		{
			name: "Retour au lac, court métrage",
			period: "2025",
			description: "Drame de 19 minutes tourné au lac de Vassivière ; 14 festivals, deux prix.",
		},
		{
			name: "Campagne Voix des villages",
			period: "2024",
			description:
				"Campagne documentaire dans six villages pour un opérateur télécom ; 28 millions de vues, +19 points de notoriété.",
		},
	],
	education: [
		{
			school: "Université Sorbonne Nouvelle",
			degree: "Master",
			area: "Cinéma et audiovisuel, parcours production",
			grade: "Mention Bien",
			location: "Paris",
			period: "2010 – 2015",
		},
	],
	skills: [
		{
			name: "Production",
			keywords: ["Budget", "Plan de travail", "Équipe", "Repérages"],
		},
		{
			name: "Création",
			keywords: ["Note d’intention", "Casting", "Pitch"],
		},
		{
			name: "Outils",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Meilleur court métrage",
			awarder: "Festival du Lac",
			date: "2025",
		},
		{
			title: "Argent, craft film",
			awarder: "Pub du Sud",
			date: "2024",
		},
		{
			title: "Meilleur clip",
			awarder: "Trophées Image & Son",
			date: "2021",
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Portugais",
			fluency: "Bilingue",
			level: 5,
		},
		{
			language: "Anglais",
			fluency: "Courant (C1)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
