import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Paris La Défense. */
export const cobalt: Persona = {
	name: "Nathalie Garnier",
	headline: "Directrice fiscale · Contrôles fiscaux & Conformité",
	email: "nathalie.garnier@example.com",
	phone: "06 39 98 70 33",
	location: "Courbevoie",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nathalie-garnier-fiscal",
			link: "https://example.com",
		},
	],
	summary:
		"**Fiscaliste, 14 ans d’expérience en contrôle fiscal et conformité** pour des groupes de l’énergie et des matières premières, aujourd’hui directrice fiscale d’un groupe de 31 Md€ de chiffre d’affaires. Je garantis des déclarations propres pour 23 sociétés et une vision claire du risque fiscal au conseil.",
	experience: [
		{
			company: "Groupe Énergies Lisière",
			position: "Directrice fiscale",
			location: "Courbevoie",
			period: "01/2021 – aujourd’hui",
			bullets: [
				"Direction de 16 personnes sur l’IS, la TVA et les retenues à la source ; quatre ans sans retard déclaratif.",
				"Gestion de 9 contrôles fiscaux et 4 contentieux ; rappels réduits de 450 M€ (71 %).",
			],
		},
		{
			company: "Groupe Énergies Lisière",
			position: "Auditrice fiscale senior, audit interne",
			location: "Courbevoie",
			period: "03/2017 – 12/2020",
			bullets: [
				"Revue des positions fiscales de 15 filiales par an ; 72 M€ de TVA déductible récupérés.",
				"Rédaction du manuel d’audit fiscal du groupe, standard interne depuis 2019.",
			],
		},
		{
			company: "Cabinet Fournel & Associés",
			position: "Assistante, puis fiscaliste",
			location: "Lyon",
			period: "08/2012 – 02/2017",
			bullets: ["Portefeuille de 25 clients (mines, ingénierie, forêt) pour déclarations et contrôles."],
		},
	],
	education: [
		{
			school: "Paris 1 Panthéon-Sorbonne",
			degree: "Master 2",
			area: "Fiscalité de l’entreprise",
			grade: "Mention Bien",
			location: "Paris",
			period: "2015 – 2017",
		},
		{
			school: "Université Jean Moulin Lyon 3",
			degree: "Licence",
			area: "Droit, parcours droit des affaires",
			grade: "Mention Assez bien",
			location: "Lyon",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "CAPA (avocat)",
			issuer: "École de formation du barreau",
			date: "2016",
		},
		{
			title: "DSCG",
			issuer: "Ministère de l’Enseignement supérieur",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Référent conformité fiscale",
			issuer: "Institut des risques fiscaux Seine-Ouest",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Fiscalité",
			keywords: ["IS", "TVA", "Prix de transfert", "Contentieux"],
		},
		{
			name: "Gouvernance",
			keywords: ["Cartographie des risques", "COSO", "Reporting au conseil"],
		},
		{
			name: "Outils",
			keywords: ["SAP S/4HANA", "IDEA", "Power BI", "impots.gouv pro"],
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
			language: "Allemand",
			fluency: "Courant (B2)",
			level: 4,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
