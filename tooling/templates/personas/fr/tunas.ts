import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Lille. */
export const tunas: Persona = {
	photo: "fr-tunas.webp",
	name: "Manon Lecourt",
	headline: "Jeune diplômée en systèmes d’information · Data analyst",
	email: "manon.lecourt@example.com",
	phone: "06 39 98 01 44",
	location: "Lille",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/manon-lecourt-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/manon-lecourt-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Jeune diplômée en systèmes d’information, je cherche un premier poste de data analyst ou business analyst.** En stage et en alternance, j’ai appris à nettoyer des données en désordre, à construire des tableaux de bord vraiment utilisés et à expliquer les chiffres simplement. À l’aise en SQL, Python et Power BI.",
	education: [
		{
			school: "Université de Lille",
			degree: "BUT",
			area: "Science des données",
			grade: "Mention Bien",
			location: "Lille",
			period: "2023 – 2026",
			description:
				"Projet de fin d’études : prévision des ventes hebdo de 1 200 produits par gradient boosting, 14 % plus précise qu’une moyenne mobile.",
		},
	],
	experience: [
		{
			company: "Cabas du Nord",
			position: "Data analyst (alternance)",
			location: "Villeneuve-d’Ascq (hybride)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Tableau de bord Power BI de la performance de 3 400 vendeurs, utilisé chaque semaine par les achats.",
				"Contrôles SQL révélant 9 000 € de commandes en double sur un trimestre.",
				"Analyse mensuelle présentée ; deux recommandations reprises dans le plan promo.",
			],
		},
		{
			company: "Transports Lys & Escaut",
			position: "Stagiaire business analyst",
			location: "Tourcoing",
			period: "07/2025 – 09/2025",
			bullets: [
				"Cartographie du processus de retours via 12 entretiens en entrepôt ; délai de traitement en baisse de 20 %.",
				"Expression de besoin du formulaire de retour, développé par la DSI au sprint suivant.",
			],
		},
	],
	projects: [
		{
			name: "Tableau de bord des petits commerces",
			period: "2025",
			description: "Tableau de bord Google Sheets et Looker Studio pour 15 snacks et cafés d’un quartier.",
		},
		{
			name: "Analyse des données bus de la métropole",
			period: "2024",
			description:
				"Analyse Python de 2 millions de trajets en open data ; 2e sur 48 équipes au hackathon de l’université.",
		},
	],
	volunteer: [
		{
			organization: "BDE Informatique & Data",
			location: "Lille",
			period: "2023 – 2024",
			description:
				"Responsable du pôle data : enquête auprès de 900 étudiants et cours SQL gratuit pour 120 première année.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Données",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualisation",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Analyse",
			keywords: ["Cartographie des processus", "Prévision", "Tests A/B"],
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
			fluency: "Courant (B2)",
			level: 4,
		},
		{
			language: "Néerlandais",
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	titles: {
		volunteer: "Engagement associatif",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
