import type { Persona } from "../persona";

/** Nusa: a performance marketer in Lyon. */
export const nusa: Persona = {
	name: "Yasmine Chérif",
	headline: "Responsable marketing digital · Acquisition & Social",
	email: "yasmine.cherif@example.com",
	phone: "06 39 98 11 21",
	location: "Lyon",
	website: {
		url: "https://example.com",
		label: "yasminecherif.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/yasmine-cherif-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@yasmine.cherif.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Responsable marketing digital, quatre ans d’expérience en publicité, contenu et réseaux sociaux pour des marques grand public.** Je construis des campagnes aux objectifs clairs, teste de nouvelles créas chaque semaine et déplace le budget là où ça vend. J’ai géré 1,6 M€ d’achat média.",
	experience: [
		{
			company: "Meubles Sous les Toits",
			position: "Responsable marketing digital",
			location: "Lyon",
			period: "03/2024 – aujourd’hui",
			bullets: [
				"Campagnes Meta, Google et TikTok, 40 000 € par mois ; ROAS de 2,9 à 4,6 en un an.",
				"Tests hebdo avec 25 nouvelles créas ; coût par achat en baisse de 38 %.",
				"Instagram et TikTok de 40 000 à 210 000 abonnés.",
			],
		},
		{
			company: "Agence Contre-Allée",
			position: "Chargée de marketing digital",
			location: "Villeurbanne",
			period: "09/2022 – 02/2024",
			bullets: [
				"Campagnes de neuf clients (food, éducation, immobilier), 300 000 € par an.",
				"Coût par lead d’un promoteur de 35 € à 15 € grâce à de nouvelles landing pages.",
			],
		},
		{
			company: "Les Bugnes de Mamie Jo",
			position: "Stagiaire réseaux sociaux",
			location: "Saint-Étienne",
			period: "01/2022 – 05/2022",
			bullets: ["150 publications rédigées et programmées ; commandes en ligne en hausse de 60 % pendant le stage."],
		},
	],
	education: [
		{
			school: "Université Lumière Lyon 2",
			degree: "Master",
			area: "Communication numérique",
			grade: "Mention Bien",
			location: "Lyon",
			period: "2017 – 2022",
		},
	],
	skills: [
		{
			name: "Publicité",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Contenu & social",
			keywords: ["Rédaction pub", "Vidéo courte", "CapCut", "Canva"],
		},
		{
			name: "Analyse",
			keywords: ["GA4", "Looker Studio", "Tests A/B", "Excel"],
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
			language: "Arabe",
			fluency: "Intermédiaire",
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
