import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in São Paulo. */
export const meridian: Persona = {
	name: "Juliana Castro Menezes",
	headline: "Product Manager Sênior · Pagamentos Digitais",
	email: "juliana.menezes@example.com",
	phone: "+55 11 95555-3142",
	location: "São Paulo, SP",
	website: {
		url: "https://example.com",
		label: "julianamenezes.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/juliana-menezes-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Product manager com oito anos de experiência em pagamentos digitais**, do credenciamento de lojistas a um checkout usado por 4 milhões de pessoas por mês. Monto roadmaps a partir de pesquisa com usuários e dados, convenço o time de engenharia e entrego em passos pequenos e mensuráveis.",
	experience: [
		{
			company: "Carteira Sabiá",
			position: "Product Manager Sênior",
			location: "São Paulo",
			period: "03/2022 – Atual",
			bullets: [
				"Lidero o squad de checkout com 11 pessoas; aprovação de pagamentos subiu de 91% para 97,5% em um ano.",
				"Lancei divisão de conta e cartão salvo, hoje 18% do volume mensal transacionado.",
				"Criei rituais semanais de experimentação com ciência de dados: mais de 40 testes A/B por ano.",
			],
		},
		{
			company: "Carteira Sabiá",
			position: "Product Manager, Plataforma de Lojistas",
			location: "São Paulo",
			period: "01/2019 – 02/2022",
			bullets: [
				"Reduzi o credenciamento de lojistas de cinco dias para menos de uma hora com validação automática de documentos.",
				"Levei pequenos lojistas ativos de 60 mil para 310 mil com um painel de autoatendimento.",
			],
		},
		{
			company: "Marimbondo Entregas",
			position: "Product Manager Júnior",
			location: "Guarulhos",
			period: "07/2016 – 12/2018",
			bullets: ["Lancei rastreio ao vivo para 1.200 entregadores; contatos sobre status de entrega caíram um terço."],
		},
	],
	education: [
		{
			school: "Universidade Federal de São Carlos",
			degree: "Bacharelado",
			area: "Engenharia de Produção",
			grade: "IRA 8,4",
			location: "São Carlos",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Produto",
			keywords: ["Discovery", "Roadmap", "Precificação", "OKR"],
		},
		{
			name: "Dados",
			keywords: ["SQL", "Testes A/B", "Amplitude", "Looker"],
		},
		{
			name: "Execução",
			keywords: ["Scrum", "Especificações", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Gestão de Risco em Pagamentos",
			issuer: "Academia de Pagamentos Vila Madalena",
			date: "2023",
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
