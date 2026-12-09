import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for Indigenous languages in Manaus. */
export const tepi: Persona = {
	name: "Davi Monteiro Baré",
	headline: "Pesquisador em Aprendizado de Máquina · Línguas Indígenas",
	email: "davi.bare@example.com",
	phone: "+55 92 95555-8039",
	location: "Manaus, AM",
	website: {
		url: "https://example.com",
		label: "davibare.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/davi-bare-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5559-0238",
			link: "https://example.com",
		},
	],
	summary:
		"**Pesquisador de modelos de linguagem que também entendem nheengatu, tikuna e outras línguas indígenas da Amazônia.** Nove anos em pesquisa e produção de PLN, da tradução automática ao reconhecimento de fala. Meus modelos atendem 4 milhões de requisições por dia, e meus conjuntos de dados abertos são usados por mais de 30 grupos de pesquisa.",
	experience: [
		{
			company: "Laboratório de IA Vaga-Lume",
			position: "Cientista Pesquisador Sênior, PLN",
			location: "Manaus",
			period: "01/2023 – Atual",
			bullets: [
				"Lidero time de cinco pessoas num modelo de 7 bilhões de parâmetros em 12 línguas indígenas; 9 pontos acima de modelos abertos equivalentes.",
				"Publiquei o benchmark AmazoniaEval, com 40 tarefas, usado por 30 universidades e laboratórios.",
			],
		},
		{
			company: "Tecnologia de Fala Igarapé",
			position: "Cientista Aplicado, Fala",
			location: "São Paulo",
			period: "03/2020 – 12/2022",
			bullets: [
				"Reconhecimento de fala para nheengatu e tikuna; taxa de erro de palavras caiu de 31% para 14%.",
				"Coletei 6.000 horas de áudio de 1.900 falantes remunerados.",
			],
		},
		{
			company: "Universidade Federal do Amazonas",
			position: "Assistente de Pesquisa, Linguística Computacional",
			location: "Manaus",
			period: "09/2017 – 02/2020",
			bullets: ["Corpus paralelo aberto português–nheengatu com 2 milhões de frases."],
		},
	],
	publications: [
		{
			title: "AmazoniaEval: a benchmark for language models in twelve Indigenous languages",
			publisher: "Conferência de Línguas Minoritárias das Américas 2025",
			date: "2025",
			description: "Primeiro autor, com S. Hamdan, N. Lima e M. Tavares",
		},
		{
			title: "Tokens baratos, modelos justos: vocabulário para o nheengatu",
			publisher: "Revista de Línguas Minoritárias e Tecnologia 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Nheengatu and Tikuna",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "Universidade Estadual de Campinas",
			degree: "Mestrado",
			area: "Ciência da Computação (Inteligência Artificial)",
			grade: "Conceito A",
			location: "Campinas",
			period: "2015 – 2017",
		},
		{
			school: "Universidade Federal do Amazonas",
			degree: "Bacharelado",
			area: "Ciência da Computação",
			grade: "CR 8,9",
			location: "Manaus",
			period: "2012 – 2015",
		},
	],
	skills: [
		{
			name: "Pesquisa",
			keywords: ["Modelos de Linguagem", "Tradução Automática", "Reconhecimento de Fala", "Avaliação"],
		},
		{
			name: "Técnico",
			keywords: ["Destilação", "Pipelines de Dados", "MLOps"],
		},
		{
			name: "Ferramentas",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Conferência de Línguas Minoritárias das Américas",
			date: "2025",
		},
		{
			title: "Bolsa Jovem Pesquisador",
			awarder: "Fundação Diversidade Linguística Rio Negro · R$ 200 mil",
			date: "2024",
		},
		{
			title: "Bolsa de Mestrado",
			awarder: "Fundo Educacional Alto Solimões",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Português",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Nheengatu",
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
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
