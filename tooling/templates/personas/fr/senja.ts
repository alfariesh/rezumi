import type { Persona } from "../persona";

/** Senja: a creative director and photographer in Marseille. */
export const senja: Persona = {
	photo: "fr-senja.webp",
	name: "Inès Belkadi",
	headline: "Directrice de création & Photographe",
	email: "ines.belkadi@example.com",
	phone: "06 39 98 40 23",
	location: "Marseille",
	website: {
		url: "https://example.com",
		label: "inesbelkadi.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@ines.belkadi.studio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/ines-belkadi-studio",
			link: "https://example.com",
		},
	],
	summary:
		"**Directrice de création et photographe qui shoote encore ses propres campagnes.** Depuis douze ans, je construis des marques pour des torréfacteurs, des tisserands et des labels outdoor, du premier moodboard à la dernière retouche. J’aime les petites équipes, la lumière honnête et les idées qui marchent aussi bien en 4x3 que sur un téléphone.",
	experience: [
		{
			company: "Agence Bateau de Papier",
			position: "Directrice de création",
			location: "Marseille",
			period: "03/2023 – aujourd’hui",
			bullets: [
				"Direction de 12 designers, concepteurs-rédacteurs et photographes pour 20 clients réguliers.",
				"21 compétitions gagnées sur 36 en deux ans ; CA en hausse de 64 %.",
				"Studio photo et vidéo interne ; coûts de production réduits de 35 %.",
			],
		},
		{
			company: "Agence Bateau de Papier",
			position: "Directrice artistique",
			location: "Marseille",
			period: "01/2016 – 02/2023",
			bullets: [
				"45 campagnes food, mode et tourisme en print, social et vidéo.",
				"Refonte de neuf marques locales ; engagement moyen multiplié par 2,4.",
			],
		},
		{
			company: "Studio Ligne Est",
			position: "Graphiste junior",
			location: "Aix-en-Provence",
			period: "09/2011 – 12/2015",
			bullets: ["Packaging de 30 produits ; une gamme est aujourd’hui dans 1 400 magasins."],
		},
		{
			company: "Inès Belkadi Photographie",
			position: "Photographe commerciale & éditoriale",
			location: "Marseille",
			period: "2011 – aujourd’hui",
			bullets: [
				"Culinaire, packshot et portrait pour plus de 60 clients, 14 couvertures de magazines.",
				"Atelier lumière mensuel pour 15 participants.",
			],
		},
	],
	projects: [
		{
			name: "Café des hauteurs · Depuis la pente",
			period: "2025",
			description:
				"Campagne dans trois plantations en Éthiopie ; 12 millions de vues, ventes en ligne +40 % sur le trimestre.",
		},
		{
			name: "Nouveau visage du Tissage Lavande",
			period: "2024",
			description: "Marque, lookbook et aménagement boutique ; première collection épuisée en neuf jours.",
		},
		{
			name: "La ville après la pluie, exposition personnelle",
			period: "2022",
			description: "28 photos de Marseille la nuit à la Galerie du Phare ; 3 100 visiteurs.",
		},
	],
	education: [
		{
			school: "École nationale supérieure de la photographie",
			degree: "Master",
			area: "Photographie",
			grade: "Félicitations du jury",
			location: "Arles",
			period: "2008 – 2011",
		},
	],
	skills: [
		{
			name: "Création",
			keywords: ["Direction de création", "Identité de marque", "Direction artistique", "Storyboard"],
		},
		{
			name: "Photographie",
			keywords: ["Packshot", "Éditorial", "Portrait", "Éclairage"],
		},
		{
			name: "Outils",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Or, identité de marque",
			awarder: "Prix du design Méditerranée",
			date: "2024",
		},
		{
			title: "Lauréate, photo de rue",
			awarder: "Concours photo Lumière Neuve",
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
			language: "Arabe",
			fluency: "Intermédiaire",
			level: 3,
		},
	],
	interests: [
		{
			name: "Photo argentique",
		},
		{
			name: "Randonnée dans les calanques",
		},
		{
			name: "Vinyles",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
