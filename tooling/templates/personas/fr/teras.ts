import type { Persona } from "../persona";

/** Teras: an accounting graduate applying to a graduate programme in Nancy. */
export const teras: Persona = {
	name: "Pauline Thiébaut",
	headline: "Diplômée en comptabilité · Programme Graduate",
	email: "pauline.thiebaut@example.com",
	phone: "03 53 01 40 32",
	location: "Nancy",
	details: [
		{
			icon: "",
			label: "Disponibilité",
			text: "Janvier 2027",
		},
		{
			icon: "",
			label: "Mobilité",
			text: "Toute la France",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/pauline-thiebaut-cca",
			link: "https://example.com",
		},
	],
	summary:
		"**Jeune diplômée en comptabilité (mention Bien) qui souhaite rejoindre le programme Graduate d’une entreprise publique.** Pendant six mois de stage en cabinet d’audit, j’ai contrôlé des pièces, lu des états financiers et tenu les délais. Rigoureuse, j’aime prendre des responsabilités, comme la trésorerie de mon association.",
	education: [
		{
			school: "IAE Nancy School of Management",
			degree: "Master",
			area: "Comptabilité, contrôle, audit (CCA)",
			grade: "Mention Bien",
			location: "Nancy",
			period: "09/2021 – 09/2026",
		},
	],
	experience: [
		{
			company: "Cabinet Hamza, Thomas & Associés",
			position: "Stagiaire en audit",
			location: "Metz",
			period: "02/2025 – 07/2025",
			bullets: [
				"Contrôle de plus de 600 pièces d’achats et de ventes pour cinq clients (hôtellerie, commerce, agriculture).",
				"Tableaux des immobilisations et des créances ; 14 000 € d’amortissements oubliés détectés.",
			],
		},
		{
			company: "Université de Lorraine",
			position: "Tutrice en comptabilité générale",
			location: "Nancy",
			period: "10/2024 – 02/2025",
			bullets: ["TD hebdomadaires pour 90 étudiants de première année et correction de 350 exercices."],
		},
	],
	volunteer: [
		{
			organization: "Association des étudiants en comptabilité",
			location: "Nancy",
			period: "2024 – 2025",
			description: "Trésorière : budget de 15 000 € pour 14 événements, comptes approuvés sans réserve.",
		},
		{
			organization: "Permanence fiscale solidaire",
			location: "Vandœuvre-lès-Nancy",
			period: "2024 – 2025",
			description: "Aide bénévole à 140 petits commerçants pour leurs déclarations en ligne en deux ans.",
		},
	],
	skills: [
		{
			name: "Comptabilité",
			keywords: ["PCG", "IFRS", "États financiers"],
		},
		{
			name: "Fiscalité",
			keywords: ["TVA", "Paie", "Liasse fiscale"],
		},
		{
			name: "Outils",
			keywords: ["Excel", "Sage", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Fondamentaux de la fiscalité des entreprises",
			issuer: "École de gestion de la Meurthe",
			date: "2025",
		},
		{
			title: "Microsoft Office Specialist: Excel Associate",
			issuer: "Microsoft",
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
			fluency: "Courant (B2)",
			level: 4,
		},
		{
			language: "Allemand",
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	awards: [
		{
			title: "1er prix, concours de cas en reporting financier",
			awarder: "Forum des jeunes comptables",
			date: "2025",
		},
		{
			title: "Bourse au mérite",
			awarder: "Fondation Lorraine Avenir",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Engagements & Bénévolat",
	},
	columns: {
		volunteer: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
