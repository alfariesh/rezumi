import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Grenoble. */
export const cerah: Persona = {
	name: "Hugo Benali",
	headline: "Jeune diplômé en informatique · Développeur front-end",
	email: "hugo.benali@example.com",
	phone: "06 39 98 40 28",
	location: "Grenoble",
	website: {
		url: "https://example.com",
		label: "hugobenali.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/hugo-benali-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/hugo-benali-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Jeune diplômé en informatique, je cherche un premier poste de développeur front-end.** Stage, mission en freelance et bootcamp de 16 semaines m’ont appris à construire des interfaces React accessibles, à tester avant de livrer et à demander des retours tôt.",
	education: [
		{
			school: "Université Grenoble Alpes",
			degree: "Master",
			area: "Informatique",
			grade: "Mention Bien",
			location: "Grenoble",
			period: "2021 – 2026",
		},
		{
			school: "Code des Cimes",
			degree: "Bootcamp Front-end",
			area: "16 semaines, à temps partiel",
			grade: "Major de promo (40)",
			location: "À distance",
			period: "10/2024 – 01/2025",
		},
	],
	experience: [
		{
			company: "Tableau Noir Éducation",
			position: "Développeur front-end freelance",
			location: "Lyon (à distance)",
			period: "10/2025 – 03/2026",
			bullets: ["14 composants React et TypeScript pour le tableau de bord enseignant de 2 100 écoles."],
		},
		{
			company: "Atelier Web Belledonne",
			position: "Stagiaire développement web",
			location: "Grenoble",
			period: "03/2025 – 08/2025",
			bullets: [
				"Refonte en Vue du formulaire de rendez-vous d’une clinique ; 30 % de réservations mobiles abouties en plus.",
			],
		},
	],
	projects: [
		{
			name: "Carnet de PMI",
			period: "2026",
			description:
				"Appli web hors ligne pour le suivi de croissance des enfants ; 18 bénévoles, 1 300 visites saisies.",
		},
		{
			name: "Planning campus",
			period: "2024",
			description: "Appli Next.js d’emplois du temps sans chevauchement ; 2 300 étudiants au premier semestre.",
		},
	],
	skills: [
		{
			name: "Front-end",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Qualité",
			keywords: ["Vitest", "Playwright", "Accessibilité (RGAA)"],
		},
		{
			name: "Outils",
			keywords: ["Git", "Figma", "API REST", "Vite"],
		},
	],
	certifications: [
		{
			title: "Meta Front-End Developer Professional Certificate",
			issuer: "Meta",
			date: "2025",
		},
		{
			title: "AWS Certified Cloud Practitioner",
			issuer: "Amazon Web Services",
			date: "2026",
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
			language: "Arabe",
			fluency: "Notions",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
