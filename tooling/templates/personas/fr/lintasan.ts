import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Rennes. */
export const lintasan: Persona = {
	name: "Chloé Hamon",
	headline: "Data analyst junior · Diplômée en statistique",
	email: "chloe.hamon@example.com",
	phone: "06 39 98 40 35",
	location: "Rennes",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/chloe-hamon-stats",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/chloe-hamon-stats",
			link: "https://example.com",
		},
	],
	summary:
		"**Diplômée en statistique et data analyst junior, deux ans d’expérience** en livraison de courses, assurance et enquêtes. J’écris du SQL propre, je construis des tableaux de bord utilisés chaque semaine et je vérifie chaque chiffre avant qu’il n’arrive sur une slide.",
	experience: [
		{
			company: "Panier Express",
			position: "Data analyst junior",
			location: "Rennes (hybride)",
			period: "06/2025 – aujourd’hui",
			bullets: [
				"Suivi quotidien des ruptures dans 62 entrepôts ; manque à gagner en baisse de 11 % en deux trimestres.",
				"Analyse de 14 tests A/B promo ; arrêt de deux campagnes qui coûtaient 85 000 € par mois.",
			],
		},
		{
			company: "Mutuelle des Trois Rivières",
			position: "Data analyst (alternance)",
			location: "Nantes",
			period: "07/2024 – 12/2024",
			bullets: ["Nettoyage de 300 000 dossiers sinistres et repérage de 1 900 doublons probables à vérifier."],
		},
		{
			company: "Laboratoire d’enquêtes Vilaine",
			position: "Stagiaire en recherche sociale",
			location: "Redon",
			period: "11/2023 – 02/2024",
			bullets: ["Pondération et analyse sous R d’une enquête de 1 200 ménages pour un rapport sur les mobilités."],
		},
	],
	education: [
		{
			school: "ENSAI",
			degree: "Diplôme d’ingénieur",
			area: "Statistique, data science",
			grade: "Mention Bien",
			location: "Bruz",
			period: "2022 – 2025",
		},
	],
	projects: [
		{
			name: "Qualité de l’air à Rennes",
			period: "2025",
			description: "Appli Python et Streamlit sur données ouvertes ; prévision des PM2,5 du lendemain.",
		},
		{
			name: "Prix sur les marchés",
			period: "2024",
			description: "Tableau de bord Tableau des prix des fruits, légumes et œufs sur 35 marchés ; plus de 3 000 vues.",
		},
	],
	skills: [
		{
			name: "Données",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Statistique",
			keywords: ["Régression", "Tests A/B", "Pondération"],
		},
		{
			name: "Visualisation",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
			date: "2026",
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Anglais",
			fluency: "Courant (B2)",
			level: 4,
		},
		{
			language: "Coréen",
			fluency: "Notions",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
