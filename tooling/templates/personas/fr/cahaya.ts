import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in Niort. */
export const cahaya: Persona = {
	name: "Frédéric Lambert",
	headline: "Architecte cloud · Plateforme data & BI",
	email: "frederic.lambert@example.com",
	phone: "06 39 98 31 43",
	location: "Niort",
	profiles: [
		{
			network: "LinkedIn",
			username: "frederic-lambert-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "flambert-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Architecte cloud et data, je migre des systèmes financiers régulés vers le cloud en restant auditable.** Treize ans en banque et assurance, dont quatre à la tête de la plateforme data et BI de quatre assureurs. Je cadre d’abord coûts, sécurité et conformité, puis des données fiables pour 2 000 utilisateurs.",
	experience: [
		{
			company: "Mutuelle Assurances Sevria",
			position: "Responsable plateforme data & BI",
			location: "Niort",
			period: "03/2022 – aujourd’hui",
			bullets: [
				"Direction de 16 data engineers et développeurs BI pour quatre assureurs, 3,2 millions de sociétaires.",
				"Migration de 140 To d’Oracle et Teradata vers un lakehouse Azure ; coûts d’infrastructure en baisse de 38 %.",
				"900 reportings Excel remplacés par 60 tableaux de bord Power BI certifiés ; clôture en quatre jours au lieu de neuf.",
			],
		},
		{
			company: "Mutuelle Assurances Sevria",
			position: "Architecte cloud",
			location: "Niort",
			period: "01/2019 – 02/2022",
			bullets: [
				"Conception des landing zones Azure et AWS ; audits ACPR et ISO 27001 sans écart majeur.",
				"Migration de 41 applications sinistres et contrats, 99,95 % de disponibilité depuis.",
				"Mise en place du FinOps : 1,6 M€ d’économies cloud en deux ans.",
			],
		},
		{
			company: "Banque Clain & Vienne",
			position: "Développeur BI senior",
			location: "Poitiers",
			period: "07/2013 – 12/2018",
			bullets: [
				"Premier entrepôt de données de la banque, 1,8 million de clients particuliers et 120 rapports.",
				"Automatisation du reporting réglementaire mensuel ; préparation en un jour au lieu de six.",
			],
		},
	],
	education: [
		{
			school: "CNAM",
			degree: "Diplôme d’ingénieur",
			area: "Informatique (en cours du soir)",
			grade: "Mention Bien",
			location: "Paris",
			period: "2015 – 2018",
		},
		{
			school: "Université de Poitiers",
			degree: "Licence",
			area: "Informatique",
			grade: "Mention Assez bien",
			location: "Poitiers",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Cloud",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Plateforme data",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Modélisation"],
		},
		{
			name: "Gouvernance",
			keywords: ["Gouvernance des données", "ISO 27001", "Solvabilité II", "FinOps"],
		},
	],
	certifications: [
		{
			title: "Azure Solutions Architect Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "Databricks Certified Data Engineer Professional",
			issuer: "Databricks",
			date: "2024",
		},
		{
			title: "TOGAF Enterprise Architecture Foundation",
			issuer: "The Open Group",
			date: "2020",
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
			language: "Espagnol",
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
