import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local government finance in Madrid. */
export const bingkai: Persona = {
	name: "Dra. Rocío Gallardo Méndez",
	headline: "Investigadora Sénior · Financiación Local",
	email: "rocio.gallardo@example.com",
	phone: "+34 655 555 027",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/rocio-gallardo-policy",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5556-2918",
			link: "https://example.com",
		},
	],
	summary:
		"**Politóloga con once años de investigación sobre financiación municipal, planes provinciales y servicios públicos en el medio rural.** Diseño estudios de campo, presento resultados a ministerios, diputaciones y ayuntamientos, y enseño análisis de políticas públicas.",
	experience: [
		{
			company: "Centro Alcabala de Estudios Locales",
			position: "Investigadora Sénior",
			location: "Madrid",
			period: "03/2021 – Actualidad",
			bullets: [
				"Dirijo el programa de financiación local: 6 investigadores, 5 M€ externos, 11 estudios desde 2021.",
				"Encuesta a 1.200 municipios sobre el uso de planes provinciales; citada en el reparto autonómico de 2024.",
			],
		},
		{
			company: "Universidad Rey Juan Carlos",
			position: "Profesora Asociada, Ciencia Política",
			location: "Móstoles",
			period: "02/2022 – Actualidad",
			bullets: ["Análisis de políticas y métodos de investigación para 90 alumnos por cuatrimestre; 14 TFG dirigidos."],
		},
		{
			company: "Proyecto Concejo Abierto Rural",
			position: "Investigadora Asistente",
			location: "Soria",
			period: "07/2015 – 07/2019",
			bullets: ["Encuestas a hogares en 60 pueblos de Soria y Teruel; formación de 40 encuestadores."],
		},
	],
	education: [
		{
			school: "Universidad Complutense de Madrid",
			degree: "Doctorado",
			area: "Ciencia Política y de la Administración",
			location: "Madrid",
			period: "2017 – 2021",
		},
		{
			school: "Universidad Autónoma de Madrid",
			degree: "Máster",
			area: "Gobierno y Administración Pública",
			grade: "Nota media: 9,1",
			location: "Madrid",
			period: "2012 – 2014",
		},
	],
	publications: [
		{
			title: "¿Quién recibe los planes provinciales? Evidencia de 1.200 municipios",
			publisher: "Cuadernos de Finanzas Municipales 8(2)",
			date: "2025",
			description: "Con M. Ibarra y P. Soler",
		},
		{
			title: "Reparto por resultados y calidad de los servicios públicos",
			publisher: "Revista de Política Provincial 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Proyecto de investigación, 750.000 €",
			awarder: "Fondo Comarcas Abiertas",
			date: "2023",
		},
		{
			title: "Mejor Comunicación, Política Local",
			awarder: "Congreso Ciudad y Campo",
			date: "2024",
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
			fluency: "C2",
			level: 5,
		},
		{
			language: "Portugués",
			fluency: "B2",
			level: 4,
		},
	],
	titles: {
		awards: "Premios y Financiación",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
