import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for minority languages in Donostia-San Sebastián. */
export const tepi: Persona = {
	name: "Mikel Etxeberria Urrutia",
	headline: "Investigador en Machine Learning · Lenguas Minoritarias",
	email: "mikel.etxeberria@example.com",
	phone: "+34 666 555 039",
	location: "Donostia-San Sebastián",
	website: {
		url: "https://example.com",
		label: "mikeletxeberria.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/mikel-etxeberria-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5558-4410",
			link: "https://example.com",
		},
	],
	summary:
		"**Investigador en modelos de lenguaje que también entienden euskera, asturiano, aragonés y otras lenguas pequeñas de Europa.** Nueve años en investigación y producción de PLN, de la traducción automática al reconocimiento del habla. Mis modelos responden 4 millones de peticiones al día y mis datasets abiertos los usan más de 30 grupos.",
	experience: [
		{
			company: "Laboratorio IA Ipurtargi",
			position: "Investigador Sénior, PLN",
			location: "Donostia-San Sebastián",
			period: "01/2023 – Actualidad",
			bullets: [
				"Equipo de cinco personas para un modelo de 7.000 millones de parámetros en 12 lenguas minoritarias; 9 puntos sobre modelos abiertos similares.",
				"Publiqué el benchmark PirineoEval con 40 tareas, usado por 30 universidades y laboratorios.",
			],
		},
		{
			company: "Tecnologías del Habla Ahotsa",
			position: "Científico Aplicado, Habla",
			location: "Bilbao",
			period: "03/2020 – 12/2022",
			bullets: [
				"Reconocimiento del habla para asturiano y aragonés; tasa de error por palabra del 31 % al 14 %.",
				"Recogí 6.000 horas de grabaciones de 1.900 hablantes remunerados.",
			],
		},
		{
			company: "Universidad del País Vasco",
			position: "Investigador Asistente, Lingüística Computacional",
			location: "Donostia-San Sebastián",
			period: "09/2017 – 02/2020",
			bullets: ["Corpus paralelo abierto euskera–castellano con 2 millones de frases."],
		},
	],
	publications: [
		{
			title: "PirineoEval: a benchmark for language models in twelve minority languages",
			publisher: "Conferencia de Lenguas Pequeñas de Europa 2025",
			date: "2025",
			description: "Autor principal, con S. Arregi, N. López y M. Tena",
		},
		{
			title: "Tokens baratos, modelos justos: vocabularios para el euskera",
			publisher: "Revista de Lenguas Minoritarias y Tecnología 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Asturian and Aragonese",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "Universidad del País Vasco",
			degree: "Máster",
			area: "Análisis y Procesamiento del Lenguaje",
			grade: "Nota media: 9,3",
			location: "Donostia-San Sebastián",
			period: "2015 – 2017",
		},
		{
			school: "Universidad del País Vasco",
			degree: "Grado",
			area: "Ingeniería Informática",
			grade: "Nota media: 8,5",
			location: "Donostia-San Sebastián",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Investigación",
			keywords: ["Modelos de lenguaje", "Traducción automática", "Reconocimiento del habla", "Evaluación"],
		},
		{
			name: "Técnicas",
			keywords: ["Destilación", "Pipelines de datos", "MLOps"],
		},
		{
			name: "Herramientas",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Conferencia de Lenguas Pequeñas de Europa",
			date: "2025",
		},
		{
			title: "Ayuda a Investigador Joven",
			awarder: "Fundación Diversidad Lingüística Pirenaica · 60.000 €",
			date: "2024",
		},
		{
			title: "Beca de Máster",
			awarder: "Fondo de Estudios Txingudi",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Euskera",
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
		{
			language: "Gallego",
			fluency: "B1",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
