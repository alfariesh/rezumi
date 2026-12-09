import type { Persona } from "../persona";

/** Awan: a social media and community manager in Brest. */
export const awan: Persona = {
	name: "Nolwenn Le Gall",
	headline: "Social media & Community manager",
	email: "nolwenn.legall@example.com",
	phone: "06 39 98 40 37",
	location: "Brest",
	details: [
		{
			icon: "instagram",
			text: "@nolwenn.legall.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nolwenn-le-gall",
			link: "https://example.com",
		},
	],
	summary:
		"**Social media et community manager, trois ans d’expérience auprès de marques lifestyle.** Je planifie des contenus que l’on enregistre et partage, j’anime la communauté qui les porte, du groupe de discussion aux rencontres mensuelles, et je lis les chiffres pour savoir ce qui marche. Chez Grève & Goémon, j’ai fédéré 38 000 membres.",
	experience: [
		{
			company: "Grève & Goémon",
			position: "Social media & Community manager",
			location: "Brest",
			period: "02/2025 – aujourd’hui",
			bullets: [
				"Instagram, TikTok et communauté d’une marque de chaussures et sacs ; de 64 000 à 210 000 abonnés en 18 mois.",
				"Création du Club Grève : 38 000 membres qui rachètent 2,4 fois plus souvent.",
				"120 micro-créateurs par an pour un budget fixe de 160 000 € ; coût par vente en baisse de 41 %.",
			],
		},
		{
			company: "Les Cabanes de l’Aber",
			position: "Social media manager",
			location: "Crozon",
			period: "09/2023 – 01/2025",
			bullets: [
				"Contenus pour quatre hôtels de charme ; réservations directes via Instagram de 6 % à 15 %.",
				"Délai de réponse aux messages ramené de trois heures à 20 minutes.",
			],
		},
		{
			company: "Récits du Finistère",
			position: "Stagiaire contenu",
			location: "Quimper",
			period: "02/2023 – 07/2023",
			bullets: [
				"Écriture et montage de 90 vidéos courtes sur la cuisine locale ; une série dépasse 2 millions de vues.",
			],
		},
	],
	education: [
		{
			school: "Université de Bretagne Occidentale",
			degree: "Licence",
			area: "Information et communication",
			grade: "Mention Bien",
			location: "Brest",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "Balades lentes à Brest",
			period: "2025 – aujourd’hui",
			description: "Sorties mensuelles pour les membres du club ; 1 600 participants à ce jour.",
		},
		{
			name: "Campagne photo #DehorsDemain",
			period: "2025",
			description: "4 300 publications de clients ; les meilleures forment le catalogue annuel.",
		},
	],
	skills: [
		{
			name: "Réseaux sociaux",
			keywords: ["Ligne éditoriale", "Vidéo courte", "Rédaction"],
		},
		{
			name: "Communauté",
			keywords: ["Animation", "Événements", "Partenariats créateurs"],
		},
		{
			name: "Analyse",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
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
			fluency: "Courant (C1)",
			level: 4,
		},
		{
			language: "Breton",
			fluency: "Intermédiaire",
			level: 3,
		},
	],
	interests: [
		{
			name: "Photo argentique",
		},
		{
			name: "Plongée sous-marine",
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
