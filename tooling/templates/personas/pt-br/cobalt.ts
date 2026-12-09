import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Rio de Janeiro. */
export const cobalt: Persona = {
	name: "Patrícia Lemos Vasconcelos",
	headline: "Gerente Tributária · Fiscalização & Compliance",
	email: "patricia.vasconcelos@example.com",
	phone: "+55 21 95555-7033",
	location: "Rio de Janeiro, RJ",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/patricia-vasconcelos-tax",
			link: "https://example.com",
		},
	],
	summary:
		"**Especialista tributária com 14 anos de experiência em fiscalizações e compliance** em grupos de energia e mineração, hoje gerente tributária de um grupo de energia com receita de R$ 31 bilhões. Garanto obrigações em dia para 23 empresas e uma visão clara do risco fiscal para o conselho.",
	experience: [
		{
			company: "Grupo Energia Arrebol S.A.",
			position: "Gerente Tributária",
			location: "Rio de Janeiro",
			period: "01/2021 – Atual",
			bullets: [
				"Lidero 16 pessoas em IRPJ/CSLL, ICMS, PIS/Cofins e retenções; quatro anos sem obrigação em atraso.",
				"Conduzi 9 fiscalizações e 4 recursos no CARF; autuações reduzidas em R$ 450 milhões (71%).",
			],
		},
		{
			company: "Grupo Energia Arrebol S.A.",
			position: "Auditora Tributária Sênior, Auditoria Interna",
			location: "Rio de Janeiro",
			period: "03/2017 – 12/2020",
			bullets: [
				"Revisei 15 empresas por ano; recuperei R$ 72 milhões em créditos de ICMS.",
				"Escrevi o manual de auditoria tributária do grupo, padrão desde 2019.",
			],
		},
		{
			company: "Consultoria Tributária Pedra Lisa",
			position: "Assistente, depois Consultora Tributária",
			location: "Belo Horizonte",
			period: "08/2012 – 02/2017",
			bullets: ["Atendi 25 clientes de mineração, engenharia e silvicultura em apurações e fiscalizações."],
		},
	],
	education: [
		{
			school: "Fundação Getulio Vargas",
			degree: "Mestrado Profissional",
			area: "Direito Tributário",
			grade: "Nota 9,3",
			location: "Rio de Janeiro",
			period: "2015 – 2017",
		},
		{
			school: "Universidade Federal de Minas Gerais",
			degree: "Bacharelado",
			area: "Ciências Contábeis",
			grade: "CR 8,4",
			location: "Belo Horizonte",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Contadora registrada",
			issuer: "Conselho Regional de Contabilidade (CRC-RJ)",
			date: "2013",
		},
		{
			title: "Especialização em Tributação",
			issuer: "Instituto Brasileiro de Estudos Tributários",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Compliance Tributário",
			issuer: "Instituto de Risco Fiscal Guanabara",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Tributos",
			keywords: ["IRPJ/CSLL", "ICMS", "Preços de Transferência", "Contencioso"],
		},
		{
			name: "Governança",
			keywords: ["Matriz de Risco Fiscal", "COSO", "Relatórios ao Conselho"],
		},
		{
			name: "Sistemas",
			keywords: ["SAP S/4HANA", "SPED", "Power BI", "e-CAC"],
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
			language: "Espanhol",
			fluency: "Avançado",
			level: 4,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
