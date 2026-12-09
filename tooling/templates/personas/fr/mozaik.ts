import type { Persona } from "../persona";

/** Mozaik: a brand designer in Lille. */
export const mozaik: Persona = {
	name: "Romain Lefebvre",
	headline: "Designer de marque · Identité, Packaging, Motion",
	email: "romain.lefebvre@example.com",
	phone: "06 39 98 31 29",
	location: "Lille",
	website: {
		url: "https://example.com",
		label: "romainlefebvre.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/romain-lefebvre-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@romain.lefebvre.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer de marque, sept ans d’expérience en identité visuelle** pour l’alimentaire, le retail et la tech. J’accompagne les marques de l’atelier stratégique au logo, aux typos et au packaging jusqu’aux animations courtes, et je livre des chartes que les équipes internes utilisent vraiment.",
	experience: [
		{
			company: "Studio Porte Arrière",
			position: "Designer de marque senior",
			location: "Lille",
			period: "04/2022 – aujourd’hui",
			bullets: [
				"Identités de marque pour 18 clients, du torréfacteur à l’appli logistique de 2 millions d’utilisateurs.",
				"Refonte du packaging de 22 biscuits apéritifs ; ventes en hausse de 35 % en six mois.",
			],
		},
		{
			company: "Chips de la Deûle",
			position: "Graphiste intégré",
			location: "Roubaix",
			period: "01/2020 – 03/2022",
			bullets: [
				"Packaging et PLV de 40 références dans 1 500 magasins.",
				"120 vidéos pub courtes par an ; 70 000 € de frais d’agence économisés.",
			],
		},
		{
			company: "Atelier Courée Neuf",
			position: "Designer junior",
			location: "Lille",
			period: "08/2018 – 12/2019",
			bullets: ["Logos, cartes et enseignes pour plus de 30 cafés et boutiques."],
		},
	],
	projects: [
		{
			name: "Nouveau visage de la Brûlerie des Ravines",
			period: "2024",
			description: "Marque, packaging et logo animé pour neuf cafés ; ventes en ligne doublées en un an.",
		},
		{
			name: "Identité du Marché des créateurs",
			period: "2023",
			description: "Affiches, 60 panneaux et animations pour trois jours de marché, 25 000 visiteurs.",
		},
	],
	education: [
		{
			school: "ESAAT Roubaix",
			degree: "DN MADE",
			area: "Graphisme",
			grade: "Mention Bien",
			location: "Roubaix",
			period: "2015 – 2018",
		},
	],
	skills: [
		{
			name: "Identité",
			keywords: ["Création de logo", "Système typo", "Charte graphique"],
		},
		{
			name: "Packaging",
			keywords: ["Plans de découpe", "Fabrication", "Mockups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Logo animé", "Lottie"],
		},
		{
			name: "Outils",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Meilleure identité visuelle",
			awarder: "Prix graphiques des Flandres",
			date: "2024",
		},
		{
			title: "Or, packaging alimentaire",
			awarder: "Trophées du packaging Nord",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 2,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
