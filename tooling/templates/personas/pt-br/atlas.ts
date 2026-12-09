import type { Persona } from "../persona";

/** Atlas: a UX researcher at a farm marketplace in Campinas. */
export const atlas: Persona = {
	name: "Mariana Hayashi Prado",
	headline: "Pesquisadora de UX Sênior · Design de Produto",
	email: "mariana.prado@example.com",
	phone: "+55 19 95555-9118",
	location: "Campinas, SP",
	website: {
		url: "https://example.com",
		label: "marianaprado.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/mariana-prado-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/mariana-prado-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**Pesquisadora de UX e designer de produto com oito anos de experiência em apps de consumo e agro.** Planejo estudos que respondem perguntas de produto, levo-os a campo com produtores, compradores e entregadores e os transformo em fluxos que o time constrói no mesmo trimestre.",
	experience: [
		{
			company: "Colheita Direta",
			position: "Pesquisadora de UX Sênior",
			location: "Campinas",
			period: "05/2022 – Atual",
			bullets: [
				"Pesquisa para os apps de produtores e compradores (450 mil usuários/mês); mais de 60 entrevistas e testes por ano.",
				"Redesenhei a cotação na roça com voz e foto; 38% mais cotações completas.",
				"Montei um repositório de 300 achados, base de todo briefing de produto.",
			],
		},
		{
			company: "Estúdio Ipê Roxo",
			position: "Designer de Produto",
			location: "São Paulo",
			period: "02/2019 – 04/2022",
			bullets: [
				"Produtos web e mobile para 14 clientes de varejo, saúde e educação.",
				"Criei um design system no Figma; primeiro protótipo em oito dias, não três semanas.",
			],
		},
		{
			company: "Torrefação Grão de Serra",
			position: "Designer UI/UX",
			location: "Ribeirão Preto",
			period: "08/2017 – 01/2019",
			bullets: [
				"Desenhei o app de pedidos para 40 cafeterias; o app chegou a 30% das vendas.",
				"Conduzi os primeiros testes de usabilidade da empresa com 20 baristas e clientes fiéis.",
			],
		},
	],
	projects: [
		{
			name: "Estudo de Segurança dos Entregadores",
			period: "2023",
			description: "Estudo de diário de quatro semanas com 24 entregadores; base dos alertas de pausa usados hoje.",
		},
		{
			name: "Preço na Feira",
			period: "2021",
			description: "Estudo de caso próprio: comparador de preços para barracas, testado em três feiras de Campinas.",
		},
	],
	education: [
		{
			school: "Universidade Estadual de Campinas",
			degree: "Bacharelado",
			area: "Design Digital",
			grade: "CR 0,82",
			location: "Campinas",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Pesquisa",
			keywords: ["Entrevistas", "Testes de Usabilidade", "Estudos de Diário", "Questionários"],
		},
		{
			name: "Design",
			keywords: ["Design de Interação", "Prototipação", "Design Systems"],
		},
		{
			name: "Ferramentas",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
		},
	],
	languages: [
		{
			language: "Português",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglês",
			fluency: "Fluente",
			level: 4,
		},
		{
			language: "Japonês",
			fluency: "Intermediário",
			level: 3,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
