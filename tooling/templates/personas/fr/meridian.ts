import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Lyon. */
export const meridian: Persona = {
	photo: "fr-meridian.webp",
	name: "Aminata Sarr",
	headline: "Product Manager senior · Paiement en ligne",
	email: "aminata.sarr@example.com",
	phone: "06 39 98 31 42",
	location: "Lyon",
	website: {
		url: "https://example.com",
		label: "aminatasarr.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/aminata-sarr-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Product manager, huit ans d’expérience dans le paiement en ligne**, de l’inscription des commerçants à la page de paiement utilisée par 4 millions de personnes par mois. Je construis la roadmap à partir de la recherche utilisateur et des données, j’embarque les équipes tech et je livre par petites étapes mesurables.",
	experience: [
		{
			company: "Héron Paiements",
			position: "Product Manager senior",
			location: "Lyon",
			period: "03/2022 – aujourd’hui",
			bullets: [
				"Pilotage de l’équipe checkout (11 personnes) ; taux de paiement réussi de 91 % à 97,5 % en un an.",
				"Lancement du paiement fractionné et de la carte enregistrée, 18 % du volume mensuel.",
				"Rituel d’expérimentation hebdo avec la data science : plus de 40 tests A/B par an.",
			],
		},
		{
			company: "Héron Paiements",
			position: "Product Manager, plateforme commerçants",
			location: "Lyon",
			period: "01/2019 – 02/2022",
			bullets: [
				"Inscription commerçant réduite de cinq jours à moins d’une heure grâce au contrôle automatique des pièces.",
				"Petits commerçants actifs de 60 000 à 310 000 via un tableau de bord en libre-service.",
			],
		},
		{
			company: "Coursiers Frelon",
			position: "Product Manager junior",
			location: "Villeurbanne",
			period: "07/2016 – 12/2018",
			bullets: ["Suivi en temps réel pour 1 200 livreurs ; demandes sur l’état des livraisons réduites d’un tiers."],
		},
	],
	education: [
		{
			school: "École Centrale de Lyon",
			degree: "Diplôme d’ingénieur",
			area: "Génie industriel",
			grade: "Mention Bien",
			location: "Écully",
			period: "2013 – 2016",
		},
	],
	skills: [
		{
			name: "Produit",
			keywords: ["Discovery", "Roadmap", "Pricing", "OKR"],
		},
		{
			name: "Data",
			keywords: ["SQL", "Tests A/B", "Amplitude", "Looker"],
		},
		{
			name: "Delivery",
			keywords: ["Scrum", "Spécifications", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Gestion des risques de paiement",
			issuer: "Académie du paiement Rhône",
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
			language: "Wolof",
			fluency: "Courant",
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
