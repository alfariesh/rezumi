import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Madrid. */
export const summit: Persona = {
	name: "Dr. Ricardo Lozano Pineda",
	headline: "Director Financiero (CFO) · Energía y Gran Consumo",
	email: "ricardo.lozano@example.com",
	phone: "+34 646 555 012",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ricardo-lozano-cfo",
			link: "https://example.com",
		},
	],
	summary:
		"**Director financiero con 25 años de experiencia en empresas cotizadas de energía y gran consumo.** He liderado la salida a bolsa de una eléctrica, refinanciado 2.400 M€ de deuda y ahorrado más de 280 M€ en costes.",
	experience: [
		{
			company: "Generación Eléctrica Altozano",
			position: "Director Financiero (CFO)",
			location: "Madrid",
			period: "01/2019 – Actualidad",
			bullets: [
				"Lideré la OPV de 2021 en la Bolsa de Madrid, 850 M€ en la parte alta del rango de precios.",
				"Refinancié 2.400 M€ de deuda de proyecto: plazo ampliado a 12 años y coste financiero 180 pb menor.",
				"Financiación de una cartera de proyectos de 1,4 GW (40 % renovable) con préstamos verdes y joint ventures.",
				"Responsable de finanzas, fiscalidad, tesorería y relación con inversores, con 140 personas.",
			],
		},
		{
			company: "Alimentación Vega del Jarama",
			position: "Director de Finanzas",
			location: "Alcalá de Henares",
			period: "03/2013 – 12/2018",
			bullets: [
				"Programa de costes en nueve fábricas con 140 M€ de ahorro; margen EBITDA del 11 % al 15 %.",
				"Reduje el circulante en 190 M€ y emití el primer bono corporativo, de 300 M€.",
			],
		},
		{
			company: "Agroexport Costa de Poniente",
			position: "Tesorero del Grupo",
			location: "Almería",
			period: "07/2007 – 02/2013",
			bullets: ["Creé la tesorería central para 22 sociedades; cobertura de 600 M€ de exportaciones al año."],
		},
		{
			company: "Ibarra, Llorente y Asociados Auditores",
			position: "Auditor hasta Gerente de Auditoría",
			location: "Madrid",
			period: "09/2000 – 06/2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universidad Complutense de Madrid",
			degree: "Doctorado",
			area: "Finanzas",
			location: "Madrid",
			period: "2005 – 2007",
		},
		{
			school: "Universidad Autónoma de Madrid",
			degree: "Licenciatura",
			area: "Administración y Dirección de Empresas",
			location: "Madrid",
			period: "1995 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Fundación Puente del Saber",
			location: "",
			period: "2016 – Actualidad",
			description: "Tesorero; 380 becas concedidas.",
		},
		{
			organization: "Consejo de CFO para la Transición Energética",
			location: "",
			period: "2020 – Actualidad",
			description: "Miembro del consejo asesor.",
		},
	],
	certifications: [
		{
			title: "Auditor inscrito en el ROAC",
			issuer: "Instituto de Censores Jurados de Cuentas de España",
			date: "2004",
		},
		{
			title: "Certified Treasury Professional",
			issuer: "Association for Financial Professionals",
			date: "2009",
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
			language: "Francés",
			fluency: "C1",
			level: 0,
		},
	],
	titles: {
		volunteer: "Consejos y Voluntariado",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
