import type { Persona } from "../persona";

/** Atlas: a UX researcher at a farm marketplace in Valencia. */
export const atlas: Persona = {
	name: "Clara Benlloch Ferrer",
	headline: "UX Researcher Sénior · Diseño de Producto",
	email: "clara.benlloch@example.com",
	phone: "+34 633 555 118",
	location: "Valencia",
	website: {
		url: "https://example.com",
		label: "clarabenlloch.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/clara-benlloch-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/clara-benlloch-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**Investigadora UX y diseñadora de producto con ocho años de experiencia en apps de consumo y agroalimentarias.** Diseño estudios que responden preguntas de producto, los llevo al campo con agricultores, compradores y repartidores, y los convierto en flujos que el equipo construye ese mismo trimestre.",
	experience: [
		{
			company: "Cosecha Directa",
			position: "UX Researcher Sénior",
			location: "Valencia",
			period: "05/2022 – Actualidad",
			bullets: [
				"Investigación para la app de agricultores y compradores (450.000 usuarios al mes); más de 60 entrevistas y tests al año.",
				"Rediseño de la oferta en el campo con voz y foto; un 38 % más de ofertas completas.",
				"Archivo de 300 hallazgos, hoy punto de partida de cada brief de producto.",
			],
		},
		{
			company: "Estudio Mocadoret",
			position: "Diseñadora de Producto",
			location: "Valencia",
			period: "02/2019 – 04/2022",
			bullets: [
				"Diseño de productos web y app para 14 clientes de retail, salud y educación.",
				"Sistema de diseño en Figma; primer prototipo en ocho días en lugar de tres semanas.",
			],
		},
		{
			company: "Tostadero La Alquería",
			position: "Diseñadora UI/UX",
			location: "Castellón de la Plana",
			period: "08/2017 – 01/2019",
			bullets: [
				"App de pedidos para 40 cafeterías; los pedidos por app llegaron al 30 % de las ventas.",
				"Primeros tests de usabilidad de la empresa con 20 baristas y clientes habituales.",
			],
		},
	],
	projects: [
		{
			name: "Estudio de seguridad de repartidores",
			period: "2023",
			description: "Estudio de diario de cuatro semanas con 24 repartidores; base del aviso de descanso actual.",
		},
		{
			name: "Comparador de precios de mercado",
			period: "2021",
			description: "Caso propio: comparador de precios para puestos, probado en tres mercados de Valencia.",
		},
	],
	education: [
		{
			school: "Universitat Politècnica de València",
			degree: "Grado",
			area: "Diseño y Tecnologías Creativas",
			grade: "Nota media: 8,1",
			location: "Valencia",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Investigación",
			keywords: ["Entrevistas", "Tests de usabilidad", "Estudios de diario", "Encuestas"],
		},
		{
			name: "Diseño",
			keywords: ["Diseño de interacción", "Prototipado", "Sistemas de diseño"],
		},
		{
			name: "Herramientas",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
		},
	],
	languages: [
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Valenciano",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglés",
			fluency: "C1",
			level: 4,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
