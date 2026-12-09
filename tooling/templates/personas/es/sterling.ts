import type { Persona } from "../persona";

/** Sterling: a corporate finance director in Madrid. */
export const sterling: Persona = {
	name: "Ignacio Barrena Soto",
	headline: "Director · Finanzas Corporativas",
	email: "ignacio.barrena@example.com",
	phone: "+34 636 555 143",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ignacio-barrena-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Asesor de finanzas corporativas con 12 años de experiencia en M&A y mercado de capitales** para empresas de infraestructuras, energía y gran consumo en España y Portugal. 19 operaciones cerradas por 3.700 M€.",
	experience: [
		{
			company: "Monteabril Capital",
			position: "Director, Finanzas Corporativas",
			location: "Madrid",
			period: "04/2021 – Actualidad",
			bullets: [
				"Dirigí la compra de una cementera por 480 M€ por parte de un grupo constructor portugués, siete meses hasta la firma.",
				"Coordiné una ampliación de capital de 160 M€ de una utility cotizada, sobresuscrita 1,6 veces.",
				"Estructuré el primer bono verde de la firma: 260 M€ para un promotor fotovoltaico.",
				"Dirijo a cuatro asociados y analistas; plantillas de modelos para todo el equipo.",
			],
		},
		{
			company: "Monteabril Capital",
			position: "Asociado, Fusiones y Adquisiciones",
			location: "Madrid",
			period: "01/2018 – 03/2021",
			bullets: [
				"Ejecuté nueve mandatos de compra y venta por 1.500 M€, sobre todo salud, logística y alimentación.",
				"Gestioné data rooms y procesos de subasta con hasta 30 interesados.",
				"Modelos de valoración para más de 40 pitches; seis acabaron en mandato.",
			],
		},
		{
			company: "Ribera Firme Advisory",
			position: "Analista, Transaction Services",
			location: "Madrid",
			period: "08/2012 – 07/2016",
			bullets: ["Due diligence financiera e informes de valoración para 25 operaciones."],
		},
	],
	education: [
		{
			school: "Universidad Pontificia Comillas (ICADE)",
			degree: "Máster",
			area: "Finanzas",
			grade: "Nota media: 8,9",
			location: "Madrid",
			period: "2016 – 2017",
		},
		{
			school: "Universidad de Navarra",
			degree: "Grado",
			area: "Administración y Dirección de Empresas",
			grade: "Nota media: 7,8",
			location: "Pamplona",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified Valuation Analyst",
			issuer: "Instituto de Valoración Empresarial del Duero",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Operaciones",
			keywords: ["M&A", "Equity", "Financiación con deuda", "Bonos verdes"],
		},
		{
			name: "Análisis",
			keywords: ["Modelización financiera", "DCF y LBO", "Valoración"],
		},
		{
			name: "Herramientas",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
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
			fluency: "C2",
			level: 0,
		},
		{
			language: "Portugués",
			fluency: "B2",
			level: 0,
		},
	],
	interests: [
		{
			name: "Maratón",
		},
		{
			name: "Ajedrez",
		},
		{
			name: "Mentoría de estudiantes",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
