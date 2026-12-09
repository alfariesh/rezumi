import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in Barcelona. */
export const ivory: Persona = {
	name: "Núria Puig Soler",
	headline: "Diseñadora de Producto Sénior · Sistemas de Diseño",
	email: "nuria.puig@example.com",
	phone: "+34 640 555 183",
	location: "Barcelona",
	website: {
		url: "https://example.com",
		label: "nuriapuig.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nuria-puig-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/nuria-puig-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Diseñadora de producto con diez años de experiencia en apps de salud y movilidad.** Construyo sistemas de diseño que permiten a los equipos lanzar interfaces coherentes más rápido, y apoyo los grandes cambios en entrevistas, tests de usabilidad y datos tras el lanzamiento.",
	experience: [
		{
			company: "Consulta Bolsillo",
			position: "Diseñadora de Producto Sénior, Sistema de Diseño",
			location: "Barcelona",
			period: "03/2022 – Actualidad",
			bullets: [
				"Lidero el sistema de diseño Candil, con 140 componentes para nueve equipos en web, iOS y Android.",
				"Construir una pantalla nueva lleva un 38 % menos y los bugs de UI en QA bajaron a la mitad.",
				"Rediseño de la videoconsulta tras 30 entrevistas; tasa de finalización del 61 % al 79 %.",
			],
		},
		{
			company: "Ruta Compartida",
			position: "Diseñadora de Producto",
			location: "Barcelona",
			period: "07/2019 – 02/2022",
			bullets: [
				"Diseño de la app para 45.000 conductores, con cada versión probada en tres ciudades.",
				"Simplifiqué la recarga de saldo; un 27 % menos de consultas a soporte sobre pagos.",
			],
		},
		{
			company: "Estudi Tres Rombes",
			position: "Diseñadora UI/UX",
			location: "Sabadell",
			period: "08/2016 – 06/2019",
			bullets: ["Webs y apps para más de 20 clientes de retail, banca y educación."],
		},
	],
	projects: [
		{
			name: "Sistema de diseño Candil",
			period: "2022 – 2025",
			description: "Tokens, librería de Figma y componentes React; de dos a nueve equipos en 18 meses.",
		},
		{
			name: "Cita previa para mayores",
			period: "2024",
			description:
				"Estudio de campo con 24 personas de más de 60 años; letra más grande y guía por voz duplicaron las citas.",
		},
	],
	education: [
		{
			school: "Elisava",
			degree: "Grado",
			area: "Diseño",
			grade: "Nota media: 8,5",
			location: "Barcelona",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Diseño",
			keywords: ["Sistemas de diseño", "Diseño de interacción", "Prototipado", "Accesibilidad"],
		},
		{
			name: "Investigación",
			keywords: ["Entrevistas", "Tests de usabilidad", "Estudios de diario"],
		},
		{
			name: "Herramientas",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Oro, Salud Digital",
			awarder: "Premios Diseño Digital Llevant",
			date: "2024",
		},
		{
			title: "Finalista, Diseño Inclusivo",
			awarder: "Foro Acceso Libre",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
