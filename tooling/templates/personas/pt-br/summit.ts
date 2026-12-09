import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Rio de Janeiro. */
export const summit: Persona = {
	name: "Dr. Roberto Accioly Pimentel",
	headline: "Diretor Financeiro (CFO) · Energia & Bens de Consumo",
	email: "roberto.pimentel@example.com",
	phone: "+55 21 95555-7012",
	location: "Rio de Janeiro, RJ",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/roberto-pimentel-cfo",
			link: "https://example.com",
		},
	],
	summary:
		"**Diretor financeiro com 25 anos em empresas listadas de energia e consumo.** Liderei o IPO de uma geradora, refinanciei R$ 3,5 bilhões em dívida e cortei R$ 280 milhões em custos.",
	experience: [
		{
			company: "Geradora Cachoeira Mansa S.A.",
			position: "Diretor Financeiro (CFO)",
			location: "Rio de Janeiro",
			period: "01/2019 – Atual",
			bullets: [
				"Liderei o IPO de 2021 na B3, R$ 1,1 bilhão no topo da faixa indicativa.",
				"Refinanciei R$ 3,5 bilhões em dívida: prazo de 12 anos, custo 180 bps menor.",
				"Financiei 1,4 GW em projetos (40% renováveis) com empréstimos verdes e JVs.",
				"Respondo por finanças, tributos, tesouraria e RI, com 140 pessoas.",
			],
		},
		{
			company: "Alimentos Várzea Dourada S.A.",
			position: "Diretor de Finanças",
			location: "Campinas",
			period: "03/2013 – 12/2018",
			bullets: [
				"Programa de custos em nove fábricas: R$ 200 milhões; margem EBITDA de 11% a 15%.",
				"Reduzi o capital de giro em R$ 280 milhões; primeira debênture de R$ 500 milhões.",
			],
		},
		{
			company: "Agro Comércio Costa Oeste",
			position: "Tesoureiro Corporativo",
			location: "Paranaguá",
			period: "07/2007 – 02/2013",
			bullets: [
				"Criei a tesouraria central para 22 empresas; hedge de R$ 1,2 bilhão em receitas de exportação por ano.",
			],
		},
		{
			company: "Haddad, Lobo & Associados Auditores",
			position: "Auditor até Supervisor de Auditoria",
			location: "São Paulo",
			period: "09/2000 – 06/2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Fundação Getulio Vargas (EBAPE)",
			degree: "Doutorado",
			area: "Administração, ênfase em Finanças",
			location: "Rio de Janeiro",
			period: "2005 – 2007",
		},
		{
			school: "Universidade Federal do Rio de Janeiro",
			degree: "Bacharelado",
			area: "Ciências Contábeis",
			location: "Rio de Janeiro",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Instituto Ponte do Saber",
			location: "",
			period: "2016 – Atual",
			description: "Tesoureiro; 380 bolsas de estudo concedidas.",
		},
		{
			organization: "Conselho CFOs Transição",
			location: "",
			period: "2020 – Atual",
			description: "Membro do conselho consultivo.",
		},
	],
	certifications: [
		{
			title: "Contador registrado",
			issuer: "CRC-RJ",
			date: "2001",
		},
		{
			title: "Certified Treasury Professional",
			issuer: "Instituto de Tesouraria Guanabara",
			date: "2009",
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
	titles: {
		volunteer: "Conselhos & Voluntariado",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
