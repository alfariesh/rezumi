import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Nantes. */
export const vector: Persona = {
	name: "Lucas Moreau",
	headline: "Développeur back-end senior · Paiement & Commandes",
	email: "lucas.moreau@example.com",
	phone: "06 39 98 01 51",
	location: "Nantes",
	website: {
		url: "https://example.com",
		label: "lucasmoreau.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/lucas-moreau-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lucas-moreau-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Développeur back-end, sept ans d’expérience sur les systèmes de commande, de paiement et de logistique** en TypeScript et Java. Mes API restent rapides même aux pics de trafic.",
	skills: [
		{
			name: "Langages",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Données & cloud",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Outils",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Front-end & équipe",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Marché Sillon",
			position: "Développeur back-end senior",
			location: "Nantes",
			period: "01/2024 – aujourd’hui",
			bullets: [
				"Lead technique de 5 développeurs sur le checkout et le paiement, jusqu’à 1,8 million de commandes par jour.",
				"Monolithe commandes découpé en 6 services Node.js sur Kafka ; p99 de 1,2 s à 280 ms.",
				"Clés d’idempotence et jobs de rapprochement ; plus aucun double débit.",
			],
		},
		{
			company: "Marché Sillon",
			position: "Développeur back-end",
			location: "Nantes",
			period: "02/2021 – 12/2023",
			bullets: [
				"Moteur de promotions en Java : 12 000 campagnes par mois, 300 000 utilisateurs simultanés.",
				"Rapports nocturnes migrés vers AWS Lambda ; coûts d’infrastructure en baisse de 62 %.",
			],
		},
		{
			company: "Messagerie Cadence Ouest",
			position: "Développeur logiciel",
			location: "Saint-Herblain",
			period: "08/2019 – 01/2021",
			bullets: ["API de suivi de colis en TypeScript pour 40 transporteurs partenaires, 99,95 % de disponibilité."],
		},
	],
	projects: [
		{
			name: "file-pg",
			period: "2022 – aujourd’hui",
			description: "File de tâches pour TypeScript sur PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/lucas-moreau-dev/file-pg",
			},
		},
		{
			name: "centime-exact",
			period: "2020",
			description: "Calcul monétaire exact et formatage des devises ; 9 000 téléchargements npm par semaine.",
		},
	],
	education: [
		{
			school: "Polytech Nantes",
			degree: "Diplôme d’ingénieur",
			area: "Informatique",
			grade: "Mention Bien",
			location: "Nantes",
			period: "2014 – 2019",
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2023",
		},
		{
			title: "AWS Certified Developer – Associate",
			issuer: "Amazon Web Services",
			date: "2022",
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
	columns: {
		skills: 2,
		certifications: 2,
		languages: 2,
	},
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
