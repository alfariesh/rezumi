import type { Persona } from "../persona";

/** Marquee: a creative producer in Rio de Janeiro. */
export const marquee: Persona = {
	name: "Vinícius Araújo Peixoto",
	headline: "Produtor Criativo · Cinema & Branded Content",
	email: "vinicius.peixoto@example.com",
	phone: "+55 21 95555-3149",
	location: "Rio de Janeiro, RJ",
	website: {
		url: "https://example.com",
		label: "viniciuspeixoto.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "vpeixoto.filmes",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@vpeixoto",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "vpeixoto",
			url: "https://example.com",
		},
	],
	summary:
		"**Produtor criativo que leva ideias à tela no prazo e dentro do orçamento.** Onze anos com videoclipes, curtas e campanhas de marca: mais de 90 produções com orçamentos de até R$ 1,3 milhão. Monto equipes, encontro locações e mantenho diretor, cliente e gravadora na mesma página.",
	experience: [
		{
			company: "Filmes Claquete Torta",
			position: "Produtor Criativo Sênior",
			location: "Rio de Janeiro",
			period: "02/2022 – Atual",
			bullets: [
				"25 campanhas e clipes por ano para telecom, alimentos e gravadoras, com verbas de R$ 80 mil a R$ 1,3 milhão.",
				"96% dos projetos dentro do orçamento; margem subiu de 18% para 27%.",
				"Montei uma rede de 140 freelancers em seis cidades; uma semana a menos de pré-produção por filmagem.",
			],
		},
		{
			company: "Produtora Luz da Varanda",
			position: "Produtor",
			location: "Rio de Janeiro",
			period: "03/2018 – 01/2022",
			bullets: [
				"Produzi 38 videoclipes; onze passaram de 10 milhões de views.",
				"Respondi pela primeira série de curtas da produtora: três filmes, dois em festivais internacionais.",
			],
		},
		{
			company: "Produtora Dezesseis Léguas",
			position: "Coordenador de Produção",
			location: "Niterói",
			period: "07/2015 – 02/2018",
			bullets: ["Coordenei mais de 60 filmagens publicitárias, de licenças e elenco à pós-produção."],
		},
	],
	projects: [
		{
			name: "Volta ao Lago, curta-metragem",
			period: "2025",
			description: "Drama de 19 minutos rodado em Furnas; exibido em 14 festivais, dois prêmios.",
		},
		{
			name: "Campanha Vozes do Interior",
			period: "2024",
			description:
				"Campanha documental em seis cidades pequenas para uma operadora; 28 milhões de views, lembrança de marca +19 pontos.",
		},
	],
	education: [
		{
			school: "Universidade Federal Fluminense",
			degree: "Bacharelado",
			area: "Cinema e Audiovisual",
			grade: "CR 8,2",
			location: "Niterói",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Produção",
			keywords: ["Orçamento", "Ordem do Dia", "Equipe", "Locações"],
		},
		{
			name: "Criação",
			keywords: ["Tratamento", "Casting", "Pitch"],
		},
		{
			name: "Ferramentas",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Melhor Curta-Metragem",
			awarder: "Festival Beira-Lago",
			date: "2025",
		},
		{
			title: "Prata, Ofício",
			awarder: "Propaganda do Sul",
			date: "2024",
		},
		{
			title: "Melhor Videoclipe",
			awarder: "Prêmio Imagem & Som",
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
			language: "Espanhol",
			fluency: "Intermediário",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
