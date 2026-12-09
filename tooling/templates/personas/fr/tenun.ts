import type { Persona } from "../persona";

/** Tenun: a town planner at an invented intermunicipal authority near Rennes. */
export const tenun: Persona = {
	photo: "fr-tenun.webp",
	name: "Étienne Maurel",
	headline: "Urbaniste · Infrastructures & Aménagement",
	email: "etienne.maurel@example.com",
	phone: "02 61 91 80 16",
	location: "Rennes",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/etienne-maurel-urba",
			link: "https://example.com",
		},
	],
	summary:
		"**Urbaniste, douze ans en collectivité et en bureau d’études**, je relie données géographiques et budgets d’infrastructures.",
	experience: [
		{
			company: "Communauté de communes du Val-Sévrin",
			position: "Responsable du service infrastructures",
			location: "Val-Sévrin",
			period: "04/2022 – aujourd’hui",
			bullets: [
				"Coordination du volet infrastructures du PLUi 2040 avec neuf services.",
				"Tableau de bord SIG de 1 850 projets voirie, assainissement et eau, utilisé en arbitrages budgétaires depuis 2023.",
				"Part des projets prioritaires financés de 54 % à 81 % en deux budgets.",
			],
		},
		{
			company: "Communauté de communes du Val-Sévrin",
			position: "Chargé d’études urbanisme",
			location: "Val-Sévrin",
			period: "03/2016 – 03/2022",
			bullets: ["Animation d’ateliers habitants dans 12 communes, environ 3 000 participants par an."],
		},
		{
			company: "Bureau d’études Trame & Territoire",
			position: "Urbaniste junior",
			location: "Nantes",
			period: "09/2010 – 02/2016",
			bullets: [],
		},
	],
	education: [
		{
			school: "Université Rennes 2",
			degree: "Master",
			area: "Urbanisme et aménagement",
			grade: "Mention Bien",
			location: "Rennes",
			period: "2008 – 2010",
		},
		{
			school: "Université de Nantes",
			degree: "Licence",
			area: "Géographie et aménagement",
			grade: "Mention Assez bien",
			location: "Nantes",
			period: "2005 – 2008",
		},
	],
	certifications: [
		{
			title: "Urbaniste qualifié",
			issuer: "OPQU",
			date: "2022",
		},
		{
			title: "Animation de la concertation publique",
			issuer: "CNFPT",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Agent de l’année",
			awarder: "Communauté de communes du Val-Sévrin",
			date: "2024",
		},
		{
			title: "2e place, innovation publique",
			awarder: "Réseau des territoires de l’Ouest",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Urbanisme",
			keywords: ["PLUi", "Autorisations", "Étude d’impact"],
		},
		{
			name: "SIG",
			keywords: ["QGIS", "ArcGIS", "Cartographie MOS"],
		},
		{
			name: "Données & budget",
			keywords: ["Excel", "PPI", "Indicateurs de performance"],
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
			fluency: "Courant (B2)",
			level: 0,
		},
		{
			language: "Breton",
			fluency: "Intermédiaire",
			level: 0,
		},
	],
	titles: {
		certifications: "Formations & Certifications",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
