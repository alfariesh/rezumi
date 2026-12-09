import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Belo Horizonte. */
export const vector: Persona = {
	name: "Pedro Henrique Duarte",
	headline: "Engenheiro Backend Sênior · Pagamentos & Pedidos",
	email: "pedro.duarte@example.com",
	phone: "+55 31 95555-0151",
	location: "Belo Horizonte, MG",
	website: {
		url: "https://example.com",
		label: "pedroduarte.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/pedro-duarte-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/pedro-duarte-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Engenheiro backend com sete anos de experiência em sistemas de pedidos, pagamentos e logística** com TypeScript e Java. Minhas APIs seguem rápidas mesmo no pico de tráfego.",
	skills: [
		{
			name: "Linguagens",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Dados & Nuvem",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Ferramentas",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Front-end & Time",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Balaio Commerce",
			position: "Engenheiro Backend Sênior",
			location: "Belo Horizonte",
			period: "01/2024 – Atual",
			bullets: [
				"Tech lead de 5 engenheiros em checkout e pagamentos, até 1,8 milhão de pedidos por dia.",
				"Quebrei o monólito de pedidos em 6 serviços Node.js sobre Kafka; p99 de 1,2 s para 280 ms.",
				"Chaves de idempotência e jobs de conciliação; fim das cobranças em dobro.",
			],
		},
		{
			company: "Balaio Commerce",
			position: "Engenheiro Backend",
			location: "Belo Horizonte",
			period: "02/2021 – 12/2023",
			bullets: [
				"Construí o motor de promoções em Java: 12 mil campanhas por mês, 300 mil usuários simultâneos.",
				"Migrei relatórios noturnos para AWS Lambda; custo de infraestrutura caiu 62%.",
			],
		},
		{
			company: "Entregas Ritmo Rápido",
			position: "Engenheiro de Software",
			location: "Contagem",
			period: "08/2019 – 01/2021",
			bullets: ["API de rastreio de encomendas em TypeScript para 40 transportadoras parceiras, 99,95% de uptime."],
		},
	],
	projects: [
		{
			name: "fila-pg",
			period: "2022 – Atual",
			description: "Fila de jobs para TypeScript sobre PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/pedro-duarte-dev/fila-pg",
			},
		},
		{
			name: "centavo-exato",
			period: "2020",
			description: "Aritmética exata de dinheiro e formatação de moeda; 9 mil downloads semanais no npm.",
		},
	],
	education: [
		{
			school: "Universidade Federal de Minas Gerais",
			degree: "Bacharelado",
			area: "Sistemas de Informação",
			grade: "RSG 8,3",
			location: "Belo Horizonte",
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
			language: "Português",
			fluency: "Nativo",
			level: 0,
		},
		{
			language: "Inglês",
			fluency: "Fluente",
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
