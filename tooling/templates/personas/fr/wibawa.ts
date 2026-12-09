import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Toulouse. */
export const wibawa: Persona = {
	photo: "fr-wibawa.webp",
	name: "Julien Tran",
	headline: "Comptable senior · Finances & Fiscalité",
	email: "julien.tran@example.com",
	phone: "05 36 49 30 15",
	location: "Toulouse",
	details: [
		{
			icon: "",
			label: "Date de naissance",
			text: "22 mars 1994",
		},
		{
			icon: "",
			label: "Nationalité",
			text: "Française",
		},
		{
			icon: "",
			label: "Préavis",
			text: "1 mois",
		},
		{
			icon: "",
			label: "Permis",
			text: "B",
		},
	],
	summary:
		"**Comptable, neuf ans entre audit et finance d’entreprise** ; à l’aise sur SAP et Sage, je vise désormais la fonction publique.",
	experience: [
		{
			company: "Aciers du Touch SAS",
			position: "Comptable senior",
			location: "Toulouse",
			period: "01/2023 – aujourd’hui",
			bullets: [
				"Clôtures mensuelles de trois divisions ; délai ramené de 12 à 6 jours ouvrés.",
				"Déclarations de TVA et DSN dans les délais, deux ans sans retard.",
			],
		},
		{
			company: "Aciers du Touch SAS",
			position: "Comptable",
			location: "Toulouse",
			period: "08/2020 – 12/2022",
			bullets: ["Rapprochement mensuel de 14 comptes bancaires et fournisseurs ; 150 000 € d’anciens soldes apurés."],
		},
		{
			company: "Cabinet Rami, Vidal & Associés",
			position: "Auditeur",
			location: "Montauban",
			period: "09/2017 – 07/2020",
			bullets: ["Audit des comptes annuels de plus de 20 clients : industrie, négoce et coopératives."],
		},
	],
	education: [
		{
			school: "Toulouse School of Management",
			degree: "Master",
			area: "Comptabilité, contrôle, audit (CCA)",
			grade: "Mention Assez bien",
			location: "Toulouse",
			period: "2012 – 2017",
		},
	],
	volunteer: [
		{
			organization: "Association Budget Clair",
			location: "",
			period: "2019 – aujourd’hui",
			description:
				"Formateur bénévole en budget familial et tenue des comptes ; plus de 300 participants en 25 sessions.",
		},
	],
	certifications: [
		{
			title: "DSCG",
			issuer: "Ministère de l’Enseignement supérieur",
			date: "2022",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Finance",
			issuer: "Centre de formation Garonne Gestion",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Comptabilité",
			keywords: ["Clôture mensuelle", "PCG", "Rapprochements"],
		},
		{
			name: "Fiscalité",
			keywords: ["TVA", "DSN", "Impôt sur les sociétés"],
		},
		{
			name: "Outils",
			keywords: ["SAP S/4HANA", "Sage", "Excel", "Power BI"],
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
			fluency: "Intermédiaire (B1)",
			level: 0,
		},
		{
			language: "Vietnamien",
			fluency: "Notions",
			level: 0,
		},
	],
	titles: {
		volunteer: "Bénévolat",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
