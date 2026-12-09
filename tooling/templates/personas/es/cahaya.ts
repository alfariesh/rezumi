import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in Madrid. */
export const cahaya: Persona = {
	name: "Javier Ortega Lucena",
	headline: "Arquitecto Cloud · Plataforma de Datos y BI",
	email: "javier.ortega@example.com",
	phone: "+34 666 555 143",
	location: "Madrid",
	profiles: [
		{
			network: "LinkedIn",
			username: "javier-ortega-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "javier-ortega-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Arquitecto cloud y de datos que lleva sistemas financieros regulados a la nube sin sustos en auditoría.** Trece años en banca y seguros, los cuatro últimos al frente de la plataforma de datos y BI de cuatro aseguradoras. Diseño primero coste, seguridad y cumplimiento, y después datos en los que confían 2.000 usuarios.",
	experience: [
		{
			company: "Grupo Asegurador Encinar",
			position: "Responsable de Plataforma de Datos y BI",
			location: "Madrid",
			period: "03/2022 – Actualidad",
			bullets: [
				"Dirijo a 16 ingenieros de datos y desarrolladores BI para cuatro aseguradoras con 3,2 millones de asegurados.",
				"Migración de 140 TB de Oracle y Teradata a un lakehouse en Azure; coste de infraestructura un 38 % menor.",
				"Sustituí 900 informes Excel por 60 cuadros de mando Power BI validados; cierre mensual en cuatro días, no nueve.",
			],
		},
		{
			company: "Grupo Asegurador Encinar",
			position: "Arquitecto Cloud",
			location: "Madrid",
			period: "01/2019 – 02/2022",
			bullets: [
				"Diseño de landing zones en Azure y AWS; inspección de la DGSFP e ISO 27001 sin hallazgos graves.",
				"Migré 41 aplicaciones de siniestros y pólizas; 99,95 % de disponibilidad desde entonces.",
				"Implanté FinOps y ahorré 1,9 M€ en coste cloud en dos años.",
			],
		},
		{
			company: "Banco Alhóndiga",
			position: "Desarrollador BI Sénior",
			location: "Alcobendas",
			period: "07/2013 – 12/2018",
			bullets: [
				"Primer data warehouse del banco para 1,8 millones de clientes particulares y 120 informes.",
				"Automaticé los informes regulatorios mensuales; preparación en un día, no seis.",
			],
		},
	],
	education: [
		{
			school: "Universidad Politécnica de Madrid",
			degree: "Máster",
			area: "Ingeniería Informática",
			grade: "Nota media: 8,3",
			location: "Madrid",
			period: "2015 – 2017",
		},
		{
			school: "Universidad Carlos III de Madrid",
			degree: "Grado",
			area: "Ingeniería Informática",
			grade: "Nota media: 7,6",
			location: "Leganés",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Cloud",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Plataforma de datos",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Modelado de datos"],
		},
		{
			name: "Gobierno",
			keywords: ["Gobierno del dato", "ISO 27001", "DORA", "FinOps"],
		},
	],
	certifications: [
		{
			title: "Azure Solutions Architect Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "Databricks Certified Data Engineer Professional",
			issuer: "Databricks",
			date: "2024",
		},
		{
			title: "TOGAF Enterprise Architecture Foundation",
			issuer: "The Open Group",
			date: "2020",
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
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
