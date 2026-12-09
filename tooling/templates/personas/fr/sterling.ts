import type { Persona } from "../persona";

/** Sterling: a corporate finance director in Paris. */
export const sterling: Persona = {
	name: "Arnaud de Villiers",
	headline: "Directeur · Corporate Finance",
	email: "arnaud.devilliers@example.com",
	phone: "06 39 98 91 43",
	location: "Paris",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/arnaud-de-villiers-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Conseil en corporate finance, 12 ans d’expérience en fusions-acquisitions et marchés de capitaux** pour des groupes d’infrastructures, d’énergie et de grande consommation en Europe. 19 opérations réalisées pour 2,8 Md€.",
	experience: [
		{
			company: "Delaune Bréhat Partners",
			position: "Directeur, Corporate Finance",
			location: "Paris",
			period: "04/2021 – aujourd’hui",
			bullets: [
				"Cession d’un cimentier pour 360 M€ à un groupe de BTP espagnol, sept mois jusqu’au signing.",
				"Augmentation de capital de 120 M€ pour un service collectif coté, sursouscrite 1,6 fois.",
				"Première obligation verte du cabinet : 200 M€ pour un développeur solaire au sol.",
				"Encadrement de quatre associates et analystes ; modèles types pour toute l’équipe.",
			],
		},
		{
			company: "Delaune Bréhat Partners",
			position: "Associate, Fusions & Acquisitions",
			location: "Paris",
			period: "01/2018 – 03/2021",
			bullets: [
				"Neuf mandats de cession et d’acquisition pour 1,1 Md€, surtout santé, logistique et agroalimentaire.",
				"Gestion des data rooms et processus d’enchères jusqu’à 30 candidats.",
				"Modèles de valorisation pour plus de 40 pitchs ; six transformés en mandats.",
			],
		},
		{
			company: "Valmorel Advisory",
			position: "Analyste, Transaction Services",
			location: "Paris",
			period: "08/2012 – 07/2016",
			bullets: ["Due diligences financières et rapports d’évaluation pour 25 opérations."],
		},
	],
	education: [
		{
			school: "ESCP Business School",
			degree: "Mastère spécialisé",
			area: "Finance",
			grade: "Mention Très bien",
			location: "Paris",
			period: "2016 – 2017",
		},
		{
			school: "Université Paris-Dauphine – PSL",
			degree: "Master",
			area: "Gestion",
			grade: "Mention Bien",
			location: "Paris",
			period: "2007 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified Valuation Analyst",
			issuer: "Institut de l’évaluation d’entreprise Vendôme",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transactions",
			keywords: ["M&A", "ECM", "Financement par dette", "Obligations vertes"],
		},
		{
			name: "Analyse",
			keywords: ["Modélisation financière", "DCF & LBO", "Valorisation"],
		},
		{
			name: "Outils",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 0,
		},
		{
			language: "Anglais",
			fluency: "Bilingue",
			level: 0,
		},
		{
			language: "Espagnol",
			fluency: "Courant (B2)",
			level: 0,
		},
	],
	interests: [
		{
			name: "Marathon",
		},
		{
			name: "Échecs",
		},
		{
			name: "Tutorat d’étudiants",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
