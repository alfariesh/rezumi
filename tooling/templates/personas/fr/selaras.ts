import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in Paris. */
export const selaras: Persona = {
	name: "Alexandre Fontaine",
	headline: "Head of Product Strategy · Fintech & Financement des PME",
	email: "alexandre.fontaine@example.com",
	phone: "06 39 98 31 30",
	location: "Paris",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/alexandre-fontaine-strategie",
			link: "https://example.com",
		},
	],
	summary:
		"**Stratège produit, douze ans entre conseil en stratégie et fintech.** J’évalue les marchés, chiffre les business cases et les transforme en roadmap aux paris assumés. Je façonne aujourd’hui des offres de financement qui prêtent 250 M€ par an aux petites entreprises.",
	experience: [
		{
			company: "Pont Crédit",
			position: "Head of Product Strategy",
			location: "Paris",
			period: "06/2023 – aujourd’hui",
			bullets: [
				"Stratégie affacturage et BFR ; volume annuel de 70 M€ à 250 M€.",
				"Tarification au risque ; défauts à 90 jours de 4,1 % à 2,6 %, avec 18 % d’accords en plus.",
			],
		},
		{
			company: "Cabinet Trois Estuaires",
			position: "Manager",
			location: "Paris & Londres",
			period: "09/2019 – 05/2023",
			bullets: [
				"Onze missions pour banques, assureurs et acteurs du paiement, jusqu’à 8 consultants.",
				"Offre de crédit digital pour une banque régionale ; financements PME en hausse de 27 % la première année.",
			],
		},
		{
			company: "Cabinet Trois Estuaires",
			position: "Analyste, puis consultant",
			location: "Paris",
			period: "08/2013 – 06/2018",
			bullets: ["Modèles de marché et plans de réduction de coûts pour 15 entreprises ; l’un économise 16 M€ par an."],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "MBA",
			area: "Management général",
			location: "Fontainebleau & Singapour",
			period: "2018 – 2019",
		},
		{
			school: "HEC Paris",
			degree: "Master in Management",
			area: "Grande École",
			grade: "Mention Bien",
			location: "Jouy-en-Josas",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Stratégie",
			keywords: ["Analyse de marché", "Business case", "Pricing", "OKR"],
		},
		{
			name: "Fintech & risque",
			keywords: ["Risque de crédit", "Unit economics", "Réglementation ACPR"],
		},
		{
			name: "Outils",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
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
			fluency: "Bilingue",
			level: 5,
		},
		{
			language: "Allemand",
			fluency: "Courant (B2)",
			level: 4,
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
