import type { Persona } from "../persona";

/** Purnama: a private banker in Madrid. */
export const purnama: Persona = {
	photo: "es-purnama.webp",
	name: "Beatriz Alarcón Prieto",
	headline: "Banquera Privada Sénior · Banca Privada",
	email: "beatriz.alarcon@example.com",
	phone: "+34 685 555 188",
	location: "Madrid",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/beatriz-alarcon",
			link: "https://example.com",
		},
	],
	summary:
		"**Banquera privada con veinte años de experiencia en gestión patrimonial**, hoy al frente de 48 familias con un patrimonio conjunto de 1.300 M€. Diseño carteras según los objetivos de cada familia. No he perdido ninguna de mis 20 mayores relaciones en cinco años.",
	experience: [
		{
			company: "Atalaya Banca Privada",
			position: "Banquera Privada Sénior",
			location: "Madrid",
			period: "01/2022 – Actualidad",
			bullets: [
				"Gestiono 48 familias de alto patrimonio con 1.300 M€; activos bajo gestión un 38 % más en tres años.",
				"Capté 190 M€ de patrimonio neto nuevo en 2025, primera de 26 banqueros.",
				"Mentora de tres gestores júnior; dos ascendieron en 18 meses.",
			],
		},
		{
			company: "Atalaya Banca Privada",
			position: "Banquera Privada",
			location: "Madrid",
			period: "07/2012 – 12/2021",
			bullets: [
				"Cartera de 35 clientes familiares de 170 M€ a 580 M€.",
				"Carteras de renta fija y fondos sin reparos en cuatro auditorías.",
				"Introduje reuniones trimestrales con asesores fiscales y jurídicos.",
			],
		},
		{
			company: "Banco de la Marisma Sur",
			position: "Gestora de Banca Personal",
			location: "Málaga",
			period: "03/2008 – 06/2012",
			bullets: [
				"Cartera de 220 clientes de banca personal con 320 M€; ingresos por comisiones un 52 % más.",
				"Entre las tres mejores gestoras del banco en 2010 y 2011.",
			],
		},
		{
			company: "Banco de la Marisma Sur",
			position: "Programa de Talento, después Gestora Comercial",
			location: "Málaga",
			period: "08/2005 – 02/2008",
			bullets: ["Completé el programa de talento; depósitos de la oficina 12 M€ más altos."],
		},
	],
	education: [
		{
			school: "IE Business School",
			degree: "Executive MBA",
			area: "Finanzas (a tiempo parcial)",
			location: "Madrid",
			period: "2010 – 2012",
		},
		{
			school: "Universidad Autónoma de Madrid",
			degree: "Licenciatura",
			area: "Economía",
			grade: "Nota media: 7,9",
			location: "Madrid",
			period: "2000 – 2005",
		},
	],
	awards: [
		{
			title: "Mejor Banquera Privada",
			awarder: "Atalaya Banca Privada",
			date: "2024",
			description: "Mayor crecimiento y retención de clientes.",
		},
		{
			title: "Mayor Captación",
			awarder: "Atalaya Banca Privada",
			date: "2022",
			description: "150 M€ de patrimonio nuevo de clientes en un año.",
		},
		{
			title: "Club de Mejores Gestores",
			awarder: "Banco de la Marisma Sur",
			date: "2010, 2011",
			description: "Dos años seguidos en el 2 % de mejores gestores.",
		},
	],
	skills: [
		{
			name: "Gestión patrimonial",
			keywords: ["Construcción de carteras", "Renta fija", "Planificación sucesoria"],
		},
		{
			name: "Desarrollo de clientes",
			keywords: ["Prospección", "Family offices", "PBC/FT"],
		},
	],
	certifications: [
		{
			title: "Certificado EFP",
			issuer: "EFPA España",
			date: "2020",
		},
		{
			title: "Certificado EFA",
			issuer: "EFPA España",
			date: "2009",
		},
		{
			title: "Seguros, Nivel 1",
			issuer: "ICEA",
			date: "2019",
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
			language: "Francés",
			fluency: "B2",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
