import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in Madrid. */
export const menara: Persona = {
	name: "Gonzalo Aranda Vidal, CFA",
	headline: "Gerente de Project Finance · Autovías y Puertos",
	email: "gonzalo.aranda@example.com",
	phone: "+34 625 555 138",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/gonzalo-aranda-pf",
			link: "https://example.com",
		},
	],
	summary:
		"**CFA charterholder con doce años en financiación de infraestructuras**, hoy responsable de autovías y puertos en una sociedad pública. He cerrado préstamos de proyecto, bonos y contratos de colaboración público-privada por 3.200 M€, con modelos que convencen a los bancos y estructuras que aprueba el regulador.",
	experience: [
		{
			company: "Infraestructuras Puerto Sereno",
			position: "Gerente de Project Finance",
			location: "Madrid",
			period: "01/2022 – Actualidad",
			bullets: [
				"Cerré un préstamo sindicado de 1.500 M€ con siete bancos para 112 km de autovía, 65 pb por debajo de presupuesto.",
				"Estructuré el primer bono verde (450 M€, sobresuscrito 3,1 veces) para dos ampliaciones portuarias.",
				"Dirijo a cinco analistas; revisión bancaria en diez días, no cuatro semanas, gracias a un modelo estándar.",
			],
		},
		{
			company: "Banco Infraestructural Corona",
			position: "Gerente Sénior, Financiación de Infraestructuras",
			location: "Madrid",
			period: "03/2017 – 12/2021",
			bullets: [
				"Aprobé y seguí 900 M€ de financiación para carreteras, centrales y proyectos de agua, sin impagos.",
				"Dirigí la due diligence de once ofertas de CPP.",
			],
		},
		{
			company: "Consultores Roble Albar",
			position: "Analista, Transaction Services",
			location: "Madrid",
			period: "08/2014 – 02/2017",
			bullets: ["Modelos financieros para 14 licitaciones públicas, del estudio de viabilidad al cierre."],
		},
	],
	education: [
		{
			school: "CUNEF Universidad",
			degree: "Máster",
			area: "Finanzas",
			grade: "Nota media: 8,9",
			location: "Madrid",
			period: "2013 – 2014",
		},
		{
			school: "Universidad Politécnica de Madrid",
			degree: "Grado",
			area: "Ingeniería Civil",
			grade: "Nota media: 7,6",
			location: "Madrid",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Project Finance",
			keywords: ["Modelización financiera", "Estructuración de crédito", "Préstamos sindicados"],
		},
		{
			name: "Mercado de capitales",
			keywords: ["Bonos verdes", "Programas EMTN", "Rating"],
		},
		{
			name: "Sector público",
			keywords: ["Contratos CPP", "Pago por disponibilidad", "Garantías públicas"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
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
			language: "Alemán",
			fluency: "B1",
			level: 3,
		},
	],
	awards: [
		{
			title: "Mejor Financiación de Autovía",
			awarder: "Premios Infraestructura Ibérica",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
