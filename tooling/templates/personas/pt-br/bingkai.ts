import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local government finance in Brasília. */
export const bingkai: Persona = {
	name: "Dra. Helena Bastos Figueiredo",
	headline: "Pesquisadora Sênior · Finanças Municipais",
	email: "helena.figueiredo@example.com",
	phone: "+55 61 95555-8027",
	location: "Brasília, DF",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/helena-figueiredo-politicas",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5552-7462",
			link: "https://example.com",
		},
	],
	summary:
		"**Cientista política com onze anos de pesquisa sobre finanças municipais, transferências e serviços públicos no interior.** Desenho pesquisas de campo, apresento resultados a ministérios e prefeituras e ensino análise de políticas públicas.",
	experience: [
		{
			company: "Instituto de Estudos do Território Local",
			position: "Pesquisadora Sênior",
			location: "Brasília",
			period: "03/2021 – Atual",
			bullets: [
				"Coordeno o programa de finanças municipais: 6 pesquisadores, R$ 5 milhões captados, 11 estudos desde 2021.",
				"Pesquisa com 1.200 municípios sobre uso de transferências; citada na revisão do rateio estadual em 2024.",
			],
		},
		{
			company: "Faculdade de Governo Cerrado Vivo",
			position: "Professora Colaboradora, Administração Pública",
			location: "Brasília",
			period: "02/2022 – Atual",
			bullets: ["Análise de políticas e métodos de pesquisa para 90 alunos por semestre; orientei 14 TCCs."],
		},
		{
			company: "Projeto Voz do Sertão",
			position: "Assistente de Pesquisa",
			location: "Petrolina",
			period: "07/2015 – 07/2019",
			bullets: ["Pesquisa domiciliar em 60 municípios de Pernambuco e da Bahia; treinei 40 entrevistadores."],
		},
	],
	education: [
		{
			school: "Universidade de Brasília",
			degree: "Doutorado",
			area: "Ciência Política",
			location: "Brasília",
			period: "2017 – 2021",
		},
		{
			school: "Universidade Federal de Pernambuco",
			degree: "Mestrado",
			area: "Ciência Política",
			grade: "CR 9,4",
			location: "Recife",
			period: "2012 – 2015",
		},
	],
	publications: [
		{
			title: "Quem recebe a transferência? Evidências de 1.200 municípios",
			publisher: "Revista de Finanças Locais 8(2)",
			date: "2025",
			description: "Com M. Siqueira e P. Lacerda",
		},
		{
			title: "Repasses por desempenho e a qualidade dos serviços públicos",
			publisher: "Cadernos de Política Estadual 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Bolsa de Pesquisa, R$ 750 mil",
			awarder: "Fundo Comunidades em Rede",
			date: "2023",
		},
		{
			title: "Melhor Artigo, Política Local",
			awarder: "Congresso Cidade e Campo",
			date: "2024",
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
			level: 5,
		},
		{
			language: "Espanhol",
			fluency: "Avançado",
			level: 4,
		},
	],
	titles: {
		awards: "Prêmios & Financiamentos",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
