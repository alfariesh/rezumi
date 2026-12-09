import type { Persona } from "../persona";

/** Linen: an architect and lecturer in A Coruña. */
export const linen: Persona = {
	name: "Xoán Barreiro Lema",
	headline: "Arquitecto y Profesor · Edificación Sostenible",
	email: "xoan.barreiro@example.com",
	phone: "+34 680 555 019",
	location: "A Coruña",
	website: {
		url: "https://example.com",
		label: "xoanbarreiro.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/xoan-barreiro-arquitecto",
			link: "https://example.com",
		},
	],
	summary:
		"**Arquitecto colegiado con diez años de ejercicio** en vivienda, colegios y pequeños edificios públicos. Proyecto primero para el clima: galerías que captan sol, cubiertas que protegen de la lluvia y materiales locales, comprobados con modelos de luz natural y energía. También doy clase de proyectos en la universidad.",
	experience: [
		{
			company: "Lousada Arquitectos",
			position: "Jefe de Proyecto y Asociado",
			location: "A Coruña",
			period: "09/2020 – Actualidad",
			bullets: [
				"Dirijo un equipo de seis personas en 14 proyectos con 21.500 m², del anteproyecto a la entrega.",
				"La demanda de calefacción bajó de media un 32 %.",
				"Pasé el estudio a Revit; cuatro revisiones de planos por proyecto en lugar de nueve.",
			],
		},
		{
			company: "Universidade da Coruña",
			position: "Profesor Asociado, Proyectos Arquitectónicos",
			location: "A Coruña",
			period: "02/2021 – Actualidad",
			bullets: [
				"Taller de proyectos y construcción para 70 alumnos por cuatrimestre, valoración docente 4,7/5.",
				"Dirijo 18 TFM; tres finalistas en concursos nacionales.",
			],
		},
		{
			company: "Arquitectos Cinco Puertas",
			position: "Arquitecto",
			location: "Madrid",
			period: "08/2014 – 07/2018",
			bullets: [
				"Proyecto de tres edificios residenciales con 38.000 m² en un equipo de 12 personas.",
				"Dirección de obra de un hotel de 64 habitaciones.",
			],
		},
	],
	projects: [
		{
			name: "Campus de FP Costa da Morte",
			period: "2024",
			description: "3.800 m² para 600 alumnos; ventilación natural, objetivo Passivhaus.",
		},
		{
			name: "Biblioteca do Regato",
			period: "2022",
			description: "Biblioteca de barrio de 260 m² en madera de castaño y ladrillo recuperado por 620.000 €.",
		},
		{
			name: "Casa en la ladera, Ribeira Sacra",
			period: "2021",
			description: "420 m² sobre muros de piedra; un 40 % menos de electricidad de red que la casa vieja.",
		},
	],
	education: [
		{
			school: "Technische Universiteit Delft",
			degree: "Máster",
			area: "Arquitectura y Tecnología de la Edificación",
			grade: "cum laude",
			location: "Delft, Países Bajos",
			period: "2018 – 2020",
		},
		{
			school: "Universidade da Coruña",
			degree: "Grado",
			area: "Estudios de Arquitectura",
			grade: "Nota media: 8,0",
			location: "A Coruña",
			period: "2009 – 2014",
		},
	],
	skills: [
		{
			name: "Software",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Métodos",
			keywords: ["Diseño pasivo", "Simulación de luz natural", "Coordinación BIM", "Dirección de obra"],
		},
	],
	certifications: [
		{
			title: "Arquitecto colegiado",
			issuer: "Colegio Oficial de Arquitectos de Galicia",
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
			language: "Gallego",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglés",
			fluency: "C1",
			level: 4,
		},
	],
	awards: [
		{
			title: "Ganador, Edificio Público",
			awarder: "Premios Arquitectura Verde do Noroeste",
			date: "2023",
		},
		{
			title: "Finalista, Arquitecto Joven",
			awarder: "Foro de Arquitectura Atlántica",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
