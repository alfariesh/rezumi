import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in Madrid. */
export const horizon: Persona = {
	photo: "es-horizon.webp",
	name: "Diego Montalbán Ríos",
	headline: "Head of Data Analytics · E-commerce",
	email: "diego.montalban@example.com",
	phone: "+34 630 555 120",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/diego-montalban-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/diego-montalban-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Responsable de analítica con doce años de experiencia en banca, logística y e-commerce.** Formo equipos que responden preguntas de negocio: qué promoción compensa, hacia dónde se mueve la demanda y qué impacto real tiene un cambio. Hoy, para un marketplace con 9 millones de compradores al mes.",
	experience: [
		{
			company: "Tenderete",
			position: "Head of Data Analytics",
			location: "Madrid",
			period: "04/2022 – Actualidad",
			bullets: [
				"Dirijo a 24 analistas e ingenieros de analítica; equipo crecido desde nueve personas en 2022.",
				"Métricas unificadas con dbt y BigQuery para 1.800 usuarios semanales; coste de consultas un 46 % menor.",
				"Plataforma de experimentación con 220 tests al año; 21 M€ de ingresos adicionales en 2025.",
			],
		},
		{
			company: "Tenderete",
			position: "Team Lead de Analítica, Marketplace",
			location: "Madrid",
			period: "01/2020 – 03/2022",
			bullets: [
				"Previsión de ventas por vendedor; las roturas de stock bajaron un 23 %.",
				"Modelo de ROI de promociones que gobierna 6 M€ por trimestre.",
			],
		},
		{
			company: "Paquetería Vencejo",
			position: "Analista de Datos Sénior",
			location: "Getafe",
			period: "06/2016 – 12/2019",
			bullets: [
				"Modelo de plazos de entrega para 140 delegaciones; un 18 % menos de retrasos.",
				"Automaticé 35 informes semanales y ahorré 60 horas de trabajo a la semana.",
			],
		},
		{
			company: "Banco Almez",
			position: "Analista de Datos, Riesgo de Crédito",
			location: "Madrid",
			period: "08/2013 – 05/2016",
			bullets: ["Modelo de alerta temprana para 1,2 millones de tarjetas; la morosidad bajó 0,8 puntos."],
		},
	],
	projects: [
		{
			name: "Cupones dirigidos",
			period: "2024",
			description:
				"Modelo de uplift para quien no compra sin cupón; mismos ingresos con un 28 % menos de presupuesto promocional.",
		},
		{
			name: "Academia de Analítica",
			period: "2023 – 2025",
			description: "Curso interno de SQL y cuadros de mando; 420 empleados formados.",
		},
	],
	education: [
		{
			school: "Universidad Carlos III de Madrid",
			degree: "Grado",
			area: "Economía, itinerario de Estadística",
			grade: "Nota media: 8,1",
			location: "Getafe",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analítica",
			keywords: ["Experimentación", "Inferencia causal", "Previsión", "Segmentación"],
		},
		{
			name: "Ciencia de datos",
			keywords: ["Modelos de uplift", "Series temporales", "Scoring de crédito"],
		},
		{
			name: "Liderazgo",
			keywords: ["Contratación", "OKR", "Mentoría", "Stakeholders"],
		},
		{
			name: "Herramientas",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Liderazgo basado en datos",
			issuer: "Escuela de Dirección Los Arcos",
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
			fluency: "C1",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
