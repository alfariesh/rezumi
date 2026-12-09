import type { Persona } from "../persona";

/** Awan: a social media and community manager in Santa Cruz de Tenerife. */
export const awan: Persona = {
	name: "Andrea Hernández Perdomo",
	headline: "Social Media y Community Manager",
	email: "andrea.hernandez@example.com",
	phone: "+34 644 555 037",
	location: "Santa Cruz de Tenerife",
	details: [
		{
			icon: "instagram",
			text: "@andrea.hperdomo.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/andrea-hperdomo",
			link: "https://example.com",
		},
	],
	summary:
		"**Social media y community manager con tres años de experiencia en marcas de estilo de vida.** Planifico contenido que la gente guarda y comparte, cuido la comunidad que hay detrás, del grupo de chat al encuentro mensual, y leo los datos para saber qué funciona. En Lava Calzado he creado una comunidad de 38.000 miembros.",
	experience: [
		{
			company: "Lava Calzado",
			position: "Social Media y Community Manager",
			location: "Santa Cruz de Tenerife",
			period: "02/2025 – Actualidad",
			bullets: [
				"Instagram, TikTok y comunidad de una marca de calzado y bolsos; de 64.000 a 210.000 seguidores en 18 meses.",
				"Fundé el Club Suela: 38.000 miembros que repiten compra 2,4 veces más.",
				"120 microcreadores al año con un presupuesto fijo de 160.000 €; coste por venta un 41 % menor.",
			],
		},
		{
			company: "Alojamientos Playa Tranquila",
			position: "Social Media Manager",
			location: "Puerto de la Cruz",
			period: "09/2023 – 01/2025",
			bullets: [
				"Contenido para cuatro hoteles boutique; reservas directas por Instagram del 6 % al 15 %.",
				"Tiempo de respuesta a mensajes de tres horas a 20 minutos.",
			],
		},
		{
			company: "Historias de Anaga",
			position: "Becaria de Contenidos",
			location: "La Laguna",
			period: "02/2023 – 07/2023",
			bullets: ["Guion y edición de 90 vídeos cortos sobre cocina canaria; una serie superó los 2 millones de vistas."],
		},
	],
	education: [
		{
			school: "Universidad de La Laguna",
			degree: "Grado",
			area: "Periodismo",
			grade: "Nota media: 8,0",
			location: "San Cristóbal de La Laguna",
			period: "2019 – 2023",
		},
	],
	projects: [
		{
			name: "Paseos Lentos por Santa Cruz",
			period: "2025 – Actualidad",
			description: "Rutas mensuales para socios del club; 1.600 participantes hasta hoy.",
		},
		{
			name: "Campaña de fotos #SalDeCasa",
			period: "2025",
			description: "4.300 publicaciones de clientes; las mejores forman el catálogo anual.",
		},
	],
	skills: [
		{
			name: "Redes sociales",
			keywords: ["Planificación de contenido", "Vídeo corto", "Copywriting"],
		},
		{
			name: "Comunidad",
			keywords: ["Creación", "Eventos", "Colaboración con creadores"],
		},
		{
			name: "Analítica",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
		},
	],
	languages: [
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
		{
			language: "Alemán",
			fluency: "B1",
			level: 3,
		},
	],
	interests: [
		{
			name: "Fotografía analógica",
		},
		{
			name: "Buceo",
		},
	],
	certifications: [
		{
			title: "Meta Certified Community Manager",
			issuer: "Meta",
			date: "2024",
		},
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2023",
		},
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
