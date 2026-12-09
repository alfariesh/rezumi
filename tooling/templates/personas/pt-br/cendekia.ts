import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at Universidade Federal do Rio Grande do Norte in Natal. */
export const cendekia: Persona = {
	name: "Profa. Dra. Ana Cláudia Medeiros",
	headline: "Professora Associada · Ecologia Marinha",
	email: "anaclaudia.medeiros@example.com",
	phone: "+55 84 95555-8013",
	location: "Natal, RN",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0002-5558-3105",
			link: "https://example.com",
		},
	],
	summary: "**Ecóloga marinha que estuda pradarias de capim-agulha no litoral potiguar.** Doze anos de campo.",
	experience: [
		{
			company: "Universidade Federal do Rio Grande do Norte",
			position: "Professora Associada, Departamento de Oceanografia",
			location: "Natal",
			period: "2023 – Atual",
			bullets: [
				"Coordeno o grupo de ecologia costeira: 14 doutorandos e mestrandos, 22 estações de monitoramento.",
				"Ensino ecologia marinha e bioestatística a 160 alunos por ano; orientei 40 trabalhos.",
			],
		},
		{
			company: "Universidade Federal do Rio Grande do Norte",
			position: "Professora Adjunta",
			location: "Natal",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universidade de São Paulo",
			degree: "Doutorado",
			area: "Oceanografia Biológica",
			location: "São Paulo",
			period: "2012 – 2016",
			description: "Tese: Tolerância térmica de fanerógamas marinhas sob turbidez prolongada.",
		},
		{
			school: "Universidade Federal de Pernambuco",
			degree: "Mestrado",
			area: "Oceanografia",
			grade: "CR 9,5",
			location: "Recife",
			period: "2010 – 2012",
			description: "Dissertação: Replantio de capim-agulha na baía de Tamandaré.",
		},
		{
			school: "Universidade Federal do Ceará",
			degree: "Bacharelado",
			area: "Ciências Biológicas",
			grade: "CR 9,0",
			location: "Fortaleza",
			period: "2007 – 2010",
		},
	],
	publications: [
		{
			title: "A turbidez determina a mortalidade de capim-agulha no litoral potiguar",
			publisher: "Revista de Ecologia Costeira do Nordeste 14(2)",
			date: "2025",
			description: "Com R. Galvão, D. Teixeira e J. Lobo",
		},
		{
			title: "Transectos fotográficos com voluntários: monitoramento barato em águas rasas",
			publisher: "Costa e Mar 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Halodule wrightii across a turbidity gradient",
			publisher: "South Atlantic Shelf Ecology Letters 31(4)",
			date: "2022",
		},
		{
			title: "Recuperação de estoques pesqueiros após a onda de calor de 2016",
			publisher: "Estudos do Mar Potiguar 7(1)",
			date: "2022",
			description: "Com R. Galvão (autor principal) e B. Tenório",
		},
		{
			title: "Proteção turva: fanerógamas sob sedimentação crônica",
			publisher: "Revista de Ecologia Costeira do Nordeste 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Pradarias Marinhas e Mudanças Climáticas (Coordenadora)",
			awarder: "Fundo Costa Azul de Pesquisa · R$ 1,3 milhão",
			date: "2023 – 2026",
		},
		{
			title: "Pescadores como Observadores da Costa (Coordenadora)",
			awarder: "Fundação Estudos do Mar Potiguar · R$ 460 mil",
			date: "2021 – 2023",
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
	],
	titles: {
		awards: "Projetos Financiados",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
