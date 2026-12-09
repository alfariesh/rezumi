import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Málaga. */
export const vector: Persona = {
	name: "Daniel Ruiz Campos",
	headline: "Ingeniero Backend Sénior · Pagos y Sistemas de Pedidos",
	email: "daniel.ruiz@example.com",
	phone: "+34 696 555 151",
	location: "Málaga",
	website: {
		url: "https://example.com",
		label: "danielruiz.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/daniel-ruiz-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/daniel-ruiz-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Ingeniero backend con siete años de experiencia en sistemas de pedidos, pagos y logística** con TypeScript y Java. Mis APIs siguen siendo rápidas incluso en los picos de tráfico.",
	skills: [
		{
			name: "Lenguajes",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Datos y cloud",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Herramientas",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Frontend y equipo",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Carrito del Sur",
			position: "Ingeniero Backend Sénior",
			location: "Málaga",
			period: "01/2024 – Actualidad",
			bullets: [
				"Tech lead de 5 ingenieros en checkout y pagos, hasta 1,8 millones de pedidos al día.",
				"Dividí el monolito de pedidos en 6 servicios Node.js sobre Kafka; p99 de 1,2 s a 280 ms.",
				"Claves de idempotencia y jobs de conciliación; se acabaron los cobros duplicados.",
			],
		},
		{
			company: "Carrito del Sur",
			position: "Ingeniero Backend",
			location: "Málaga",
			period: "02/2021 – 12/2023",
			bullets: [
				"Motor de promociones en Java: 12.000 campañas al mes, 300.000 usuarios concurrentes.",
				"Migré los informes nocturnos a AWS Lambda; coste de infraestructura un 62 % menor.",
			],
		},
		{
			company: "Mensajería Compás",
			position: "Ingeniero de Software",
			location: "Sevilla",
			period: "08/2019 – 01/2021",
			bullets: ["API de seguimiento de envíos en TypeScript para 40 mensajerías asociadas, 99,95 % de disponibilidad."],
		},
	],
	projects: [
		{
			name: "cola-pg",
			period: "2022 – Actualidad",
			description: "Cola de trabajos para TypeScript sobre PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/daniel-ruiz-dev/cola-pg",
			},
		},
		{
			name: "centimo-exacto",
			period: "2020",
			description: "Aritmética monetaria exacta y formato de divisas; 9.000 descargas semanales en npm.",
		},
	],
	education: [
		{
			school: "Universidad de Málaga",
			degree: "Grado",
			area: "Ingeniería del Software",
			grade: "Nota media: 8,0",
			location: "Málaga",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2023",
		},
		{
			title: "AWS Certified Developer – Associate",
			issuer: "Amazon Web Services",
			date: "2022",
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
			fluency: "C1",
			level: 0,
		},
	],
	columns: {
		skills: 2,
		certifications: 2,
		languages: 2,
	},
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
