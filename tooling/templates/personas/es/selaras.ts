import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in Madrid. */
export const selaras: Persona = {
	name: "Tomás Herrero Galindo",
	headline: "Head of Product Strategy · Fintech y Financiación Pyme",
	email: "tomas.herrero@example.com",
	phone: "+34 616 555 130",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/tomas-herrero-estrategia",
			link: "https://example.com",
		},
	],
	summary:
		"**Estratega de producto con doce años de experiencia en consultoría de dirección y fintech.** Evalúo mercados, calculo casos de negocio y los convierto en un roadmap con apuestas claras. Hoy doy forma a productos de financiación que prestan 300 M€ al año a pequeñas empresas.",
	experience: [
		{
			company: "Pasarela Pyme",
			position: "Head of Product Strategy",
			location: "Madrid",
			period: "06/2023 – Actualidad",
			bullets: [
				"Estrategia de factoring y circulante; volumen anual de 85 M€ a 300 M€.",
				"Precios ajustados al riesgo; impagos a 90 días del 4,1 % al 2,6 % con un 18 % más de aprobaciones.",
			],
		},
		{
			company: "Consultores Tres Afluentes",
			position: "Project Manager",
			location: "Madrid y Lisboa",
			period: "09/2019 – 05/2023",
			bullets: [
				"Dirigí once proyectos para bancos, aseguradoras y entidades de pago con hasta 8 consultores.",
				"Concepto de financiación digital para un banco regional; crédito a pymes un 27 % más el primer año.",
			],
		},
		{
			company: "Consultores Tres Afluentes",
			position: "Analista, después Consultor",
			location: "Madrid",
			period: "08/2013 – 06/2018",
			bullets: ["Modelos de mercado y programas de costes para 15 empresas; uno ahorró 18 M€ al año."],
		},
	],
	education: [
		{
			school: "IESE Business School",
			degree: "MBA",
			area: "Dirección General",
			location: "Barcelona",
			period: "2018 – 2019",
		},
		{
			school: "Universidad Complutense de Madrid",
			degree: "Grado",
			area: "Economía",
			grade: "Nota media: 8,3",
			location: "Madrid",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Estrategia",
			keywords: ["Análisis de mercado", "Casos de negocio", "Pricing", "OKR"],
		},
		{
			name: "Fintech y riesgo",
			keywords: ["Riesgo de crédito", "Unit economics", "Normativa del Banco de España"],
		},
		{
			name: "Herramientas",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
			date: "2023",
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
			fluency: "C2",
			level: 5,
		},
		{
			language: "Portugués",
			fluency: "B2",
			level: 4,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
