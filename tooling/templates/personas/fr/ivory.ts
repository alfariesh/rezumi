import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in Paris. */
export const ivory: Persona = {
	name: "Juliette Mercier",
	headline: "Product designer senior · Design system",
	email: "juliette.mercier@example.com",
	phone: "06 39 98 81 83",
	location: "Paris",
	website: {
		url: "https://example.com",
		label: "juliettemercier.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/juliette-mercier-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/juliette-mercier",
			link: "https://example.com",
		},
	],
	summary:
		"**Product designer, dix ans d’expérience sur des applications de santé et de mobilité.** Je construis des design systems qui permettent aux équipes de livrer plus vite des interfaces cohérentes, et j’appuie les grands changements sur des entretiens, des tests utilisateurs et les chiffres après lancement.",
	experience: [
		{
			company: "Cabinet de Poche",
			position: "Product designer senior, design system",
			location: "Paris",
			period: "03/2022 – aujourd’hui",
			bullets: [
				"Pilotage du design system Lanterne : 140 composants pour neuf équipes, web, iOS et Android.",
				"Temps de création d’un écran en baisse de 38 % et bugs UI en recette divisés par deux.",
				"Refonte de la téléconsultation après 30 entretiens ; taux de complétion de 61 % à 79 %.",
			],
		},
		{
			company: "Covoit’Proche",
			position: "Product designer",
			location: "Paris",
			period: "07/2019 – 02/2022",
			bullets: [
				"Conception de l’appli de 45 000 conducteurs, chaque version testée dans trois villes.",
				"Rechargement du solde simplifié ; 27 % de demandes au support sur les paiements en moins.",
			],
		},
		{
			company: "Studio Trois Points",
			position: "UI/UX designer",
			location: "Boulogne-Billancourt",
			period: "08/2016 – 06/2019",
			bullets: ["Sites et applis pour plus de 20 clients en retail, banque et éducation."],
		},
	],
	projects: [
		{
			name: "Design system Lanterne",
			period: "2022 – 2025",
			description: "Tokens, bibliothèque Figma et composants React ; de deux à neuf équipes en 18 mois.",
		},
		{
			name: "Prise de rendez-vous pour les seniors",
			period: "2024",
			description:
				"Terrain avec 24 personnes de plus de 60 ans ; police agrandie et guidage vocal doublent les réservations.",
		},
	],
	education: [
		{
			school: "ENSAD Paris",
			degree: "Diplôme",
			area: "Design graphique et multimédia",
			grade: "Félicitations du jury",
			location: "Paris",
			period: "2011 – 2016",
		},
	],
	skills: [
		{
			name: "Design",
			keywords: ["Design system", "Design d’interaction", "Prototypage", "Accessibilité"],
		},
		{
			name: "Recherche",
			keywords: ["Entretiens", "Tests utilisateurs", "Études journal"],
		},
		{
			name: "Outils",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Or, santé numérique",
			awarder: "Prix du design numérique Île-de-France",
			date: "2024",
		},
		{
			title: "Finaliste, design inclusif",
			awarder: "Forum Accès Ouvert",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
