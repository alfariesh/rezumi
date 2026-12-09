import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Bilbao. */
export const cobalt: Persona = {
	name: "Itziar Goikoetxea Larrañaga",
	headline: "Directora Fiscal · Inspecciones y Cumplimiento",
	email: "itziar.goikoetxea@example.com",
	phone: "+34 699 555 033",
	location: "Bilbao",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/itziar-goikoetxea-tax",
			link: "https://example.com",
		},
	],
	summary:
		"**Asesora fiscal con 14 años de experiencia en inspecciones y cumplimiento tributario** para grupos de energía y recursos, hoy directora fiscal de un grupo energético que factura 6.800 M€. Garantizo declaraciones limpias para 23 sociedades y una visión clara del riesgo fiscal para el consejo.",
	experience: [
		{
			company: "Grupo Energético Arrigorri",
			position: "Directora Fiscal",
			location: "Bilbao",
			period: "01/2021 – Actualidad",
			bullets: [
				"16 personas en Sociedades, IVA y retenciones; cuatro años sin una declaración fuera de plazo.",
				"Llevé 9 inspecciones y 4 recursos; las regularizaciones bajaron en 95 M€ (71 %).",
			],
		},
		{
			company: "Grupo Energético Arrigorri",
			position: "Auditora Fiscal Sénior, Auditoría Interna",
			location: "Bilbao",
			period: "03/2017 – 12/2020",
			bullets: [
				"Revisé la posición fiscal de 15 sociedades al año; recuperé 16 M€ de IVA soportado.",
				"Redacté el manual de auditoría fiscal del grupo, estándar interno desde 2019.",
			],
		},
		{
			company: "Asesores Tributarios Errekatxo",
			position: "Asistente Fiscal, después Asesora Fiscal",
			location: "Vitoria-Gasteiz",
			period: "08/2012 – 02/2017",
			bullets: ["Cartera de 25 clientes de minería, ingeniería y sector forestal en declaraciones e inspecciones."],
		},
	],
	education: [
		{
			school: "Universidad de Deusto",
			degree: "Máster",
			area: "Asesoría Fiscal",
			grade: "Nota media: 8,8",
			location: "Bilbao",
			period: "2015 – 2017",
		},
		{
			school: "Universidad del País Vasco",
			degree: "Grado",
			area: "Administración y Dirección de Empresas",
			grade: "Nota media: 7,9",
			location: "Bilbao",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Miembro de la AEDAF",
			issuer: "Asociación Española de Asesores Fiscales",
			date: "2016",
		},
		{
			title: "Experto Contable Acreditado (ECA)",
			issuer: "Consejo General de Economistas",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Compliance Tributario",
			issuer: "Instituto Cantábrico de Riesgo Fiscal",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Fiscalidad",
			keywords: ["Impuesto sobre Sociedades", "IVA", "Precios de transferencia", "Recursos"],
		},
		{
			name: "Gobierno",
			keywords: ["Marco de riesgo fiscal", "COSO", "UNE 19602"],
		},
		{
			name: "Sistemas",
			keywords: ["SAP S/4HANA", "IDEA", "Power BI", "SII"],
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
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
