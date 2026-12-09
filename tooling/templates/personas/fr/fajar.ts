import type { Persona } from "../persona";

/** Fajar: a communication graduate in Toulouse. */
export const fajar: Persona = {
	name: "Sarah Delmas",
	headline: "Jeune diplômée en communication · RP & Contenu",
	email: "sarah.delmas@example.com",
	phone: "06 39 98 40 42",
	location: "Toulouse",
	website: {
		url: "https://example.com",
		label: "sarahdelmas.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/sarah-delmas-rp",
			link: "https://example.com",
		},
	],
	summary:
		"**Jeune diplômée en communication, je cherche un premier poste en relations presse ou en contenu.** En stage et en alternance, j’ai écrit des communiqués réellement repris, bâti des calendriers éditoriaux et analysé les chiffres. Quatre ans dans les médias étudiants m’ont rendue rapide : bouclages, interviews et vidéos courtes.",
	education: [
		{
			school: "Université Toulouse Capitole",
			degree: "Master",
			area: "Communication des organisations",
			grade: "Mention Bien",
			location: "Toulouse",
			period: "2021 – 2026",
			description: "Mémoire : Comment les mairies répondent aux plaintes sur Instagram, analyse de 2 400 commentaires.",
		},
	],
	experience: [
		{
			company: "Agence Pastel & Brique",
			position: "Chargée de RP et contenu (alternance)",
			location: "Toulouse (hybride)",
			period: "10/2025 – 03/2026",
			bullets: [
				"18 communiqués pour quatre clients en food et tourisme ; 12 repris par la presse régionale et nationale.",
				"Revue de presse hebdomadaire de plus de 300 articles.",
				"Co-organisation d’un lancement produit avec 120 invités et 35 journalistes.",
			],
		},
		{
			company: "Randos Pyrène",
			position: "Stagiaire réseaux sociaux",
			location: "Foix",
			period: "06/2025 – 08/2025",
			bullets: [
				"Calendrier éditorial de trois mois pour Instagram et TikTok ; de 8 000 à 21 000 abonnés.",
				"Montage de 30 vidéos courtes ; un clip sur une cascade atteint 1,2 million de vues.",
			],
		},
	],
	volunteer: [
		{
			organization: "Journal étudiant L’Arsenal libre",
			location: "Toulouse",
			period: "2023 – 2026",
			description:
				"Rédactrice en chef (2025) : 24 rédacteurs, 140 articles publiés, site porté à 45 000 lecteurs par mois.",
		},
		{
			organization: "Radio étudiante Onde Garonne",
			location: "Toulouse",
			period: "2022 – 2024",
			description: "Animation et production d’un talk-show hebdomadaire : 52 émissions, 9 000 écoutes en podcast.",
		},
	],
	skills: [
		{
			name: "RP",
			keywords: ["Communiqués", "Veille presse", "Événementiel"],
		},
		{
			name: "Contenu",
			keywords: ["Rédaction", "Vidéo courte", "Calendrier éditorial"],
		},
		{
			name: "Outils",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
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
			fluency: "Courant (C1)",
			level: 4,
		},
		{
			language: "Espagnol",
			fluency: "Courant (B2)",
			level: 4,
		},
	],
	interests: [
		{
			name: "Podcasts",
		},
		{
			name: "Photo de rue",
		},
		{
			name: "Pâtisserie",
		},
	],
	titles: {
		volunteer: "Médias étudiants",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
