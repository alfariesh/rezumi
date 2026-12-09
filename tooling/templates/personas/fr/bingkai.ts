import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local government finance in Strasbourg. */
export const bingkai: Persona = {
	name: "Dr Hélène Kessler-Morin",
	headline: "Chargée de recherche · Finances des collectivités locales",
	email: "helene.kesslermorin@example.com",
	phone: "06 39 98 80 27",
	location: "Strasbourg",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/helene-kessler-morin",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0002-7143-5528",
			link: "https://example.com",
		},
	],
	summary:
		"**Politiste, onze ans de recherche sur les finances locales, les dotations et les services publics en milieu rural.** Je conçois des enquêtes de terrain, restitue les résultats aux ministères et aux collectivités, et j’enseigne l’analyse des politiques publiques.",
	experience: [
		{
			company: "Institut d’études territoriales du Rhin",
			position: "Chargée de recherche",
			location: "Strasbourg",
			period: "03/2021 – aujourd’hui",
			bullets: [
				"Pilotage du programme finances locales : 6 chercheurs, 5 M€ de financements externes, 11 études depuis 2021.",
				"Enquête auprès de 1 200 communes sur l’usage des dotations ; reprise dans la réforme régionale de 2024.",
			],
		},
		{
			company: "Université de Strasbourg",
			position: "Chargée d’enseignement, action publique",
			location: "Strasbourg",
			period: "02/2022 – aujourd’hui",
			bullets: [
				"Analyse des politiques et méthodes de recherche pour 90 étudiants par semestre ; 14 mémoires encadrés.",
			],
		},
		{
			company: "Observatoire Villages & Bourgs",
			position: "Assistante de recherche",
			location: "Nancy",
			period: "07/2015 – 07/2019",
			bullets: ["Enquêtes ménages dans 60 villages des Vosges et de la Meuse ; formation de 40 enquêteurs."],
		},
	],
	education: [
		{
			school: "Sciences Po",
			degree: "Doctorat",
			area: "Science politique",
			location: "Paris",
			period: "2017 – 2021",
		},
		{
			school: "Université de Strasbourg",
			degree: "Master",
			area: "Science politique",
			grade: "Mention Très bien",
			location: "Strasbourg",
			period: "2012 – 2015",
		},
	],
	publications: [
		{
			title: "Qui touche les dotations communales ? Résultats sur 1 200 communes",
			publisher: "Revue des finances locales 8(2)",
			date: "2025",
			description: "Avec M. Ismaël et P. Roussel",
		},
		{
			title: "Dotations à la performance et qualité des services publics",
			publisher: "Cahiers de l’action territoriale 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Subvention de recherche, 750 000 €",
			awarder: "Fonds Cohésion & Territoires",
			date: "2023",
		},
		{
			title: "Meilleure communication, politiques locales",
			awarder: "Congrès Villes et Campagnes",
			date: "2024",
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Allemand",
			fluency: "Bilingue",
			level: 5,
		},
		{
			language: "Anglais",
			fluency: "Courant (C1)",
			level: 4,
		},
	],
	titles: {
		awards: "Prix & Financements",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
