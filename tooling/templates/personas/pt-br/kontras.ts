import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in São Paulo. */
export const kontras: Persona = {
	name: "Caio Henrique Batista",
	headline: "Diretor de Arte & Motion Designer",
	email: "caio.batista@example.com",
	phone: "+55 11 95555-3134",
	location: "São Paulo, SP",
	website: {
		url: "https://example.com",
		label: "caiobatista.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/caio-batista-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/caio-batista-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Diretor de arte e motion designer com nove anos de experiência em design e publicidade**, de anúncios de seis segundos a fachadas de LED com 60 metros de largura. Levo a ideia do primeiro rascunho ao render final e uno animação, ilustração e 3D numa linguagem visual forte. Mais de 120 milhões de visualizações em TV, internet e mídia exterior.",
	experience: [
		{
			company: "Estúdio Pião Vermelho",
			position: "Diretor de Arte",
			location: "São Paulo",
			period: "04/2022 – Atual",
			bullets: [
				"Lidero sete designers e animadores para nove clientes fixos de telecom, bancos e bens de consumo.",
				"Campanha de fim de ano de uma operadora: 48 milhões de views, lembrança de marca subiu 22 pontos.",
				"Criei um kit de motion em After Effects e Cinema 4D; do storyboard ao corte em 9 dias, não 15.",
			],
		},
		{
			company: "Estúdio Kombi",
			position: "Motion Designer Sênior",
			location: "São Paulo",
			period: "01/2019 – 03/2022",
			bullets: [
				"Animei mais de 140 filmes de TV e internet para 30 clientes.",
				"Estruturei a produção 3D com Cinema 4D e Redshift, 30% da receita em 2021.",
			],
		},
		{
			company: "Portal Notícias do Outro Lado",
			position: "Designer Gráfico",
			location: "Osasco",
			period: "08/2017 – 12/2018",
			bullets: ["Artes diárias e vídeos curtos para o portal; Instagram de 80 mil para 410 mil seguidores."],
		},
	],
	projects: [
		{
			name: "Fachada LED Luz da Paulista",
			period: "2025",
			description:
				"Loop 3D de dois minutos para o aniversário de um banco, visto por 2,3 milhões de pessoas por semana.",
		},
		{
			name: "Série Ditados em Movimento",
			period: "2023",
			description: "30 ditados populares animados; 1,4 milhão de views no Instagram e no Vimeo.",
		},
	],
	education: [
		{
			school: "Universidade Anhembi Morumbi",
			degree: "Bacharelado",
			area: "Design de Animação",
			grade: "CR 8,6",
			location: "São Paulo",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Direção de Arte",
			keywords: ["Conceito de Campanha", "Storyboard", "Tipografia"],
		},
		{
			name: "Motion",
			keywords: ["Animação 2D", "3D & CGI", "Tipografia Cinética"],
		},
		{
			name: "Ferramentas",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Ouro, Motion Graphics",
			awarder: "Festival de Publicidade Baía de Guanabara",
			date: "2025",
		},
		{
			title: "Melhor Abertura",
			awarder: "Mostra Quadro a Quadro da Capital",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
