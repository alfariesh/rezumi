import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Valladolid. */
export const lintasan: Persona = {
	name: "Elena Cuesta Herrero",
	headline: "Analista de Datos Júnior · Graduada en Estadística",
	email: "elena.cuesta@example.com",
	phone: "+34 690 555 035",
	location: "Valladolid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/elena-cuesta-stats",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/elena-cuesta-stats",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduada en Estadística y analista de datos júnior con dos años de experiencia** en reparto a domicilio, seguros y estudios de encuesta. Escribo SQL ordenado, construyo cuadros de mando que se usan cada semana y compruebo cada cifra antes de que llegue a una diapositiva.",
	experience: [
		{
			company: "Huerta Exprés",
			position: "Analista de Datos Júnior",
			location: "Valladolid (híbrido)",
			period: "06/2025 – Actualidad",
			bullets: [
				"Cuadro de mando diario de roturas de stock en 62 almacenes; un 11 % menos de ventas perdidas en dos trimestres.",
				"Evalué 14 tests A/B de promociones y paré dos campañas que perdían 24.000 € al mes.",
			],
		},
		{
			company: "Mutua Jilguero Seguros",
			position: "Analista de Datos a media jornada",
			location: "Madrid",
			period: "07/2024 – 12/2024",
			bullets: ["Limpié 300.000 registros de siniestros y marqué 1.900 posibles duplicados para revisión."],
		},
		{
			company: "Laboratorio de Encuestas del Pisuerga",
			position: "Becaria de Investigación Social",
			location: "Palencia",
			period: "11/2023 – 02/2024",
			bullets: ["Ponderación y análisis en R de una encuesta a 1.200 hogares para un informe de movilidad."],
		},
	],
	education: [
		{
			school: "Universidad de Valladolid",
			degree: "Grado",
			area: "Estadística",
			grade: "Nota media: 8,4",
			location: "Valladolid",
			period: "2021 – 2025",
		},
	],
	projects: [
		{
			name: "Calidad del aire en Valladolid",
			period: "2025",
			description: "App en Python y Streamlit con datos abiertos de estaciones; previsión de PM2,5 para mañana.",
		},
		{
			name: "Precios en el mercado de abastos",
			period: "2024",
			description: "Cuadro de mando en Tableau con precios de verdura, fruta y huevos en 35 mercados; 3.000 visitas.",
		},
	],
	skills: [
		{
			name: "Datos",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Estadística",
			keywords: ["Regresión", "Tests A/B", "Ponderación"],
		},
		{
			name: "Visualización",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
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
			fluency: "B2",
			level: 4,
		},
		{
			language: "Coreano",
			fluency: "A2",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
