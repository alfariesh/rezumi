import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in Paris. */
export const aksara: Persona = {
	name: "Camille Rouvier",
	headline: "Cheffe de rubrique & Stratège éditoriale",
	email: "camille.rouvier@example.com",
	phone: "06 39 98 41 17",
	location: "Paris",
	website: {
		url: "https://example.com",
		label: "camillerouvier.example",
	},
	summary:
		"Je porte des récits longs sur la ville, la table et celles et ceux qui les font vivre, et je veille à ce qu’ils trouvent leurs lecteurs. En dix ans, je suis passée de la locale d’un quotidien à la tête des grands formats d’un magazine lu par 2,3 millions de personnes par mois : papier, web et podcast.",
	experience: [
		{
			company: "Magazine Rive Haute",
			position: "Cheffe de rubrique Grands formats",
			location: "Paris",
			period: "02/2022 – aujourd’hui",
			bullets: [
				"Encadrement de six journalistes et deux photographes ; commande et édition de dix grands formats par mois.",
				"Choix des sujets appuyé sur les données lecteurs ; temps de lecture moyen passé de 2:40 à 6:15 min.",
				"Création et animation du podcast hebdomadaire Salle d’attente, 45 000 écoutes par mois.",
				"Lancement d’une newsletter payante : 18 000 abonnés la première année.",
			],
		},
		{
			company: "Le Courrier de l’Estuaire",
			position: "Journaliste",
			location: "Nantes",
			period: "06/2018 – 01/2022",
			bullets: [
				"Plus de 60 reportages sur la vie urbaine et les services publics ; trois cités en conseil municipal.",
				"Rédaction du premier guide SEO et titres de la rédaction ; trafic de recherche doublé.",
			],
		},
		{
			company: "La Vigie du Layon",
			position: "Stagiaire, puis journaliste",
			location: "Angers",
			period: "08/2015 – 05/2018",
			bullets: ["Culture, éducation et politique locale pour le quotidien, quatre papiers par semaine."],
		},
	],
	publications: [
		{
			title: "La route qui disparaît deux fois par an",
			publisher: "Magazine Rive Haute",
			date: "09/2024",
			description: "Les crues d’un hameau des bords de Loire.",
		},
		{
			title: "Dernière fournée rue des Tanneurs",
			publisher: "Magazine Rive Haute",
			date: "03/2023",
			description: "Un an dans une boulangerie familiale de 70 ans.",
		},
	],
	education: [
		{
			school: "École supérieure de journalisme de Lille",
			degree: "Master",
			area: "Journalisme",
			grade: "Mention Bien",
			location: "Lille",
			period: "2013 – 2015",
		},
	],
	skills: [
		{
			name: "Édition",
			keywords: ["Édition", "Choix des sujets", "Vérification"],
		},
		{
			name: "Stratégie",
			keywords: ["Calendrier éditorial", "SEO", "Google Analytics"],
		},
		{
			name: "Audio",
			keywords: ["Écriture", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Meilleur grand format",
			awarder: "Trophées de la presse magazine urbaine",
			date: "2024",
		},
		{
			title: "Finaliste, journalisme local",
			awarder: "Rencontres du reportage de proximité",
			date: "2020",
		},
	],
	titles: {
		publications: "Articles choisis",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
