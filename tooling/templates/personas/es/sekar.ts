import type { Persona } from "../persona";

/** Sekar: a textile designer and natural dye researcher in Manacor. */
export const sekar: Persona = {
	name: "Catalina Mas Bennàssar",
	headline: "Diseñadora Textil e Investigadora de Tintes Naturales",
	email: "catalina.mas@example.com",
	phone: "+34 695 555 040",
	location: "Manacor, Mallorca",
	website: {
		url: "https://example.com",
		label: "catalinamas.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@catalina.mas.textil",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/catalina-mas-textil",
			link: "https://example.com",
		},
	],
	summary:
		"**Diseñadora textil que lleva los tintes vegetales y el tejido a mano a colecciones actuales.** Llevo diez años trabajando con talleres de tela de lenguas en Mallorca y tejedoras de Menorca: diseño motivos y paletas para moda e interiorismo y documento sus técnicas. También doy clase e investigo.",
	experience: [
		{
			company: "Taller Rubia i Gualda",
			position: "Fundadora y Diseñadora Textil Jefa",
			location: "Manacor",
			period: "06/2021 – Actualidad",
			bullets: [
				"Cuatro colecciones al año con 22 tejedoras y tintoreras; facturación triplicada desde 2022.",
				"Desarrollé 14 tintes vegetales de rubia, glasto y corteza de granado con solidez al lavado de grado 4.",
			],
		},
		{
			company: "Escola d'Oficis de Llevant",
			position: "Profesora Asociada de Diseño Textil",
			location: "Manacor",
			period: "02/2022 – Actualidad",
			bullets: [
				"Técnicas de tintura y diseño de superficie para 60 alumnos por cuatrimestre.",
				"Dirijo un estudio de dos años sobre 120 motivos antiguos de tela de lenguas (60.000 €).",
			],
		},
		{
			company: "Estudi Cinc Carrerons",
			position: "Diseñadora Textil",
			location: "Barcelona",
			period: "08/2016 – 05/2021",
			bullets: ["Estampados y tejidos para once colecciones en 45 tiendas."],
		},
	],
	projects: [
		{
			name: "Archivo de Motivos de Tela de Lenguas",
			period: "2024 – 2025",
			description: "340 piezas de familias fotografiadas y catalogadas; 18.000 visitas al archivo abierto en línea.",
		},
		{
			name: "Colores de Tierra, exposición individual",
			period: "2023",
			description: "20 obras teñidas con plantas en la Galeria Trespol; 12 vendidas.",
		},
	],
	education: [
		{
			school: "Universitat Politècnica de València",
			degree: "Máster",
			area: "Ingeniería Textil",
			location: "Alcoy",
			period: "2014 – 2016",
			description: "TFM: Solidez del color de la rubia sobre algodón y seda.",
		},
		{
			school: "Escola d'Art i Superior de Disseny de les Illes Balears",
			degree: "Título Superior",
			area: "Diseño de Moda",
			grade: "Nota media: 8,7",
			location: "Palma",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Diseño textil",
			keywords: ["Tejido a mano", "Desarrollo de motivos", "Diseño de superficie"],
		},
		{
			name: "Color",
			keywords: ["Tintes vegetales", "Glasto", "Pruebas de solidez"],
		},
		{
			name: "Investigación",
			keywords: ["Documentación de campo", "Entrevistas", "Archivo"],
		},
		{
			name: "Herramientas",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Oro, Artesanía Textil",
			awarder: "Premis Artesania Teixit de Ponent",
			date: "2025",
		},
		{
			title: "Mejor Diseñadora Joven",
			awarder: "Semana del Tejido Mediterráneo",
			date: "2022",
		},
	],
	languages: [
		{
			language: "Catalán",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Japonés",
			fluency: "A2",
			level: 2,
		},
	],
	interests: [
		{
			name: "Bordado",
		},
		{
			name: "Guitarra",
		},
		{
			name: "Huerto de plantas tintóreas",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
