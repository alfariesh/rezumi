import type { Persona } from "../persona";

/** Purnama: a private banker in São Paulo. */
export const purnama: Persona = {
	name: "Beatriz Guimarães Prates",
	headline: "Banker Sênior · Private Banking",
	email: "beatriz.prates@example.com",
	phone: "+55 11 95555-9188",
	location: "São Paulo, SP",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/beatriz-prates",
			link: "https://example.com",
		},
	],
	summary:
		"**Private banker com catorze anos de experiência em gestão de patrimônio**, hoje atendendo 48 famílias com R$ 4,5 bilhões em ativos. Monto carteiras de acordo com os objetivos de cada família, da sucessão da empresa aos estudos dos filhos. Não perdi nenhum dos meus 20 maiores relacionamentos em cinco anos.",
	experience: [
		{
			company: "Banco Casarão Private",
			position: "Banker Sênior, Private Banking",
			location: "São Paulo",
			period: "01/2022 – Atual",
			bullets: [
				"Atendo 48 famílias de alta renda com R$ 4,5 bilhões; ativos sob gestão cresceram 38% em três anos.",
				"Captação líquida de R$ 650 milhões em 2025, primeiro lugar entre 26 bankers.",
				"Mentorei três assistentes; dois promovidos em 18 meses.",
			],
		},
		{
			company: "Banco Casarão Private",
			position: "Banker, Private Banking",
			location: "São Paulo",
			period: "07/2018 – 12/2021",
			bullets: [
				"Carteira de 35 clientes herdeiros cresceu de R$ 590 milhões para R$ 2 bilhões.",
				"Carteiras sem apontamentos em quatro auditorias.",
				"Criei reuniões trimestrais com assessores tributários e jurídicos dos clientes.",
			],
		},
		{
			company: "Banco Costa Dourada",
			position: "Gerente de Contas Alta Renda",
			location: "Santos",
			period: "03/2014 – 06/2018",
			bullets: [
				"Carteira de 220 clientes alta renda com R$ 1,1 bilhão; receita de tarifas subiu 52%.",
				"Entre os três melhores gerentes do banco em 2016 e 2017.",
			],
		},
		{
			company: "Banco Costa Dourada",
			position: "Trainee, depois Gerente de Relacionamento",
			location: "Santos",
			period: "08/2011 – 02/2014",
			bullets: ["Concluí o programa de trainees; captação da agência subiu R$ 40 milhões."],
		},
	],
	education: [
		{
			school: "Insper",
			degree: "MBA Executivo",
			area: "Finanças (meio período)",
			location: "São Paulo",
			period: "2016 – 2018",
		},
		{
			school: "Pontifícia Universidade Católica de São Paulo",
			degree: "Bacharelado",
			area: "Economia",
			grade: "Média 8,4",
			location: "São Paulo",
			period: "2008 – 2011",
		},
	],
	awards: [
		{
			title: "Melhor Private Banker",
			awarder: "Banco Casarão Private",
			date: "2024",
			description: "Maior crescimento e retenção de clientes do private banking.",
		},
		{
			title: "Maior Captação Líquida",
			awarder: "Banco Casarão Private",
			date: "2022",
			description: "R$ 500 milhões em recursos novos de clientes em um ano.",
		},
		{
			title: "Clube dos Melhores Gerentes",
			awarder: "Banco Costa Dourada",
			date: "2016, 2017",
			description: "Dois anos seguidos entre os 2% melhores gerentes.",
		},
	],
	skills: [
		{
			name: "Gestão de Patrimônio",
			keywords: ["Alocação de Carteira", "Renda Fixa", "Planejamento Sucessório"],
		},
		{
			name: "Relacionamento",
			keywords: ["Prospecção", "Family Offices", "PLD"],
		},
	],
	certifications: [
		{
			title: "Certified Financial Planner (CFP)",
			issuer: "Planejar",
			date: "2020",
		},
		{
			title: "Certificação de Especialista em Investimentos (CEA)",
			issuer: "ANBIMA",
			date: "2014",
		},
		{
			title: "Corretora de Seguros habilitada",
			issuer: "SUSEP",
			date: "2019",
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
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
