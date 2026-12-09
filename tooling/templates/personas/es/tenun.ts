import type { Persona } from "../persona";

/** Tenun: a town planner for an invented town near Seville. */
export const tenun: Persona = {
	photo: "es-tenun.webp",
	name: "Carmen Roldán Vega",
	headline: "Urbanista · Infraestructuras y Usos del Suelo",
	email: "carmen.roldan@example.com",
	phone: "+34 656 555 016",
	location: "Sevilla",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/carmen-roldan-urbanismo",
			link: "https://example.com",
		},
	],
	summary:
		"**Urbanista con ocho años en administración local**, conecto los datos geoespaciales con el presupuesto de infraestructuras.",
	experience: [
		{
			company: "Ayuntamiento de Almenara del Campo",
			position: "Jefa de la Unidad de Infraestructuras",
			location: "Almenara del Campo",
			period: "04/2022 – Actualidad",
			bullets: [
				"Coordino el capítulo de infraestructuras del PGOU 2040 con nueve áreas municipales.",
				"Visor SIG de 1.850 obras de viario, saneamiento y agua, usado en las sesiones de presupuesto desde 2023.",
				"Obras prioritarias con financiación del 54 % al 81 % en dos presupuestos.",
			],
		},
		{
			company: "Ayuntamiento de Almenara del Campo",
			position: "Técnica de Urbanismo",
			location: "Almenara del Campo",
			period: "03/2018 – 03/2022",
			bullets: ["Talleres vecinales en 12 barrios con unos 3.000 participantes al año."],
		},
		{
			company: "Gabinete Plano y Traza",
			position: "Urbanista Júnior",
			location: "Sevilla",
			period: "09/2010 – 02/2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universidad de Sevilla",
			degree: "Máster",
			area: "Urbanismo y Ordenación del Territorio (a tiempo parcial)",
			grade: "Nota media: 9,0",
			location: "Sevilla",
			period: "2019 – 2021",
		},
		{
			school: "Universidad de Granada",
			degree: "Grado",
			area: "Geografía y Gestión del Territorio",
			grade: "Nota media: 7,9",
			location: "Granada",
			period: "2006 – 2010",
		},
	],
	certifications: [
		{
			title: "Miembro titular",
			issuer: "Asociación Española de Técnicos Urbanistas",
			date: "2022",
		},
		{
			title: "Facilitación de la Participación Ciudadana",
			issuer: "Escuela de Gobierno Local del Sur",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Mención a la Excelencia en el Servicio",
			awarder: "Ayuntamiento de Almenara del Campo",
			date: "2024",
		},
		{
			title: "2.º puesto, Innovación Pública",
			awarder: "Red de Municipios del Bajo Guadalquivir",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Planeamiento",
			keywords: ["PGOU", "Licencias", "Evaluación ambiental"],
		},
		{
			name: "Geoespacial",
			keywords: ["QGIS", "ArcGIS", "Cartografía de usos"],
		},
		{
			name: "Datos y presupuesto",
			keywords: ["Excel", "Plan de inversiones", "Indicadores"],
		},
	],
	languages: [
		{
			language: "Español",
			fluency: "Nativo",
			level: 0,
		},
		{
			language: "Inglés",
			fluency: "C1",
			level: 0,
		},
		{
			language: "Portugués",
			fluency: "B1",
			level: 0,
		},
	],
	titles: {
		certifications: "Formación y Acreditaciones",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
