import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Paris. */
export const summit: Persona = {
	name: "Dr Bernard Lacombe",
	headline: "DAF · Énergie & Grande consommation",
	email: "bernard.lacombe@example.com",
	phone: "06 39 98 70 12",
	location: "Paris",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/bernard-lacombe-daf",
			link: "https://example.com",
		},
	],
	summary:
		"**Directeur financier, 25 ans d’expérience dans des groupes cotés de l’énergie et de la grande consommation.** J’ai conduit l’introduction en Bourse d’un producteur d’électricité, refinancé 1,2 Md€ de dette et dégagé plus de 90 M€ d’économies.",
	experience: [
		{
			company: "Énergies Hauturières SA",
			position: "Directeur administratif et financier (CFO)",
			location: "Paris",
			period: "01/2019 – aujourd’hui",
			bullets: [
				"Introduction en Bourse sur Euronext Paris en 2021, 380 M€ en haut de fourchette.",
				"Refinancement de 1,2 Md€ de dette projet : maturité portée à 12 ans, coût en baisse de 180 points de base.",
				"Financement d’un portefeuille de 1,4 GW (40 % renouvelable) par prêts verts et coentreprises.",
				"Finance, fiscalité, trésorerie et relations investisseurs, 140 collaborateurs.",
			],
		},
		{
			company: "Laiteries Brévannes SA",
			position: "Directeur financier groupe",
			location: "Rennes",
			period: "03/2013 – 12/2018",
			bullets: [
				"Programme de coûts sur neuf usines, 65 M€ d’économies ; marge d’EBITDA de 11 % à 15 %.",
				"BFR réduit de 90 M€ et première émission obligataire de 170 M€.",
			],
		},
		{
			company: "Négoce Agricole Brière",
			position: "Trésorier groupe",
			location: "Nantes",
			period: "07/2007 – 02/2013",
			bullets: ["Trésorerie centralisée pour 22 sociétés ; couverture de 400 M€ de recettes export par an."],
		},
		{
			company: "Cabinet Hamelin, Leroy & Associés",
			position: "Auditeur, puis superviseur",
			location: "Paris",
			period: "09/2000 – 06/2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Université Paris-Dauphine – PSL",
			degree: "Doctorat",
			area: "Sciences de gestion, finance",
			location: "Paris",
			period: "2005 – 2007",
		},
		{
			school: "Université de Rennes",
			degree: "Maîtrise",
			area: "Comptabilité, contrôle, audit",
			location: "Rennes",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Fondation Boussole des Études",
			location: "",
			period: "2016 – aujourd’hui",
			description: "Trésorier ; 380 bourses attribuées.",
		},
		{
			organization: "Cercle CFO & Transition",
			location: "",
			period: "2020 – aujourd’hui",
			description: "Membre du conseil consultatif.",
		},
	],
	certifications: [
		{
			title: "Expert-comptable inscrit à l’Ordre",
			issuer: "Ordre des experts-comptables",
			date: "2004",
		},
		{
			title: "Certified Treasury Professional",
			issuer: "Association for Financial Professionals",
			date: "2009",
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
			fluency: "Bilingue",
			level: 0,
		},
		{
			language: "Allemand",
			fluency: "Courant (B2)",
			level: 0,
		},
	],
	titles: {
		volunteer: "Conseils & Engagements",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
