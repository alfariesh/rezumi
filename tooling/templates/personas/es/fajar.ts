import type { Persona } from "../persona";

/** Fajar: a communication graduate in Seville. */
export const fajar: Persona = {
	name: "Laura Montes Gil",
	headline: "Graduada en Publicidad y RR. PP. · PR y Contenidos",
	email: "laura.montes@example.com",
	phone: "+34 610 555 042",
	location: "Sevilla",
	website: {
		url: "https://example.com",
		label: "lauramontes.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/laura-montes-pr",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduada en Publicidad y Relaciones Públicas que busca su primer puesto en PR o contenidos.** En prácticas y a media jornada he escrito notas de prensa que sí se publicaron, he montado calendarios de contenido y he analizado datos. Cuatro años en medios universitarios me han dado rapidez con plazos, entrevistas y vídeo corto.",
	education: [
		{
			school: "Universidad de Sevilla",
			degree: "Grado",
			area: "Publicidad y Relaciones Públicas",
			grade: "Nota media: 8,2",
			location: "Sevilla",
			period: "2022 – 2026",
			description:
				"TFG: Cómo responden los ayuntamientos a las quejas en Instagram, análisis de contenido de 2.400 comentarios.",
		},
	],
	experience: [
		{
			company: "Agencia Hierbabuena",
			position: "PR y Contenidos a media jornada",
			location: "Sevilla (híbrido)",
			period: "10/2025 – 03/2026",
			bullets: [
				"18 notas de prensa para cuatro clientes de gastronomía y turismo; 12 publicadas en medios locales y nacionales.",
				"Dossier de prensa semanal con más de 300 noticias.",
				"Apoyo en la organización de una presentación de producto con 120 invitados y 35 medios.",
			],
		},
		{
			company: "Rutas Verdes de la Sierra",
			position: "Becaria de Redes Sociales",
			location: "Sevilla",
			period: "06/2025 – 08/2025",
			bullets: [
				"Calendario de contenido de tres meses para Instagram y TikTok; de 8.000 a 21.000 seguidores.",
				"Edición de 30 vídeos cortos; un clip sobre una cascada llegó a 1,2 millones de visualizaciones.",
			],
		},
	],
	volunteer: [
		{
			organization: "Periódico universitario La Pasarela",
			location: "Sevilla",
			period: "2023 – 2026",
			description:
				"Directora (2025): coordiné a 24 redactores, publicamos 140 artículos y la web creció a 45.000 lectores al mes.",
		},
		{
			organization: "Radio Estudiantil Azud",
			location: "Sevilla",
			period: "2022 – 2024",
			description: "Presenté y produje un magacín semanal: 52 programas, 9.000 descargas en pódcast.",
		},
	],
	skills: [
		{
			name: "PR",
			keywords: ["Notas de prensa", "Seguimiento de medios", "Eventos"],
		},
		{
			name: "Contenidos",
			keywords: ["Redacción", "Vídeo corto", "Calendario de contenido"],
		},
		{
			name: "Herramientas",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2026",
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
			language: "Italiano",
			fluency: "B1",
			level: 3,
		},
	],
	interests: [
		{
			name: "Pódcast",
		},
		{
			name: "Fotografía callejera",
		},
		{
			name: "Repostería",
		},
	],
	titles: {
		volunteer: "Medios universitarios",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
