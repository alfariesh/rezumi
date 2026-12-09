import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Badajoz. */
export const pilar: Persona = {
	name: "Antonio Mesa Rangel",
	headline: "Director de Riesgo de Crédito · Banca Regional y Agro",
	email: "antonio.mesa@example.com",
	phone: "+34 675 555 026",
	location: "Badajoz",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/antonio-mesa-riesgos",
			link: "https://example.com",
		},
	],
	summary:
		"**Gestor de riesgo de crédito con catorce años de experiencia en banca regional y cooperativas de crédito.** Respondo del riesgo de una cartera de 3.400 M€, de los scorings y límites a los informes al consejo y al Banco de España. Mi objetivo: hacer crecer la financiación a pymes y agricultores con una morosidad baja.",
	experience: [
		{
			company: "Banco Regional Dehesa",
			position: "Director de Riesgo de Crédito",
			location: "Badajoz",
			period: "06/2021 – Actualidad",
			bullets: [
				"Dirijo a 8 analistas para una cartera de 3.400 M€ en 46 oficinas.",
				"Ratio de dudosos del 2,4 % al 1,1 % en tres años con listas de alerta temprana y límites más estrictos.",
				"Desarrollé el primer scoring de admisión para préstamos personales; respuesta en un día, no cinco.",
			],
		},
		{
			company: "Banca Costa Mercantil",
			position: "Analista de Riesgos Sénior, Banca de Empresas",
			location: "Huelva",
			period: "03/2016 – 05/2021",
			bullets: [
				"Analicé más de 600 operaciones por 700 M€; el comité aprobó el 94 % de mis propuestas.",
				"Reestructuré 180 préstamos en la pandemia; el 86 % volvió a pagar al día al cabo de un año.",
			],
		},
		{
			company: "Cooperativa de Crédito Barros y Olivar",
			position: "Gestor de Empresas",
			location: "Almendralejo",
			period: "08/2012 – 02/2016",
			bullets: ["Cartera de 350 operaciones con agricultores y pequeños negocios; morosidad bajo el 2 % tres años."],
		},
	],
	education: [
		{
			school: "Universidad de Extremadura",
			degree: "MBA",
			area: "Gestión de Riesgos (a tiempo parcial)",
			grade: "Nota media: 8,8",
			location: "Badajoz",
			period: "2022 – 2024",
		},
		{
			school: "Universidad de Sevilla",
			degree: "Grado",
			area: "Administración y Dirección de Empresas",
			grade: "Nota media: 7,4",
			location: "Sevilla",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Professional Risk Manager (PRM)",
			issuer: "PRMIA",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "Análisis de Crédito a Pymes",
			issuer: "Academia Financiera de Mérida",
			date: "2017",
		},
		{
			title: "Modelos de Riesgo de Crédito Basilea III",
			issuer: "Instituto de Riesgo Bancario del Guadiana",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Riesgo de crédito",
			keywords: ["Scoring", "Gestión de límites", "Stress testing", "NIIF 9"],
		},
		{
			name: "Normativa",
			keywords: ["Circulares del Banco de España", "Basilea III", "Ley de Crédito Inmobiliario"],
		},
		{
			name: "Herramientas",
			keywords: ["SQL", "Python", "SAS", "Excel"],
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
			language: "Portugués",
			fluency: "B2",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
