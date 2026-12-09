import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in São Paulo. */
export const selaras: Persona = {
	name: "André Luiz Siqueira",
	headline: "Head de Estratégia de Produto · Fintech & Crédito PME",
	email: "andre.siqueira@example.com",
	phone: "+55 11 95555-3130",
	location: "São Paulo, SP",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/andre-siqueira-estrategia",
			link: "https://example.com",
		},
	],
	summary:
		"**Estrategista de produto com doze anos de experiência em consultoria de gestão e fintech.** Avalio mercados, calculo business cases e transformo tudo em roadmaps com apostas claras. Hoje desenho produtos de crédito que levam R$ 1 bilhão por ano a pequenas empresas.",
	experience: [
		{
			company: "Ponte Crédito",
			position: "Head de Estratégia de Produto",
			location: "São Paulo",
			period: "06/2023 – Atual",
			bullets: [
				"Estratégia de antecipação de recebíveis e capital de giro; volume anual de R$ 280 milhões para R$ 1 bilhão.",
				"Implantei precificação por risco; inadimplência 90 dias caiu de 4,1% para 2,6%, com 18% mais aprovações.",
			],
		},
		{
			company: "Consultoria Três Barras",
			position: "Gerente de Projetos",
			location: "São Paulo & Lisboa",
			period: "09/2019 – 05/2023",
			bullets: [
				"Liderei onze projetos para bancos, seguradoras e meios de pagamento com até 8 consultores.",
				"Desenhei o crédito digital de um banco regional; carteira PME cresceu 27% no primeiro ano.",
			],
		},
		{
			company: "Consultoria Três Barras",
			position: "Analista, depois Consultor",
			location: "São Paulo",
			period: "08/2013 – 06/2018",
			bullets: ["Modelos de mercado e programas de custos para 15 empresas; um economizou R$ 65 milhões por ano."],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "MBA",
			area: "Gestão Geral",
			location: "Fontainebleau & Singapura",
			period: "2018 – 2019",
		},
		{
			school: "Fundação Getulio Vargas (EAESP)",
			degree: "Bacharelado",
			area: "Administração de Empresas",
			grade: "CR 8,6",
			location: "São Paulo",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Estratégia",
			keywords: ["Análise de Mercado", "Business Case", "Precificação", "OKR"],
		},
		{
			name: "Fintech & Risco",
			keywords: ["Risco de Crédito", "Unit Economics", "Regulação Bacen"],
		},
		{
			name: "Ferramentas",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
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
			language: "Francês",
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
