import type { Persona } from "../persona";

/** Nusa: a performance marketer in Murcia. */
export const nusa: Persona = {
	name: "Cristina Sáez Molina",
	headline: "Responsable de Marketing Digital · Performance y Social",
	email: "cristina.saez@example.com",
	phone: "+34 655 555 121",
	location: "Murcia",
	website: {
		url: "https://example.com",
		label: "cristinasaez.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/cristina-saez-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@cristina.saez.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Responsable de marketing digital con cuatro años de experiencia en publicidad, contenido y redes sociales para marcas de consumo.** Planifico campañas con objetivos claros, pruebo creatividades nuevas cada semana y muevo el presupuesto hacia lo que vende. He gestionado 2 M€ en inversión publicitaria.",
	experience: [
		{
			company: "Muebles Rincón Querido",
			position: "Responsable de Marketing Digital",
			location: "Murcia",
			period: "03/2024 – Actualidad",
			bullets: [
				"Gestiono Meta, Google y TikTok Ads con 60.000 € al mes; ROAS de 2,9 a 4,6 en un año.",
				"Tests semanales con 25 creatividades nuevas; coste por compra un 38 % menor.",
				"Instagram y TikTok de 40.000 a 210.000 seguidores.",
			],
		},
		{
			company: "Agencia Pasadizo",
			position: "Especialista Júnior de Marketing Digital",
			location: "Cartagena",
			period: "09/2022 – 02/2024",
			bullets: [
				"Campañas de nueve clientes de alimentación, educación e inmobiliaria con 400.000 € al año.",
				"Coste por lead de una promotora de 42 € a 18 € con nuevas landing pages.",
			],
		},
		{
			company: "Dulces de la Abuela Remedios",
			position: "Becaria de Redes Sociales",
			location: "Lorca",
			period: "01/2022 – 05/2022",
			bullets: ["Redacté y programé 150 publicaciones; los pedidos online subieron un 60 % durante las prácticas."],
		},
	],
	education: [
		{
			school: "Universidad de Murcia",
			degree: "Grado",
			area: "Publicidad y Relaciones Públicas",
			grade: "Nota media: 8,1",
			location: "Murcia",
			period: "2018 – 2022",
		},
	],
	skills: [
		{
			name: "Publicidad",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Contenido y social",
			keywords: ["Copywriting", "Vídeo corto", "CapCut", "Canva"],
		},
		{
			name: "Analítica",
			keywords: ["GA4", "Looker Studio", "Tests A/B", "Excel"],
		},
	],
	certifications: [
		{
			title: "Google Ads Search Certification",
			issuer: "Google",
			date: "2024",
		},
		{
			title: "Meta Certified Digital Marketing Associate",
			issuer: "Meta",
			date: "2023",
		},
		{
			title: "Google Analytics Certification",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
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
			level: 4,
		},
		{
			language: "Coreano",
			fluency: "B1",
			level: 3,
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
