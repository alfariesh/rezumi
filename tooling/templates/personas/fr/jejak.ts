import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Toulouse. */
export const jejak: Persona = {
	name: "Sophie Arnaud",
	headline: "Engineering Manager · Plateforme agricole",
	email: "sophie.arnaud@example.com",
	phone: "06 39 98 70 21",
	location: "Toulouse",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/sophie-arnaud-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/sophie-arnaud-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Engineering manager, j’ai commencé en stage à écrire des requêtes SQL** avant de passer par le back-end et la plateforme. Je dirige deux équipes qui gèrent commandes et paiements pour 48 000 agriculteurs, avec des mises en production sereines et des responsabilités claires.",
	experience: [
		{
			company: "Semis Numérique",
			position: "Engineering Manager",
			location: "Toulouse",
			period: "01/2023 – aujourd’hui",
			bullets: [
				"14 ingénieurs en deux équipes, commandes et paiements.",
				"D’un à 30 déploiements par semaine ; taux d’échec des changements de 14 % à 4 %.",
				"Neuf recrutements, quatre promotions ; 93 % restent plus d’un an.",
			],
		},
		{
			company: "Semis Numérique",
			position: "Ingénieure logicielle senior",
			location: "Toulouse",
			period: "03/2021 – 12/2022",
			bullets: [
				"Refonte du système de paiement en Go ; erreurs de versement de 2,1 % à 0,2 %.",
				"Migration de 22 services vers Kubernetes sans interruption.",
			],
		},
		{
			company: "Bibliothèque Nuage",
			position: "Ingénieure logicielle senior",
			location: "Bordeaux",
			period: "07/2018 – 02/2021",
			bullets: [
				"Recherche sur 2 millions d’e-books ; p95 de 900 à 120 ms.",
				"Monolithe découpé en cinq services ; trois équipes livrent désormais en autonomie.",
				"Mentorat de six développeurs juniors et lancement des revues de conception.",
			],
		},
		{
			company: "Pigeon Data Systèmes",
			position: "Ingénieure logicielle",
			location: "Montauban",
			period: "08/2015 – 06/2018",
			bullets: [
				"API Java et PostgreSQL pour les inscriptions scolaires de onze communes.",
				"Premiers tests automatisés, 70 % de couverture des modules clés.",
			],
		},
		{
			company: "Pigeon Data Systèmes",
			position: "Stagiaire ingénieure logicielle",
			location: "Montauban",
			period: "01/2015 – 07/2015",
			bullets: ["Automatisation de 12 rapports SQL mensuels."],
		},
	],
	education: [
		{
			school: "CNAM",
			degree: "Master",
			area: "Informatique (en cours du soir)",
			grade: "Mention Bien",
			location: "Toulouse",
			period: "2019 – 2021",
		},
		{
			school: "Université Toulouse III – Paul Sabatier",
			degree: "Licence",
			area: "Informatique",
			grade: "Mention Assez bien",
			location: "Toulouse",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Ateliers Code Commun",
			location: "Toulouse",
			period: "2019 – aujourd’hui",
			description: "Mentore ; accompagnement de 40 femmes en reconversion vers le développement.",
		},
	],
	skills: [
		{
			name: "Technique",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Management",
			keywords: ["Recrutement", "Parcours de carrière", "Post-mortems", "OKR"],
		},
		{
			name: "Delivery",
			keywords: ["Scrum", "Métriques DORA", "Roadmap"],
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
			language: "Occitan",
			fluency: "Intermédiaire",
			level: 3,
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Randonnée",
		},
		{
			name: "Ateliers code pour enfants",
		},
		{
			name: "Vélo",
		},
	],
	titles: {
		volunteer: "Bénévolat",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
