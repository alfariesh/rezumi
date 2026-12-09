import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in Madrid. */
export const graphite: Persona = {
	name: "Rubén Escudero Pastor",
	headline: "Engineering Manager · Infraestructura de Pagos",
	email: "ruben.escudero@example.com",
	phone: "+34 620 555 116",
	location: "Madrid",
	website: {
		url: "https://example.com",
		label: "rubenescudero.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "ruben-escudero-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "ruben-escudero-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Engineering manager y antiguo ingeniero backend con once años en fintech**, hoy responsable de una pasarela de pagos que mueve 1.100 M€ al mes. El dinero tiene que llegar bien a la primera: APIs idempotentes, colas justas y auditorías sin dramas.",
	experience: [
		{
			company: "Céntimo Pagos",
			position: "Engineering Manager, Core de Pagos",
			location: "Madrid",
			period: "02/2023 – Actualidad",
			bullets: [
				"18 ingenieros en tres equipos para pagos con tarjeta, Bizum y liquidaciones a comercios; ocho contrataciones, tres ascensos.",
				"Disponibilidad de la API del 99,90 % al 99,98 % y un 70 % menos de minutos de caída.",
				"Llevé 40 servicios a PCI DSS 4.0 sin hallazgos graves.",
			],
		},
		{
			company: "Céntimo Pagos",
			position: "Ingeniero Backend Sénior",
			location: "Madrid",
			period: "03/2020 – 01/2023",
			bullets: [
				"Libro mayor de partida doble en Go y PostgreSQL para 2 millones de operaciones al día; conciliación en cuatro horas, no tres días.",
				"Migré las liquidaciones a Kafka; los comercios cobran el mismo día.",
			],
		},
		{
			company: "Créditos Albero",
			position: "Ingeniero Backend",
			location: "Sevilla",
			period: "08/2015 – 02/2020",
			bullets: [
				"APIs de desembolso y amortización en Java para 600.000 prestatarios.",
				"Reglas antifraude que frenaron 2,4 M€ en solicitudes sospechosas el primer año.",
			],
		},
	],
	education: [
		{
			school: "Universidad de Sevilla",
			degree: "Grado",
			area: "Ingeniería de Computadores",
			grade: "Nota media: 7,9",
			location: "Sevilla",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Backend",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Pagos",
			keywords: ["Libro mayor y conciliación", "ISO 20022", "Bizum", "PCI DSS"],
		},
		{
			name: "Plataforma",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Liderazgo",
			keywords: ["Contratación", "Gestión de incidentes", "Mentoría", "OKR"],
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "PCI Professional (PCIP)",
			issuer: "PCI Security Standards Council",
			date: "2023",
		},
		{
			title: "Liderazgo en Ingeniería de Software",
			issuer: "Escuela Técnica Arganzuela",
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
			level: 5,
		},
		{
			language: "Francés",
			fluency: "B2",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
