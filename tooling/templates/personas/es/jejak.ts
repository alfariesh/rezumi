import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Lleida. */
export const jejak: Persona = {
	name: "Sònia Prats Vilanova",
	headline: "Engineering Manager · Plataforma Agrícola",
	email: "sonia.prats@example.com",
	phone: "+34 650 555 021",
	location: "Lleida",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/sonia-prats-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/sonia-prats-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Engineering manager que empezó en prácticas escribiendo informes SQL** y creció por backend y plataforma. Dirijo dos equipos de pedidos y pagos para 48.000 agricultores, con despliegues tranquilos y responsabilidades claras.",
	experience: [
		{
			company: "Simiente Digital",
			position: "Engineering Manager",
			location: "Lleida",
			period: "01/2023 – Actualidad",
			bullets: [
				"14 ingenieros en dos equipos de pedidos y pagos.",
				"De uno a 30 despliegues a la semana; tasa de fallos por cambio del 14 % al 4 %.",
				"Nueve contrataciones y cuatro ascensos; el 93 % sigue más de un año.",
			],
		},
		{
			company: "Simiente Digital",
			position: "Ingeniera de Software Sénior",
			location: "Lleida",
			period: "03/2021 – 12/2022",
			bullets: [
				"Reescribí el sistema de pagos en Go; pagos erróneos del 2,1 % al 0,2 %.",
				"Migré 22 servicios a Kubernetes sin cortes.",
			],
		},
		{
			company: "Llibreria Garrofer",
			position: "Ingeniera de Software Sénior",
			location: "Barcelona",
			period: "07/2018 – 02/2021",
			bullets: [
				"Buscador de 2 millones de libros electrónicos; p95 de 900 a 120 ms.",
				"Dividí el monolito en cinco servicios; tres equipos despliegan por su cuenta.",
				"Mentora de seis ingenieros júnior; puse en marcha las revisiones de diseño.",
			],
		},
		{
			company: "Datos Torcaz Sistemas",
			position: "Ingeniera de Software",
			location: "Tarragona",
			period: "08/2015 – 06/2018",
			bullets: [
				"APIs en Java y PostgreSQL para la preinscripción escolar en once comarcas.",
				"Primeros tests automáticos, 70 % de cobertura del núcleo.",
			],
		},
		{
			company: "Datos Torcaz Sistemas",
			position: "Ingeniera de Software en prácticas",
			location: "Tarragona",
			period: "01/2015 – 07/2015",
			bullets: ["Automaticé 12 informes SQL mensuales."],
		},
	],
	education: [
		{
			school: "Universitat Oberta de Catalunya",
			degree: "Máster",
			area: "Ingeniería Informática (a distancia)",
			grade: "Nota media: 8,7",
			location: "Barcelona",
			period: "2019 – 2021",
		},
		{
			school: "Universitat de Lleida",
			degree: "Grado",
			area: "Ingeniería Informática",
			grade: "Nota media: 7,7",
			location: "Lleida",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Taller de Código Vecinal",
			location: "Lleida",
			period: "2019 – Actualidad",
			description: "Mentora; he acompañado a 40 mujeres en su cambio de carrera al desarrollo de software.",
		},
	],
	skills: [
		{
			name: "Técnicas",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Liderazgo",
			keywords: ["Contratación", "Planes de carrera", "Postmortems", "OKR"],
		},
		{
			name: "Ejecución",
			keywords: ["Scrum", "Métricas DORA", "Roadmap"],
		},
	],
	languages: [
		{
			language: "Catalán",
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
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Senderismo",
		},
		{
			name: "Clases de código para niños",
		},
		{
			name: "Ciclismo",
		},
	],
	titles: {
		volunteer: "Voluntariado",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
