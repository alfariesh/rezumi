import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in Paris. */
export const horizon: Persona = {
	photo: "fr-horizon.webp",
	name: "Claire Vasseur",
	headline: "Head of Data Analytics · E-commerce",
	email: "claire.vasseur@example.com",
	phone: "06 39 98 31 20",
	location: "Paris",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/claire-vasseur-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/claire-vasseur-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Responsable analytics, douze ans d’expérience en banque, logistique et e-commerce.** Je construis des équipes qui répondent aux questions de chiffre d’affaires : quelle promo rapporte, où va la demande, quel est l’effet réel d’un changement. Aujourd’hui pour une marketplace de 9 millions d’acheteurs par mois.",
	experience: [
		{
			company: "Comptoir Hexa",
			position: "Head of Data Analytics",
			location: "Paris",
			period: "04/2022 – aujourd’hui",
			bullets: [
				"Direction de 24 analystes et analytics engineers ; équipe construite à partir de neuf personnes depuis 2022.",
				"Métriques unifiées avec dbt et BigQuery pour 1 800 utilisateurs/semaine ; coût des requêtes en baisse de 46 %.",
				"Plateforme d’expérimentation, 220 tests par an ; 19 M€ de chiffre d’affaires incrémental en 2025.",
			],
		},
		{
			company: "Comptoir Hexa",
			position: "Lead Data Analyst, Marketplace",
			location: "Paris",
			period: "01/2020 – 03/2022",
			bullets: [
				"Prévisions de ventes par vendeur ; ruptures de stock en baisse de 23 %.",
				"Modèle de ROI promotionnel qui pilote 5,5 M€ par trimestre.",
			],
		},
		{
			company: "Messageries Brévent",
			position: "Data Analyst senior",
			location: "Roissy-en-France",
			period: "06/2016 – 12/2019",
			bullets: [
				"Modèle de délais de livraison pour 140 hubs ; colis en retard en baisse de 18 %.",
				"35 reportings hebdomadaires automatisés, 60 heures de travail gagnées par semaine.",
			],
		},
		{
			company: "Banque Saint-Honoré",
			position: "Data Analyst, risque de crédit",
			location: "Paris",
			period: "08/2013 – 05/2016",
			bullets: ["Modèle d’alerte précoce sur 1,2 million de cartes de crédit ; impayés en baisse de 0,8 point."],
		},
	],
	projects: [
		{
			name: "Bons de réduction ciblés",
			period: "2024",
			description:
				"Modèle d’uplift sur les acheteurs qui n’achètent qu’avec un bon ; même CA avec 28 % de budget promo en moins.",
		},
		{
			name: "Académie Analytics",
			period: "2023 – 2025",
			description: "Formation interne SQL et tableaux de bord ; 420 collaborateurs formés.",
		},
	],
	education: [
		{
			school: "ENSAE Paris",
			degree: "Diplôme d’ingénieur",
			area: "Statistique et économie",
			grade: "Mention Bien",
			location: "Palaiseau",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Analytics",
			keywords: ["Expérimentation", "Inférence causale", "Prévision", "Segmentation"],
		},
		{
			name: "Data science",
			keywords: ["Modèles d’uplift", "Séries temporelles", "Scoring crédit"],
		},
		{
			name: "Management",
			keywords: ["Recrutement", "OKR", "Mentorat", "Parties prenantes"],
		},
		{
			name: "Outils",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Leadership data-driven",
			issuer: "Académie de management Lac Bleu",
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
			language: "Anglais",
			fluency: "Courant (C1)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
