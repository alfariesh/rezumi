import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Zaragoza. */
export const wibawa: Persona = {
	photo: "es-wibawa.webp",
	name: "Marcos Villanueva Lacasa",
	headline: "Contable Sénior · Finanzas e Impuestos",
	email: "marcos.villanueva@example.com",
	phone: "+34 976 555 015",
	location: "Zaragoza",
	details: [
		{
			icon: "",
			label: "Fecha de nacimiento",
			text: "21/03/1992",
		},
		{
			icon: "",
			label: "Nacionalidad",
			text: "Española",
		},
		{
			icon: "",
			label: "Disponibilidad",
			text: "1 mes de preaviso",
		},
		{
			icon: "",
			label: "Permiso de conducir",
			text: "B",
		},
	],
	summary:
		"**Contable con once años en auditoría y finanzas de empresa**; domino SAP y A3 y ahora busco un puesto en el sector público.",
	experience: [
		{
			company: "Aceros Valdejalón S.L.",
			position: "Contable Sénior",
			location: "Zaragoza",
			period: "01/2023 – Actualidad",
			bullets: [
				"Cierre mensual de tres divisiones; de 12 a 6 días hábiles.",
				"Declaraciones de IVA y retenciones en plazo, dos años sin un solo retraso.",
			],
		},
		{
			company: "Aceros Valdejalón S.L.",
			position: "Técnico de Contabilidad",
			location: "Zaragoza",
			period: "08/2020 – 12/2022",
			bullets: ["Conciliación mensual de 14 cuentas bancarias y proveedores; saldé partidas antiguas por 190.000 €."],
		},
		{
			company: "Gimeno, Laborda y Asociados Auditores",
			position: "Auditor",
			location: "Huesca",
			period: "09/2014 – 07/2020",
			bullets: ["Auditoría de cuentas anuales de más de 20 clientes de industria, distribución y cooperativas."],
		},
	],
	education: [
		{
			school: "Universidad de Zaragoza",
			degree: "Grado",
			area: "Finanzas y Contabilidad",
			grade: "Nota media: 7,6",
			location: "Zaragoza",
			period: "2010 – 2014",
		},
	],
	volunteer: [
		{
			organization: "Asociación Cuentas Claras en Casa",
			location: "",
			period: "2019 – Actualidad",
			description: "Formador voluntario de presupuesto familiar y contabilidad; más de 300 asistentes en 25 cursos.",
		},
	],
	certifications: [
		{
			title: "Experto Contable Acreditado (ECA)",
			issuer: "Consejo General de Economistas",
			date: "2022",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Finanzas",
			issuer: "Centro de Formación Financiera del Ebro",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Contabilidad",
			keywords: ["Cierre mensual", "PGC", "Conciliaciones"],
		},
		{
			name: "Fiscalidad",
			keywords: ["IVA", "Retenciones", "Impuesto sobre Sociedades"],
		},
		{
			name: "Herramientas",
			keywords: ["SAP S/4HANA", "A3", "Excel", "Power BI"],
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
			fluency: "B2",
			level: 0,
		},
		{
			language: "Francés",
			fluency: "A2",
			level: 0,
		},
	],
	titles: {
		volunteer: "Voluntariado",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
