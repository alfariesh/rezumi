import type { Persona } from "../persona";

/** Anggrek: a hospitality leader in Palma de Mallorca. */
export const anggrek: Persona = {
	name: "Marta Oliver Pons",
	headline: "Directora de Experiencia del Huésped · Hoteles",
	email: "marta.oliver@example.com",
	phone: "+34 622 555 024",
	location: "Palma, Illes Balears",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/marta-oliver-hotel",
			link: "https://example.com",
		},
	],
	summary:
		"**Directora hotelera con catorce años de experiencia en hoteles de lujo y boutique de Mallorca, Menorca y el Pirineo.** Respondo de la experiencia del huésped en cinco hoteles y he convertido la hospitalidad cercana en un estándar de servicio constante. Mido mi trabajo en reseñas, clientes que repiten y equipos que se quedan.",
	experience: [
		{
			company: "Grupo Hotelero Cala Murta",
			position: "Directora de Experiencia del Huésped",
			location: "Palma",
			period: "04/2021 – Actualidad",
			bullets: [
				"Experiencia del huésped en cinco hoteles con 212 habitaciones y suites; 9 jefes de área, 140 empleados.",
				"Valoración del grupo de 9,1 a 9,6 y clientes que repiten del 18 % al 31 %.",
			],
		},
		{
			company: "Refugio Hotel Coll de Boira",
			position: "Jefa de Recepción y Atención al Cliente",
			location: "Benasque",
			period: "01/2016 – 03/2021",
			bullets: ["Apertura de un hotel de 64 habitaciones; 82 % de ocupación y 4,8 de 5 estrellas el primer año."],
		},
		{
			company: "Hotel Casa del Port Vell",
			position: "Responsable de Relaciones con Clientes",
			location: "Maó",
			period: "08/2012 – 12/2015",
			bullets: ["Más de 300 grupos VIP y bodas al año; formación de 25 nuevos empleados."],
		},
	],
	education: [
		{
			school: "Universitat de les Illes Balears",
			degree: "Máster",
			area: "Dirección Hotelera (a tiempo parcial)",
			grade: "Nota media: 8,9",
			location: "Palma",
			period: "2018 – 2020",
		},
		{
			school: "Universitat de les Illes Balears",
			degree: "Grado",
			area: "Turismo",
			grade: "Nota media: 7,8",
			location: "Palma",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Experiencia del huésped",
			keywords: ["Diseño de servicio", "Estándares de lujo", "Gestión de quejas"],
		},
		{
			name: "Liderazgo",
			keywords: ["Formación", "Multipropiedad", "Presupuesto"],
		},
		{
			name: "Sistemas",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
		},
	],
	languages: [
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Catalán",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglés",
			fluency: "C1",
			level: 4,
		},
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{
			title: "Docencia de la Formación para el Empleo",
			issuer: "SEPE",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Mejor Experiencia del Huésped, Hotel Boutique",
			awarder: "Premios Hospitalidad Tramuntana",
			date: "2025",
		},
	],
	columns: {
		skills: 3,
		languages: 3,
		certifications: 2,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
