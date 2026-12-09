import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Reims. */
export const pilar: Persona = {
	name: "Olivier Masson",
	headline: "Directeur des risques de crédit · Banque régionale",
	email: "olivier.masson@example.com",
	phone: "06 39 98 40 26",
	location: "Reims",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/olivier-masson-risques",
			link: "https://example.com",
		},
	],
	summary:
		"**Risk manager crédit, quatorze ans en banque régionale et mutualiste.** Je pilote le risque d’un encours de 11 Md€, des scores et limites au reporting vers le conseil et l’ACPR. Mon objectif : développer le financement des PME et des agriculteurs en gardant un coût du risque bas.",
	experience: [
		{
			company: "Banque des Plaines de Champagne",
			position: "Directeur des risques de crédit",
			location: "Reims",
			period: "06/2021 – aujourd’hui",
			bullets: [
				"Équipe de 8 analystes pour un portefeuille de 11 Md€ et 46 agences.",
				"Taux de créances douteuses de 2,4 % à 1,1 % en trois ans grâce à une watchlist et des limites resserrées.",
				"Premier score d’octroi pour le crédit à la consommation ; décision en un jour au lieu de cinq.",
			],
		},
		{
			company: "Banque Commerciale du Littoral",
			position: "Analyste crédit senior, marché des entreprises",
			location: "Lille",
			period: "03/2016 – 05/2021",
			bullets: [
				"Plus de 600 dossiers de financement analysés pour 750 M€ ; 94 % de mes avis suivis par le comité.",
				"180 prêts restructurés pendant la crise sanitaire ; 86 % à jour un an après.",
			],
		},
		{
			company: "Caisse de Crédit des Moissons",
			position: "Chargé d’affaires professionnels",
			location: "Châlons-en-Champagne",
			period: "08/2012 – 02/2016",
			bullets: ["Portefeuille de 350 financements agriculteurs et TPE ; impayés sous 2 % pendant trois ans."],
		},
	],
	education: [
		{
			school: "NEOMA Business School",
			degree: "Executive MBA",
			area: "Gestion des risques (à temps partiel)",
			grade: "Mention Très bien",
			location: "Reims",
			period: "2022 – 2024",
		},
		{
			school: "Université de Reims Champagne-Ardenne",
			degree: "Master",
			area: "Banque et finance",
			grade: "Mention Assez bien",
			location: "Reims",
			period: "2007 – 2012",
		},
	],
	certifications: [
		{
			title: "Diplôme de l’Institut Technique de Banque",
			issuer: "CFPB",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "Analyse crédit PME",
			issuer: "Académie financière de l’Aisne",
			date: "2017",
		},
		{
			title: "Modèles de risque de crédit Bâle III",
			issuer: "Institut des risques bancaires du Nord",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Risque de crédit",
			keywords: ["Scoring", "Gestion des limites", "Stress tests", "IFRS 9"],
		},
		{
			name: "Réglementation",
			keywords: ["Exigences ACPR", "Bâle III", "Code monétaire et financier"],
		},
		{
			name: "Outils",
			keywords: ["SQL", "Python", "SAS", "Excel"],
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
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
