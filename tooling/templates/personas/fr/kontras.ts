import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in Paris. */
export const kontras: Persona = {
	name: "Maxime Roussel",
	headline: "Directeur artistique & Motion designer",
	email: "maxime.roussel@example.com",
	phone: "06 39 98 31 34",
	location: "Paris",
	website: {
		url: "https://example.com",
		label: "maximeroussel.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/maxime-roussel-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/maxime-roussel-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Directeur artistique et motion designer, neuf ans en design et publicité**, du bumper de six secondes à la façade LED de 60 mètres. Je porte une idée du premier croquis au rendu final et fais d’animation, d’illustration et de 3D un langage visuel fort. Plus de 120 millions de vues en TV, en ligne et en affichage.",
	experience: [
		{
			company: "Studio Toupie Rouge",
			position: "Directeur artistique",
			location: "Paris",
			period: "04/2022 – aujourd’hui",
			bullets: [
				"Direction de sept designers et animateurs pour neuf clients réguliers en télécoms, banque et grande conso.",
				"Campagne de fin d’année d’un opérateur télécom : 48 millions de vues, notoriété en hausse de 22 points.",
				"Kit motion sous After Effects et Cinema 4D ; du storyboard au montage en 9 jours au lieu de 15.",
			],
		},
		{
			company: "Studio Minibus",
			position: "Motion designer senior",
			location: "Montreuil",
			period: "01/2019 – 03/2022",
			bullets: [
				"Animation de plus de 140 spots TV et web pour 30 clients.",
				"Lancement de la production 3D avec Cinema 4D et Redshift, 30 % du CA en 2021.",
			],
		},
		{
			company: "L’Autre Rive Infos",
			position: "Graphiste",
			location: "Paris",
			period: "08/2017 – 12/2018",
			bullets: [
				"Infographies et vidéos courtes quotidiennes pour un site d’info ; Instagram de 80 000 à 410 000 abonnés.",
			],
		},
	],
	projects: [
		{
			name: "Façade LED Lumières de ville",
			period: "2025",
			description: "Boucle 3D de deux minutes pour les 100 ans d’une banque ; 2,3 millions de passants par semaine.",
		},
		{
			name: "Série Proverbes animés",
			period: "2023",
			description: "30 proverbes et expressions animés ; 1,4 million de vues sur Instagram et Vimeo.",
		},
	],
	education: [
		{
			school: "Gobelins Paris",
			degree: "Bachelor",
			area: "Motion design",
			grade: "Mention Bien",
			location: "Paris",
			period: "2014 – 2017",
		},
	],
	skills: [
		{
			name: "Direction artistique",
			keywords: ["Concept de campagne", "Storyboard", "Typographie"],
		},
		{
			name: "Motion",
			keywords: ["Animation 2D", "3D & CGI", "Typo cinétique"],
		},
		{
			name: "Outils",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Or, motion design",
			awarder: "Festival de la pub Seine & Marne",
			date: "2025",
		},
		{
			title: "Meilleur générique",
			awarder: "Rencontres de l’image animée de Paris",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
