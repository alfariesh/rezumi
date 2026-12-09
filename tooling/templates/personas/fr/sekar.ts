import type { Persona } from "../persona";

/** Sekar: a textile designer and natural dye researcher in Lyon. */
export const sekar: Persona = {
	name: "Mathilde Vigneron",
	headline: "Designer textile & Chercheuse en teintures végétales",
	email: "mathilde.vigneron@example.com",
	phone: "06 39 98 40 40",
	location: "Lyon",
	website: {
		url: "https://example.com",
		label: "mathildevigneron.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@mathilde.vigneron.textile",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/mathilde-vigneron",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer textile, je fais entrer teintures végétales et tissage à la main dans des collections actuelles.** Depuis dix ans, je travaille avec des tisserands et teinturiers de la région lyonnaise et des Cévennes, je crée motifs et palettes pour la mode et la décoration, et je documente leurs savoir-faire. J’enseigne et je fais de la recherche.",
	experience: [
		{
			company: "Atelier Garance & Pastel",
			position: "Fondatrice et designer textile",
			location: "Lyon",
			period: "06/2021 – aujourd’hui",
			bullets: [
				"Quatre collections par an avec 22 tisserands et teinturiers ; chiffre d’affaires triplé depuis 2022.",
				"14 teintures végétales (garance, pastel, brou de noix) avec une solidité au lavage de niveau 4.",
			],
		},
		{
			company: "École d’art de la Croix-Rousse",
			position: "Enseignante vacataire en design textile",
			location: "Lyon",
			period: "02/2022 – aujourd’hui",
			bullets: [
				"Techniques de teinture et design de surface pour 60 étudiants par semestre.",
				"Pilotage d’une étude de deux ans sur 120 motifs de soieries anciennes (60 000 €).",
			],
		},
		{
			company: "Studio Cinq Traboules",
			position: "Designer textile",
			location: "Paris",
			period: "08/2016 – 05/2021",
			bullets: ["Imprimés et tissages pour onze collections dans 45 boutiques."],
		},
	],
	projects: [
		{
			name: "Archive des soieries lyonnaises",
			period: "2024 – 2025",
			description: "340 pièces de familles photographiées et cataloguées ; 18 000 visites de l’archive en ligne.",
		},
		{
			name: "Couleurs de terre, exposition personnelle",
			period: "2023",
			description: "20 pièces teintes aux plantes à la Galerie du Plancher ; 12 vendues.",
		},
	],
	education: [
		{
			school: "ENSCI – Les Ateliers",
			degree: "Diplôme de créateur industriel",
			area: "Design textile",
			location: "Paris",
			period: "2014 – 2016",
			description: "Mémoire : Solidité du brou de noix sur coton et soie.",
		},
		{
			school: "Lycée La Martinière Diderot",
			degree: "DN MADE",
			area: "Textile, matériaux et surfaces",
			grade: "Mention Très bien",
			location: "Lyon",
			period: "2011 – 2014",
		},
	],
	skills: [
		{
			name: "Design textile",
			keywords: ["Tissage à la main", "Création de motifs", "Design de surface"],
		},
		{
			name: "Couleur",
			keywords: ["Teintures végétales", "Pastel", "Tests de solidité"],
		},
		{
			name: "Recherche",
			keywords: ["Enquête de terrain", "Entretiens", "Archivage"],
		},
		{
			name: "Outils",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Or, artisanat textile",
			awarder: "Prix des métiers d’art Rhône-Cévennes",
			date: "2025",
		},
		{
			title: "Meilleure jeune créatrice",
			awarder: "Semaine du tissu de Lyon",
			date: "2022",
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
			language: "Japonais",
			fluency: "Notions",
			level: 2,
		},
	],
	interests: [
		{
			name: "Broderie",
		},
		{
			name: "Violoncelle",
		},
		{
			name: "Jardin tinctorial",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
