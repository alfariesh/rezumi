import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at the University of Western Brittany. */
export const cendekia: Persona = {
	name: "Pr Anne-Sophie Le Bihan",
	headline: "Professeure des universités · Écologie marine",
	email: "annesophie.lebihan@example.com",
	phone: "02 61 91 80 13",
	location: "Brest",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0001-8826-4730",
			link: "https://example.com",
		},
	],
	summary: "**Écologue marine, j’étudie les herbiers de zostères du littoral breton.** Douze ans de terrain.",
	experience: [
		{
			company: "Université de Bretagne Occidentale",
			position: "Professeure, Institut universitaire européen de la mer",
			location: "Brest",
			period: "2023 – aujourd’hui",
			bullets: [
				"Direction de l’équipe écologie côtière : 14 doctorants et masterants, 22 stations de suivi.",
				"Écologie marine et biostatistique pour 160 étudiants par an ; 40 mémoires encadrés.",
			],
		},
		{
			company: "Université de Bretagne Occidentale",
			position: "Maîtresse de conférences",
			location: "Brest",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "Sorbonne Université",
			degree: "Doctorat",
			area: "Biologie marine",
			location: "Roscoff",
			period: "2012 – 2016",
			description: "Thèse : Tolérance thermique des zostères sous turbidité prolongée.",
		},
		{
			school: "Université de Bretagne Occidentale",
			degree: "Master",
			area: "Océanographie biologique",
			grade: "Mention Très bien",
			location: "Brest",
			period: "2010 – 2012",
			description: "Mémoire : Restauration des herbiers en rade de Brest.",
		},
		{
			school: "Université de Caen Normandie",
			degree: "Licence",
			area: "Biologie des organismes",
			grade: "Mention Bien",
			location: "Caen",
			period: "2007 – 2010",
		},
	],
	publications: [
		{
			title: "La turbidité détermine la mortalité des zostères en mer d’Iroise",
			publisher: "Revue d’écologie côtière atlantique 14(2)",
			date: "2025",
			description: "Avec R. Morvan, D. Kerouas et J. Lemoine",
		},
		{
			title: "Transects photo participatifs : un suivi peu coûteux des petits fonds",
			publisher: "Littoral & Océans 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Zostera marina across a turbidity gradient",
			publisher: "North Atlantic Seagrass Letters 31(4)",
			date: "2022",
		},
		{
			title: "Retour des poissons après la canicule marine de 2018",
			publisher: "Feuillets de l’estran 7(1)",
			date: "2022",
			description: "Avec R. Morvan (premier auteur) et B. Tanguy",
		},
		{
			title: "Un abri trouble : les herbiers face à l’envasement chronique",
			publisher: "Revue d’écologie côtière atlantique 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Herbiers et changement climatique (porteuse du projet)",
			awarder: "Fonds Littoral Bleu · 1,3 M€",
			date: "2023 – 2026",
		},
		{
			title: "Pêcheurs sentinelles du littoral (porteuse du projet)",
			awarder: "Fondation Iroise Sciences · 460 000 €",
			date: "2021 – 2023",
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
			fluency: "Courant (C1)",
			level: 0,
		},
	],
	titles: {
		awards: "Financements de recherche",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
