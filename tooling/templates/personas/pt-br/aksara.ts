import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in São Paulo. */
export const aksara: Persona = {
	name: "Luana Ferraz Tavares",
	headline: "Editora de Reportagem & Estrategista de Conteúdo",
	email: "luana.tavares@example.com",
	phone: "+55 11 95555-8117",
	location: "São Paulo, SP",
	website: {
		url: "https://example.com",
		label: "luanatavares.example",
	},
	summary:
		"Cuido de reportagens longas sobre cidades, comida e as pessoas que movem as duas, e garanto que elas cheguem a quem lê. Em dez anos, saí da redação de um jornal regional para a chefia de reportagem de uma revista que alcança 2,3 milhões de pessoas por mês: impresso, site e podcast.",
	experience: [
		{
			company: "Revista Varanda Alta",
			position: "Editora-chefe de Reportagem & Estrategista de Conteúdo",
			location: "São Paulo",
			period: "02/2022 – Atual",
			bullets: [
				"Coordeno seis repórteres e dois fotógrafos; encomendo e edito dez reportagens longas por mês.",
				"Pauta guiada por dados de leitura; tempo médio de leitura subiu de 2:40 para 6:15 minutos.",
				"Criei e apresento o podcast semanal Banco de Praça, com 45 mil ouvintes por mês.",
				"Lancei a newsletter paga: 18 mil assinaturas no primeiro ano.",
			],
		},
		{
			company: "Jornal Maré Mansa",
			position: "Repórter",
			location: "Salvador",
			period: "06/2018 – 01/2022",
			bullets: [
				"Mais de 60 reportagens sobre vida urbana e serviços públicos; três citadas em sessões da Câmara.",
				"Criei o guia de SEO e títulos da redação; o tráfego de busca das reportagens dobrou.",
			],
		},
		{
			company: "Tribuna do Planalto Baixo",
			position: "Estagiária, depois Repórter",
			location: "Goiânia",
			period: "08/2015 – 05/2018",
			bullets: ["Cultura, educação e política local para o diário, quatro matérias por semana."],
		},
	],
	publications: [
		{
			title: "A rua que alaga duas vezes por ano",
			publisher: "Revista Varanda Alta",
			date: "09/2024",
			description: "Enchentes num bairro às margens do rio Tamanduateí.",
		},
		{
			title: "O último turno da padaria da esquina",
			publisher: "Revista Varanda Alta",
			date: "03/2023",
			description: "Um ano numa padaria de família com 70 anos.",
		},
	],
	education: [
		{
			school: "Universidade Federal da Bahia",
			degree: "Bacharelado",
			area: "Jornalismo",
			grade: "CR 8,7",
			location: "Salvador",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Edição",
			keywords: ["Edição de texto", "Pauta", "Checagem"],
		},
		{
			name: "Estratégia",
			keywords: ["Calendário editorial", "SEO", "Google Analytics"],
		},
		{
			name: "Áudio",
			keywords: ["Roteiro", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Melhor Reportagem",
			awarder: "Prêmio Páginas da Metrópole",
			date: "2024",
		},
		{
			title: "Finalista, Jornalismo Local",
			awarder: "Encontro de Repórteres da Cidade",
			date: "2020",
		},
	],
	titles: {
		publications: "Reportagens em destaque",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
