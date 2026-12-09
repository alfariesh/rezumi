import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for regional languages in Pau. */
export const tepi: Persona = {
	name: "Iñaki Etxeberri",
	headline: "Chercheur en apprentissage automatique · Langues régionales",
	email: "inaki.etxeberri@example.com",
	phone: "06 39 98 80 39",
	location: "Pau",
	website: {
		url: "https://example.com",
		label: "inakietxeberri.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/inaki-etxeberri-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-6618-9041",
			link: "https://example.com",
		},
	],
	summary:
		"**Chercheur en modèles de langue qui comprennent aussi le basque, l’occitan, le breton et d’autres langues peu dotées d’Europe.** Neuf ans de recherche et de production en TAL, de la traduction automatique à la reconnaissance vocale. Mes modèles servent 4 millions de requêtes par jour et mes jeux de données ouverts sont utilisés par plus de 30 équipes.",
	experience: [
		{
			company: "Laboratoire IA Escarbille",
			position: "Chercheur senior, TAL",
			location: "Pau",
			period: "01/2023 – aujourd’hui",
			bullets: [
				"Équipe de cinq pour un modèle de 7 milliards de paramètres en 12 langues peu dotées ; 9 points de mieux que les modèles ouverts comparables.",
				"Publication du benchmark PyrenEval, 40 tâches, utilisé par 30 universités et laboratoires.",
			],
		},
		{
			company: "Technologies Parole Vive",
			position: "Applied Scientist, parole",
			location: "Bordeaux",
			period: "03/2020 – 12/2022",
			bullets: [
				"Reconnaissance vocale du basque et de l’occitan ; taux d’erreur par mot de 31 % à 14 %.",
				"Collecte de 6 000 heures d’enregistrements auprès de 1 900 locuteurs rémunérés.",
			],
		},
		{
			company: "Université de Pau et des Pays de l’Adour",
			position: "Ingénieur de recherche, linguistique informatique",
			location: "Pau",
			period: "09/2017 – 02/2020",
			bullets: ["Corpus parallèle ouvert français–basque de 2 millions de phrases."],
		},
	],
	publications: [
		{
			title: "PyrenEval: a benchmark for language models in twelve low-resource European languages",
			publisher: "Conférence européenne des langues peu dotées 2025",
			date: "2025",
			description: "Premier auteur, avec S. Hamon, N. Lartigue et M. Tisseyre",
		},
		{
			title: "Tokens sobres, modèles justes : un vocabulaire pour l’occitan",
			publisher: "Revue Langues régionales et technologies 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Basque and Occitan",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "Sorbonne Université",
			degree: "Master",
			area: "Intelligence artificielle",
			grade: "Mention Très bien",
			location: "Paris",
			period: "2015 – 2017",
		},
		{
			school: "Université de Pau et des Pays de l’Adour",
			degree: "Licence",
			area: "Informatique",
			grade: "Mention Bien",
			location: "Pau",
			period: "2012 – 2015",
		},
	],
	skills: [
		{
			name: "Recherche",
			keywords: ["Modèles de langue", "Traduction automatique", "Reconnaissance vocale", "Évaluation"],
		},
		{
			name: "Technique",
			keywords: ["Distillation", "Pipelines de données", "MLOps"],
		},
		{
			name: "Outils",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Conférence européenne des langues peu dotées",
			date: "2025",
		},
		{
			title: "Bourse jeune chercheur",
			awarder: "Fondation Diversité des langues · 200 000 €",
			date: "2024",
		},
		{
			title: "Bourse de master",
			awarder: "Fonds éducatif Adour-Gaves",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Basque",
			fluency: "Langue maternelle",
			level: 5,
		},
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
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
