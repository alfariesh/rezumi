import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in Paris. */
export const menara: Persona = {
	name: "Guillaume Perrot, CFA",
	headline: "Responsable financement de projets · Autoroutes & Ports",
	email: "guillaume.perrot@example.com",
	phone: "06 39 98 31 38",
	location: "Paris",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/guillaume-perrot-pf",
			link: "https://example.com",
		},
	],
	summary:
		"**Titulaire de la charte CFA, douze ans en financement d’infrastructures**, aujourd’hui responsable des autoroutes et des ports d’une société à capitaux publics. J’ai bouclé 2,1 Md€ de prêts projets, d’obligations et de contrats de partenariat, avec des modèles auxquels les banques se fient et des montages validés par les autorités.",
	experience: [
		{
			company: "Infrastructures Seine-Estuaire",
			position: "Responsable financement de projets",
			location: "Paris",
			period: "01/2022 – aujourd’hui",
			bullets: [
				"Prêt syndiqué de 1 Md€ avec sept banques pour 112 km d’autoroute, 65 points de base sous le budget.",
				"Première obligation verte (310 M€, sursouscrite 3,1 fois) pour deux extensions portuaires.",
				"Équipe de cinq analystes ; revues bancaires en dix jours au lieu de quatre semaines grâce au modèle standard.",
			],
		},
		{
			company: "Crédit des Grands Ouvrages",
			position: "Senior Manager, financement d’infrastructures",
			location: "Paris",
			period: "03/2017 – 12/2021",
			bullets: [
				"Octroi et suivi de 650 M€ de financements routes, énergie et eau, sans aucun défaut.",
				"Due diligence de onze offres en PPP.",
			],
		},
		{
			company: "Cabinet Ostrel & Associés",
			position: "Analyste, Transaction Services",
			location: "Paris",
			period: "08/2014 – 02/2017",
			bullets: ["Modèles financiers pour 14 appels d’offres publics, de l’étude de faisabilité au closing."],
		},
	],
	education: [
		{
			school: "ESSEC Business School",
			degree: "Mastère spécialisé",
			area: "Finance",
			grade: "Mention Très bien",
			location: "Cergy",
			period: "2013 – 2014",
		},
		{
			school: "École des Ponts ParisTech",
			degree: "Diplôme d’ingénieur",
			area: "Génie civil",
			grade: "Mention Bien",
			location: "Champs-sur-Marne",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Financement de projets",
			keywords: ["Modélisation financière", "Structuration du crédit", "Prêts syndiqués"],
		},
		{
			name: "Marchés de capitaux",
			keywords: ["Obligations vertes", "EMTN", "Notation"],
		},
		{
			name: "Secteur public",
			keywords: ["Marchés de partenariat", "Paiements à disponibilité", "Garanties publiques"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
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
	awards: [
		{
			title: "Meilleur financement autoroutier",
			awarder: "Trophées européens des infrastructures",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
