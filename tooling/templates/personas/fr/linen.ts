import type { Persona } from "../persona";

/** Linen: an architect and lecturer in Bordeaux. */
export const linen: Persona = {
	name: "Antoine Delorme",
	headline: "Architecte & Enseignant · Bâtiment durable",
	email: "antoine.delorme@example.com",
	phone: "06 39 98 80 19",
	location: "Bordeaux",
	website: {
		url: "https://example.com",
		label: "antoinedelorme.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/antoine-delorme-architecte",
			link: "https://example.com",
		},
	],
	summary:
		"**Architecte inscrit à l’Ordre, dix ans de pratique** en logement, équipements scolaires et petits bâtiments publics. Je conçois d’abord pour le climat : ventilation traversante, débords de toiture et matériaux locaux, vérifiés par simulations d’éclairage et d’énergie. J’enseigne aussi le projet en école d’architecture.",
	experience: [
		{
			company: "Atelier Six Pignons Architectes",
			position: "Chef de projet et associé",
			location: "Bordeaux",
			period: "09/2020 – aujourd’hui",
			bullets: [
				"Équipe de six personnes sur 14 projets, 21 500 m² au total, de l’esquisse à la réception.",
				"Consommation de refroidissement en baisse de 32 % en moyenne.",
				"Passage de l’agence sous Revit ; quatre révisions de plans par projet au lieu de neuf.",
			],
		},
		{
			company: "ENSAP Bordeaux",
			position: "Enseignant vacataire, projet",
			location: "Talence",
			period: "02/2021 – aujourd’hui",
			bullets: [
				"Studio de projet et physique du bâtiment pour 70 étudiants par semestre, évaluation 4,7/5.",
				"18 PFE encadrés ; trois finalistes d’un concours national.",
			],
		},
		{
			company: "Agence Cinq Portes",
			position: "Architecte",
			location: "Paris",
			period: "08/2014 – 07/2018",
			bullets: [
				"Conception de trois ensembles de logements, 38 000 m², dans une équipe de 12.",
				"Chantier d’un hôtel de 64 chambres à La Rochelle.",
			],
		},
	],
	projects: [
		{
			name: "Lycée professionnel de Cenon",
			period: "2024",
			description: "3 800 m² pour 600 élèves ; ventilation naturelle, objectif E3C1.",
		},
		{
			name: "Médiathèque du Halage",
			period: "2022",
			description: "Bibliothèque de quartier de 260 m² en pin des Landes et brique de réemploi pour 2,4 M€.",
		},
		{
			name: "Maison sur pilotis, Cap Ferret",
			period: "2021",
			description: "420 m² sur pilotis ; 40 % d’électricité réseau en moins que l’ancienne maison.",
		},
	],
	education: [
		{
			school: "Technische Universiteit Delft",
			degree: "Master of Science",
			area: "Architecture et technologie du bâtiment",
			grade: "cum laude",
			location: "Delft, Pays-Bas",
			period: "2018 – 2020",
		},
		{
			school: "ENSAP Bordeaux",
			degree: "Diplôme d’État d’architecte",
			area: "Architecture",
			grade: "Mention Très bien",
			location: "Talence",
			period: "2008 – 2014",
		},
	],
	skills: [
		{
			name: "Logiciels",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Méthodes",
			keywords: ["Conception bioclimatique", "Simulation d’éclairage", "Coordination BIM", "Direction de chantier"],
		},
	],
	certifications: [
		{
			title: "HMONP",
			issuer: "ENSAP Bordeaux",
			date: "2017",
		},
		{
			title: "Certified Passive House Designer",
			issuer: "Passive House Institute",
			date: "2021",
		},
		{
			title: "Autodesk Certified Professional: Revit",
			issuer: "Autodesk",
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
			fluency: "Courant (C1)",
			level: 4,
		},
		{
			language: "Néerlandais",
			fluency: "Intermédiaire (B1)",
			level: 3,
		},
	],
	awards: [
		{
			title: "Lauréat, équipement public",
			awarder: "Prix de l’architecture durable Garonne",
			date: "2023",
		},
		{
			title: "Sélection, jeunes architectes",
			awarder: "Forum Architecture Atlantique",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
