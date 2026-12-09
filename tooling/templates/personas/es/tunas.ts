import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Granada. */
export const tunas: Persona = {
	photo: "es-tunas.webp",
	name: "Lucía Ferrándiz Molina",
	headline: "Graduada en Informática · Analista de Datos",
	email: "lucia.ferrandiz@example.com",
	phone: "+34 686 555 144",
	location: "Granada",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lucia-ferrandiz-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/lucia-ferrandiz-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Recién graduada en Ingeniería Informática que busca su primer puesto como analista de datos o de negocio.** En prácticas y a media jornada aprendí a limpiar datos desordenados, a construir cuadros de mando que de verdad se usan y a explicar las cifras con sencillez. Domino SQL, Python y Power BI.",
	education: [
		{
			school: "Universidad de Granada",
			degree: "Grado",
			area: "Ingeniería Informática (Sistemas de Información)",
			grade: "Nota media: 8,5",
			location: "Granada",
			period: "2022 – 2026",
			description:
				"TFG: Previsión de ventas semanales de 1.200 productos de supermercado con gradient boosting, un 14 % más precisa que la media móvil.",
		},
	],
	experience: [
		{
			company: "Cesta Nazarí",
			position: "Analista de Datos a media jornada",
			location: "Granada (híbrido)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Cuadro de mando en Power BI del rendimiento de 3.400 vendedores, usado cada semana por compras.",
				"Una comprobación en SQL destapó pedidos duplicados por 9.000 € en un trimestre.",
				"Presento el análisis mensual; dos propuestas entraron en la planificación de promociones.",
			],
		},
		{
			company: "Transportes Vega de Motril",
			position: "Analista de Negocio en prácticas",
			location: "Motril",
			period: "07/2025 – 09/2025",
			bullets: [
				"Mapeé el proceso de devoluciones con 12 entrevistas en almacén; tiempo de proceso un 20 % menor.",
				"Redacté los requisitos del formulario de devoluciones que IT hizo en el sprint siguiente.",
			],
		},
	],
	projects: [
		{
			name: "Cuadro de mando para bares de barrio",
			period: "2025",
			description: "Cuadro de mando en Google Sheets y Looker Studio para 15 bares de tapas de un barrio.",
		},
		{
			name: "Análisis de autobuses urbanos",
			period: "2024",
			description:
				"Análisis en Python de 2 millones de viajes en datos abiertos; 2.º puesto de 48 equipos en un concurso universitario.",
		},
	],
	volunteer: [
		{
			organization: "Club de Datos de la ETSIIT",
			location: "Granada",
			period: "2023 – 2024",
			description:
				"Coordiné el área de datos: encuesta a 900 estudiantes y curso gratuito de SQL para 120 alumnos de primero.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Datos",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualización",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Análisis",
			keywords: ["Mapeo de procesos", "Previsión", "Tests A/B"],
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
			language: "Francés",
			fluency: "B2",
			level: 4,
		},
	],
	titles: {
		volunteer: "Participación",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
