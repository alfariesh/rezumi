import type { Persona } from "../persona";

/** Sekar: a textile designer and natural dye researcher in Caicó. */
export const sekar: Persona = {
	name: "Maria Clara Dantas Fontes",
	headline: "Designer Têxtil & Pesquisadora de Tingimento Natural",
	email: "mariaclara.fontes@example.com",
	phone: "+55 84 95555-4040",
	location: "Caicó, RN",
	website: {
		url: "https://example.com",
		label: "mariaclaradantas.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@mariaclara.textil",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/mariaclara-dantas-textil",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer têxtil que leva tingimento vegetal e tecelagem manual para coleções contemporâneas.** Há dez anos trabalho com bordadeiras e tecelãs do Seridó e do Cariri, criando padronagens e paletas para moda e decoração e documentando suas técnicas. Também ensino e pesquiso.",
	experience: [
		{
			company: "Ateliê Urucum & Anil",
			position: "Fundadora e Designer Têxtil Principal",
			location: "Caicó",
			period: "06/2021 – Atual",
			bullets: [
				"Quatro coleções por ano com 22 tecelãs e tintureiras; faturamento triplicou desde 2022.",
				"Desenvolvi 14 corantes de urucum, anil e casca de angico com solidez à lavagem grau 4.",
			],
		},
		{
			company: "Escola de Ofícios Sertão Alto",
			position: "Professora de Design Têxtil",
			location: "Caicó",
			period: "02/2022 – Atual",
			bullets: [
				"Técnicas de tingimento e design de superfície para 60 alunos por semestre.",
				"Coordenei estudo de dois anos sobre 120 bordados antigos do Seridó (R$ 250 mil).",
			],
		},
		{
			company: "Estúdio Cinco Becos",
			position: "Designer Têxtil",
			location: "São Paulo",
			period: "08/2016 – 05/2021",
			bullets: ["Estampas e tecidos para onze coleções em 45 lojas."],
		},
	],
	projects: [
		{
			name: "Acervo do Bordado do Seridó",
			period: "2024 – 2025",
			description: "340 peças de família fotografadas e catalogadas; 18 mil visitas ao acervo online aberto.",
		},
		{
			name: "Cor da Terra, exposição individual",
			period: "2023",
			description: "20 obras com tingimento vegetal na Galeria Assoalho; 12 vendidas.",
		},
	],
	education: [
		{
			school: "Universidade Federal de Pernambuco",
			degree: "Mestrado",
			area: "Design",
			location: "Recife",
			period: "2014 – 2016",
			description: "Dissertação: Solidez de cor da casca de angico em algodão e seda.",
		},
		{
			school: "Universidade Federal do Rio Grande do Norte",
			degree: "Bacharelado",
			area: "Design (Têxtil)",
			grade: "IRA 8,8",
			location: "Natal",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Design Têxtil",
			keywords: ["Tecelagem Manual", "Desenvolvimento de Padronagem", "Design de Superfície"],
		},
		{
			name: "Cor",
			keywords: ["Corantes Vegetais", "Anil", "Testes de Solidez"],
		},
		{
			name: "Pesquisa",
			keywords: ["Documentação de Campo", "Entrevistas", "Acervo"],
		},
		{
			name: "Ferramentas",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Ouro, Artesanato Têxtil",
			awarder: "Prêmio Fio do Sertão",
			date: "2025",
		},
		{
			title: "Melhor Jovem Designer",
			awarder: "Semana do Tecido Nordestino",
			date: "2022",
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
			language: "Francês",
			fluency: "Básico",
			level: 2,
		},
	],
	interests: [
		{
			name: "Bordado",
		},
		{
			name: "Rabeca",
		},
		{
			name: "Horta de tintureira",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
