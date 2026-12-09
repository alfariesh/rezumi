import type { Persona } from "../persona";

/** Tenun: a town planner in an invented town in Mato Grosso. */
export const tenun: Persona = {
	name: "Débora Siqueira Campos",
	headline: "Urbanista · Infraestrutura & Uso do Solo",
	email: "debora.campos@example.com",
	phone: "+55 66 95555-8016",
	location: "Vila Taquaral do Norte, MT",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/debora-campos-urbanismo",
			link: "https://example.com",
		},
	],
	summary: "**Urbanista, oito anos em prefeitura**, unindo dados geoespaciais ao orçamento de infraestrutura.",
	experience: [
		{
			company: "Prefeitura Municipal de Vila Taquaral do Norte",
			position: "Chefe da Divisão de Infraestrutura",
			location: "Vila Taquaral do Norte",
			period: "04/2022 – Atual",
			bullets: [
				"Coordenei o capítulo de infraestrutura do Plano Diretor 2040 com nove secretarias.",
				"Painel GIS de 1.850 obras de vias, drenagem e água, usado nas reuniões de orçamento desde 2023.",
				"Obras prioritárias com recurso garantido passaram de 54% para 81% em dois orçamentos.",
			],
		},
		{
			company: "Prefeitura Municipal de Vila Taquaral do Norte",
			position: "Analista de Planejamento Urbano",
			location: "Vila Taquaral do Norte",
			period: "03/2018 – 03/2022",
			bullets: ["Conduzi audiências públicas em 12 bairros com cerca de 3 mil participantes por ano."],
		},
		{
			company: "Consultoria Traçado Urbano",
			position: "Urbanista Júnior",
			location: "Cuiabá",
			period: "09/2013 – 02/2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universidade Federal de Mato Grosso",
			degree: "Mestrado",
			area: "Planejamento Urbano e Regional (meio período)",
			grade: "Conceito A",
			location: "Cuiabá",
			period: "2019 – 2021",
		},
		{
			school: "Universidade Federal de Goiás",
			degree: "Bacharelado",
			area: "Arquitetura e Urbanismo",
			grade: "Média 8,2",
			location: "Goiânia",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{
			title: "Arquiteta e Urbanista registrada",
			issuer: "Conselho de Arquitetura e Urbanismo (CAU/MT)",
			date: "2014",
		},
		{
			title: "Facilitação de Participação Social",
			issuer: "Escola de Governo Municipal do Centro-Oeste",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Servidora Destaque",
			awarder: "Prefeitura Municipal de Vila Taquaral do Norte",
			date: "2024",
		},
		{
			title: "2º lugar, Inovação no Setor Público",
			awarder: "Rede de Cidades do Cerrado",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Planejamento",
			keywords: ["Plano Diretor", "Licenciamento", "EIV"],
		},
		{
			name: "Geoprocessamento",
			keywords: ["QGIS", "ArcGIS", "Mapeamento de Uso do Solo"],
		},
		{
			name: "Dados & Orçamento",
			keywords: ["Excel", "PPA e LOA", "Indicadores"],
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
			fluency: "Avançado",
			level: 0,
		},
		{
			language: "Espanhol",
			fluency: "Intermediário",
			level: 0,
		},
	],
	titles: {
		certifications: "Formação Complementar",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
