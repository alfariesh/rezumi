import type { Persona } from "../persona";

/** Atlas: a UX researcher at a farm marketplace in Montpellier. */
export const atlas: Persona = {
	name: "Léa Brunel",
	headline: "UX Researcher senior · Design produit",
	email: "lea.brunel@example.com",
	phone: "06 39 98 91 18",
	location: "Montpellier",
	website: {
		url: "https://example.com",
		label: "leabrunel.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lea-brunel-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/lea-brunel-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**UX researcher et product designer, huit ans d’expérience sur des applications grand public et agricoles.** Je conçois des études qui répondent aux questions produit, je les mène sur le terrain avec producteurs, acheteurs et livreurs, et j’en tire des parcours que l’équipe livre dans le trimestre.",
	experience: [
		{
			company: "Récolte Directe",
			position: "UX Researcher senior",
			location: "Montpellier",
			period: "05/2022 – aujourd’hui",
			bullets: [
				"Recherche pour les applis producteurs et acheteurs (450 000 utilisateurs/mois) ; 60 entretiens et tests par an.",
				"Refonte du devis au champ avec saisie vocale et photo ; 38 % de devis complets en plus.",
				"Création d’une base de 300 insights, point de départ de chaque brief produit.",
			],
		},
		{
			company: "Studio Garance & Fils",
			position: "Product designer",
			location: "Montpellier",
			period: "02/2019 – 04/2022",
			bullets: [
				"Conception de produits web et mobiles pour 14 clients en retail, santé et éducation.",
				"Design system sous Figma ; premier prototype en huit jours au lieu de trois semaines.",
			],
		},
		{
			company: "Torréfaction du Lez",
			position: "UI/UX designer",
			location: "Nîmes",
			period: "08/2017 – 01/2019",
			bullets: [
				"Appli de commande pour 40 cafés ; l’appli atteint 30 % des ventes.",
				"Premiers tests utilisateurs de l’entreprise avec 20 baristas et clients habitués.",
			],
		},
	],
	projects: [
		{
			name: "Étude sécurité des livreurs",
			period: "2023",
			description: "Étude journal de quatre semaines avec 24 livreurs ; base des alertes de pause actuelles.",
		},
		{
			name: "Comparateur prix des marchés",
			period: "2021",
			description: "Projet perso : comparateur de prix pour les étals, testé sur trois marchés de Montpellier.",
		},
	],
	education: [
		{
			school: "Strate École de Design",
			degree: "Master",
			area: "Design d’interaction",
			grade: "Mention Bien",
			location: "Sèvres",
			period: "2012 – 2017",
		},
	],
	skills: [
		{
			name: "Recherche",
			keywords: ["Entretiens", "Tests utilisateurs", "Études journal", "Enquêtes"],
		},
		{
			name: "Design",
			keywords: ["Design d’interaction", "Prototypage", "Design system"],
		},
		{
			name: "Outils",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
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
			language: "Italien",
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
