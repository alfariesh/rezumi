import type { Persona } from "../persona";

/** Kirana: a brand designer in Nantes. */
export const kirana: Persona = {
	photo: "fr-kirana.webp",
	name: "Bastien Corvel",
	headline: "Designer de marque & graphiste",
	email: "bastien.corvel@example.com",
	phone: "06 39 98 41 42",
	location: "Nantes",
	website: {
		url: "https://example.com",
		label: "bastiencorvel.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/bastien-corvel",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/bastien-corvel",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer de marque, neuf ans d’expérience dans l’alimentation, les boissons et le lifestyle.** À partir d’un brief, je construis un système visuel clair, du logo au packaging, et je le garde cohérent quand la marque grandit. Deux prix de design pour mon travail avec des artisans et petites entreprises.",
	experience: [
		{
			company: "Studio Citron Vert",
			position: "Designer de marque senior",
			location: "Nantes",
			period: "03/2022 – aujourd’hui",
			bullets: [
				"Plus de 25 projets de marque, de l’hôtel de charme au réseau de 40 coffee shops.",
				"Refonte d’une marque de cosmétiques de Noirmoutier ; de 12 à 85 points de vente en un an.",
				"Modèle de charte graphique ; livraison en une semaine au lieu de trois.",
			],
		},
		{
			company: "Agence Osmonde",
			position: "Graphiste",
			location: "Paris",
			period: "07/2019 – 02/2022",
			bullets: [
				"Campagnes et contenus sociaux pour dix marques ; l’une touche 6 millions de personnes.",
				"Bibliothèque d’illustrations partagée ; temps de production divisé par deux.",
			],
		},
		{
			company: "Brûlerie de la Bouillotte",
			position: "Graphiste",
			location: "Nantes",
			period: "02/2017 – 06/2019",
			bullets: ["Packaging de 18 cafés et cartes de 6 établissements."],
		},
	],
	projects: [
		{
			name: "Tisserands d’Avrel : identité",
			period: "2024",
			description: "Logo, packaging et boutique éphémère pour une coopérative de 120 tisserands ; ventes doublées.",
		},
		{
			name: "Signalétique du Parcours gourmand",
			period: "2023",
			description: "Plan, panneaux et pictos d’un parcours de 3 km, 9 000 visiteurs par mois.",
		},
	],
	education: [
		{
			school: "École de design Nantes Atlantique",
			degree: "Master",
			area: "Design graphique et identité de marque",
			grade: "Mention Bien",
			location: "Nantes",
			period: "2012 – 2016",
		},
	],
	awards: [
		{
			title: "Or, design packaging",
			awarder: "Prix du design Loire-Atlantique",
			date: "2024",
		},
		{
			title: "Meilleure marque, petite entreprise",
			awarder: "Festival graphique de l’Ouest",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Marque",
			keywords: ["Identité visuelle", "Charte graphique", "Direction artistique"],
		},
		{
			name: "Design",
			keywords: ["Packaging", "Typographie", "Illustration", "Signalétique"],
		},
		{
			name: "Production",
			keywords: ["Prépresse", "Gestion des couleurs", "Mockups"],
		},
		{
			name: "Outils",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{
			title: "Adobe Certified Professional: Illustrator",
			issuer: "Adobe",
			date: "2021",
		},
		{
			title: "Fondamentaux de la stratégie de marque",
			issuer: "Atelier ouvert de l’identité",
			date: "2023",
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
			language: "Japonais",
			fluency: "Intermédiaire",
			level: 3,
		},
	],
	interests: [
		{
			name: "Calligraphie",
		},
		{
			name: "Textiles anciens",
		},
		{
			name: "Céramique",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
