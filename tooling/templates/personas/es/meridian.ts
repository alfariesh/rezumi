import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Barcelona. */
export const meridian: Persona = {
	photo: "es-meridian.webp",
	name: "Pablo Quintero Arango",
	headline: "Product Manager Sénior · Pagos Digitales",
	email: "pablo.quintero@example.com",
	phone: "+34 635 555 142",
	location: "Barcelona",
	website: {
		url: "https://example.com",
		label: "pabloquintero.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/pablo-quintero-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Product manager con ocho años de experiencia en pagos digitales**, del alta de comercios a un checkout que usan 4 millones de personas al mes. Construyo el roadmap a partir de investigación con usuarios y datos, convenzo a ingeniería y entrego resultados en pasos pequeños y medibles.",
	experience: [
		{
			company: "Cartera Gorrión",
			position: "Product Manager Sénior",
			location: "Barcelona",
			period: "03/2022 – Actualidad",
			bullets: [
				"Lidero el equipo de checkout de 11 personas; tasa de pago completado del 91 % al 97,5 % en un año.",
				"Lancé el pago dividido y las tarjetas guardadas, hoy el 18 % del volumen mensual.",
				"Sesión semanal de experimentación con data science: más de 40 tests A/B al año.",
			],
		},
		{
			company: "Cartera Gorrión",
			position: "Product Manager, Plataforma de Comercios",
			location: "Barcelona",
			period: "01/2019 – 02/2022",
			bullets: [
				"Alta de comercios de cinco días a menos de una hora con verificación automática de documentos.",
				"Pequeños comercios activos de 60.000 a 310.000 con un panel de autoservicio.",
			],
		},
		{
			company: "Mensajería Avispa",
			position: "Product Manager Júnior",
			location: "Sant Cugat del Vallès",
			period: "07/2016 – 12/2018",
			bullets: [
				"Seguimiento en directo para 1.200 repartidores; un tercio menos de consultas sobre el estado del envío.",
			],
		},
	],
	education: [
		{
			school: "Universitat Politècnica de Catalunya",
			degree: "Grado",
			area: "Ingeniería en Organización Industrial",
			grade: "Nota media: 8,0",
			location: "Barcelona",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Producto",
			keywords: ["Discovery", "Roadmap", "Pricing", "OKR"],
		},
		{
			name: "Datos",
			keywords: ["SQL", "Tests A/B", "Amplitude", "Looker"],
		},
		{
			name: "Ejecución",
			keywords: ["Scrum", "Especificaciones", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Gestión del Riesgo en Pagos",
			issuer: "Academia de Pagos Poblenou",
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
			fluency: "C1",
			level: 5,
		},
		{
			language: "Catalán",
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
