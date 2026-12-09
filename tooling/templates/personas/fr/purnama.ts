import type { Persona } from "../persona";

/** Purnama: a private banker in Bordeaux. */
export const purnama: Persona = {
	photo: "fr-purnama.webp",
	name: "Philippe Daumont",
	headline: "Banquier privé senior · Gestion de fortune",
	email: "philippe.daumont@example.com",
	phone: "06 39 98 91 88",
	location: "Bordeaux",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/philippe-daumont",
			link: "https://example.com",
		},
	],
	summary:
		"**Banquier privé, vingt ans d’expérience en gestion de fortune**, aujourd’hui au service de 48 familles pour 950 M€ d’actifs. Je construis les portefeuilles autour des projets familiaux, de la transmission d’entreprise aux études des enfants. Aucune de mes 20 plus grandes relations perdue en cinq ans.",
	experience: [
		{
			company: "Banque Privée des Chartrons",
			position: "Banquier privé senior",
			location: "Bordeaux",
			period: "01/2022 – aujourd’hui",
			bullets: [
				"Suivi de 48 familles fortunées, 950 M€ ; encours en hausse de 38 % en trois ans.",
				"140 M€ de collecte nette en 2025, premier sur 26 banquiers.",
				"Accompagnement de trois chargés juniors ; deux promus en 18 mois.",
			],
		},
		{
			company: "Banque Privée des Chartrons",
			position: "Banquier privé",
			location: "Bordeaux",
			period: "07/2018 – 12/2021",
			bullets: [
				"Portefeuille de 35 clients héritiers porté de 125 M€ à 420 M€.",
				"Portefeuilles obligataires et OPCVM sans remarque en quatre audits.",
				"Mise en place de rendez-vous trimestriels avec notaires et avocats fiscalistes.",
			],
		},
		{
			company: "Crédit du Sud-Ouest Atlantique",
			position: "Conseiller patrimonial",
			location: "Pau",
			period: "03/2008 – 06/2018",
			bullets: [
				"Suivi de 220 clients patrimoniaux, 230 M€ ; commissions en hausse de 52 %.",
				"Parmi les trois meilleurs conseillers du réseau en 2016 et 2017.",
			],
		},
		{
			company: "Crédit du Sud-Ouest Atlantique",
			position: "Chargé de clientèle particuliers",
			location: "Pau",
			period: "09/2003 – 02/2008",
			bullets: ["Programme jeunes diplômés achevé ; dépôts de l’agence en hausse de 8 M€."],
		},
	],
	education: [
		{
			school: "KEDGE Business School",
			degree: "Mastère spécialisé",
			area: "Gestion de patrimoine",
			location: "Bordeaux",
			period: "2016 – 2018",
		},
		{
			school: "Université de Bordeaux",
			degree: "Master",
			area: "Économie",
			grade: "Mention Bien",
			location: "Pessac",
			period: "1998 – 2003",
		},
	],
	awards: [
		{
			title: "Meilleur banquier privé",
			awarder: "Banque Privée des Chartrons",
			date: "2024",
			description: "Meilleure croissance et fidélisation clients de la banque privée.",
		},
		{
			title: "Première collecte nette",
			awarder: "Banque Privée des Chartrons",
			date: "2022",
			description: "110 M€ de nouveaux capitaux clients en un an.",
		},
		{
			title: "Club des meilleurs conseillers",
			awarder: "Crédit du Sud-Ouest Atlantique",
			date: "2016, 2017",
			description: "Deux années de suite dans les 2 % meilleurs conseillers.",
		},
	],
	skills: [
		{
			name: "Gestion de fortune",
			keywords: ["Allocation d’actifs", "Obligations", "Transmission"],
		},
		{
			name: "Développement",
			keywords: ["Prospection", "Family offices", "LCB-FT"],
		},
	],
	certifications: [
		{
			title: "Certified Financial Planner (CFP)",
			issuer: "CGPC",
			date: "2020",
		},
		{
			title: "Certification AMF",
			issuer: "Autorité des marchés financiers",
			date: "2014",
		},
		{
			title: "Intermédiaire en assurance",
			issuer: "ORIAS",
			date: "2019",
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
			language: "Espagnol",
			fluency: "Courant (B2)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
