import type { Persona } from "../persona";

/** Sterling: a corporate finance director in São Paulo. */
export const sterling: Persona = {
	name: "Henrique Bittencourt Alves",
	headline: "Diretor · Finanças Corporativas",
	email: "henrique.alves@example.com",
	phone: "+55 11 95555-9143",
	location: "São Paulo, SP",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/henrique-alves-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Assessor de finanças corporativas com 12 anos de experiência em M&A e mercado de capitais** para empresas de infraestrutura, energia e consumo na América Latina. Concluí 19 transações que somam R$ 12,6 bilhões.",
	experience: [
		{
			company: "Serra Alta Capital",
			position: "Diretor, Finanças Corporativas",
			location: "São Paulo",
			period: "04/2021 – Atual",
			bullets: [
				"Liderei a venda de uma cimenteira de R$ 1,6 bilhão a um grupo de construção chileno, sete meses até a assinatura.",
				"Coordenei um follow-on de R$ 560 milhões para uma empresa de saneamento listada, demanda de 1,6 vez.",
				"Estruturei a primeira debênture verde da casa: R$ 900 milhões para usinas solares.",
				"Lidero quatro associates e analistas; criei modelos padrão para todo o time.",
			],
		},
		{
			company: "Serra Alta Capital",
			position: "Associate, Fusões & Aquisições",
			location: "São Paulo",
			period: "01/2018 – 03/2021",
			bullets: [
				"Executei nove mandatos de compra e venda de R$ 5 bilhões, sobretudo saúde, logística e alimentos.",
				"Gerenciei data rooms e processos competitivos com até 30 interessados.",
				"Montei modelos de valuation para mais de 40 pitches; seis viraram mandato.",
			],
		},
		{
			company: "Rumo Firme Assessoria",
			position: "Analista, Assessoria em Transações",
			location: "São Paulo",
			period: "08/2012 – 07/2016",
			bullets: ["Due diligence financeira e laudos de avaliação para 25 transações."],
		},
	],
	education: [
		{
			school: "Insper",
			degree: "Mestrado Profissional",
			area: "Economia, ênfase em Finanças",
			grade: "Média 8,9",
			location: "São Paulo",
			period: "2016 – 2017",
		},
		{
			school: "Universidade de São Paulo (FEA)",
			degree: "Bacharelado",
			area: "Administração",
			grade: "Média 7,9",
			location: "São Paulo",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Analista de Valuation Certificado",
			issuer: "Instituto de Avaliação Empresarial Perene",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transações",
			keywords: ["M&A", "Equity", "Dívida", "Debêntures"],
		},
		{
			name: "Análise",
			keywords: ["Modelagem Financeira", "DCF & LBO", "Valuation"],
		},
		{
			name: "Ferramentas",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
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
		{
			language: "Espanhol",
			fluency: "Avançado",
			level: 0,
		},
	],
	interests: [
		{
			name: "Maratonas",
		},
		{
			name: "Xadrez",
		},
		{
			name: "Mentoria de alunos",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
