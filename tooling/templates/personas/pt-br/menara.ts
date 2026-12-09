import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in São Paulo. */
export const menara: Persona = {
	name: "Eduardo Tanaka Cardoso, CFA",
	headline: "Gerente de Project Finance · Rodovias & Portos",
	email: "eduardo.cardoso@example.com",
	phone: "+55 11 95555-3138",
	location: "São Paulo, SP",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/eduardo-cardoso",
			link: "https://example.com",
		},
	],
	summary:
		"**CFA charterholder com doze anos de experiência em financiamento de infraestrutura**, hoje responsável por rodovias e portos de uma concessionária com controle estatal. Fechei financiamentos de projeto, debêntures e contratos de PPP que somam R$ 6,4 bilhões.",
	experience: [
		{
			company: "Concessões Ponta da Bandeira S.A.",
			position: "Gerente de Project Finance",
			location: "São Paulo",
			period: "01/2022 – Atual",
			bullets: [
				"Fechei empréstimo sindicalizado de R$ 3 bilhões com sete bancos para 112 km de rodovia, 65 pontos-base abaixo do orçado.",
				"Estruturei a primeira debênture verde (R$ 950 milhões, demanda 3,1 vezes) para duas expansões portuárias.",
				"Lidero cinco analistas; revisão dos bancos em dez dias, não quatro semanas, graças a modelos padronizados.",
			],
		},
		{
			company: "Banco de Infraestrutura Coroa Real",
			position: "Gerente Sênior, Financiamento de Infraestrutura",
			location: "São Paulo",
			period: "03/2017 – 12/2021",
			bullets: [
				"Aprovei e monitorei R$ 2 bilhões em financiamentos de rodovias, usinas e saneamento, sem inadimplência.",
				"Conduzi a due diligence de onze propostas de PPP.",
			],
		},
		{
			company: "Consultoria Jatobá & Associados",
			position: "Analista, Assessoria em Transações",
			location: "São Paulo",
			period: "08/2014 – 02/2017",
			bullets: ["Modelos financeiros para 14 licitações públicas, do estudo de viabilidade ao fechamento."],
		},
	],
	education: [
		{
			school: "Fundação Getulio Vargas (EESP)",
			degree: "Mestrado Profissional",
			area: "Finanças e Economia",
			grade: "Nota 9,1",
			location: "São Paulo",
			period: "2012 – 2014",
		},
		{
			school: "Escola Politécnica da USP",
			degree: "Bacharelado",
			area: "Engenharia Civil",
			grade: "Média 7,8",
			location: "São Paulo",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Project Finance",
			keywords: ["Modelagem", "Crédito Sindicalizado"],
		},
		{
			name: "Mercado de Capitais",
			keywords: ["Debêntures", "Rating"],
		},
		{
			name: "Setor Público",
			keywords: ["PPP", "Garantias Públicas"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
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
	awards: [
		{
			title: "Destaque Rodovias",
			awarder: "Prêmio Infra Américas",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
