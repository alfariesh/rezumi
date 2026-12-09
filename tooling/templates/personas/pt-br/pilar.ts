import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Chapecó. */
export const pilar: Persona = {
	name: "Marcelo Dalla Costa Vieira",
	headline: "Gerente de Risco de Crédito · Banco Regional & Agro",
	email: "marcelo.vieira@example.com",
	phone: "+55 49 95555-4026",
	location: "Chapecó, SC",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/marcelo-vieira-risco",
			link: "https://example.com",
		},
	],
	summary:
		"**Gestor de risco de crédito com catorze anos de experiência em bancos regionais e cooperativas.** Respondo pelo risco de uma carteira de R$ 11 bilhões, dos modelos de score e limites aos reportes ao conselho e ao Banco Central. Meu objetivo: crescer no crédito a PMEs e produtores rurais mantendo a inadimplência baixa.",
	experience: [
		{
			company: "Banco Coxilha do Oeste",
			position: "Gerente de Risco de Crédito",
			location: "Chapecó",
			period: "06/2021 – Atual",
			bullets: [
				"Lidero 8 analistas numa carteira de R$ 11 bilhões em 46 agências.",
				"Carteira problemática caiu de 2,4% para 1,1% em três anos com lista de alerta precoce e limites mais rígidos.",
				"Desenvolvi o primeiro score de aplicação para crédito pessoal; decisão em um dia, não cinco.",
			],
		},
		{
			company: "Banco Maresia",
			position: "Analista de Crédito Sênior, Empresas",
			location: "Joinville",
			period: "03/2016 – 05/2021",
			bullets: [
				"Analisei mais de 600 propostas somando R$ 2,3 bilhões; 94% das minhas recomendações aprovadas no comitê.",
				"Renegociei 180 operações na pandemia; 86% voltaram a pagar em dia após um ano.",
			],
		},
		{
			company: "Cooperativa de Crédito Lavoura Viva",
			position: "Gerente de Relacionamento PJ",
			location: "Xanxerê",
			period: "08/2012 – 02/2016",
			bullets: ["Carteira de 350 operações com produtores e pequenos negócios; atraso abaixo de 2% por três anos."],
		},
	],
	education: [
		{
			school: "Universidade do Vale do Itajaí",
			degree: "MBA",
			area: "Gestão de Riscos (meio período)",
			grade: "Média 9,2",
			location: "Itajaí",
			period: "2022 – 2024",
		},
		{
			school: "Universidade Federal de Santa Catarina",
			degree: "Bacharelado",
			area: "Administração",
			grade: "IAA 7,9",
			location: "Florianópolis",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "Certificação Profissional ANBIMA (CPA-20)",
			issuer: "ANBIMA",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "Análise de Crédito para PMEs",
			issuer: "Academia Financeira Xaxim",
			date: "2017",
		},
		{
			title: "Modelos de Risco de Crédito Basileia III",
			issuer: "Instituto de Risco Bancário Austral",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Risco de Crédito",
			keywords: ["Score", "Gestão de Limites", "Teste de Estresse", "IFRS 9"],
		},
		{
			name: "Regulação",
			keywords: ["Normas do Bacen", "Basileia III", "Resolução CMN 4.966"],
		},
		{
			name: "Ferramentas",
			keywords: ["SQL", "Python", "SAS", "Excel"],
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
			language: "Italiano",
			fluency: "Intermediário",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
