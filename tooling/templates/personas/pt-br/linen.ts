import type { Persona } from "../persona";

/** Linen: an architect and lecturer in Porto Alegre. */
export const linen: Persona = {
	name: "Arq. Gustavo Weber Lacerda",
	headline: "Arquiteto & Professor · Edificações Sustentáveis",
	email: "gustavo.lacerda@example.com",
	phone: "+55 51 95555-8019",
	location: "Porto Alegre, RS",
	website: {
		url: "https://example.com",
		label: "gustavolacerda.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/gustavo-lacerda-arquiteto",
			link: "https://example.com",
		},
	],
	summary:
		"**Arquiteto registrado no CAU com dez anos de prática** em habitação, escolas e pequenos edifícios públicos. Projeto pensando primeiro no clima: ventilação cruzada, beirais que sombreiam e materiais locais, testados com simulações de luz natural e energia. Também dou aulas de ateliê de projeto.",
	experience: [
		{
			company: "Arquitetura Telhado Cinco",
			position: "Coordenador de Projetos e Sócio",
			location: "Porto Alegre",
			period: "09/2020 – Atual",
			bullets: [
				"Coordeno equipe de seis pessoas em 14 projetos somando 21.500 m², do estudo à entrega.",
				"Consumo de energia para climatização caiu em média 32%.",
				"Migrei o escritório para o Revit; quatro revisões de prancha por projeto, não nove.",
			],
		},
		{
			company: "Faculdade de Arquitetura Guaíba",
			position: "Professor Horista, Arquitetura e Urbanismo",
			location: "Porto Alegre",
			period: "02/2021 – Atual",
			bullets: [
				"Ateliê de projeto e conforto ambiental para 70 alunos por semestre, avaliação docente 4,7/5.",
				"Orientei 18 TFGs; três finalistas em concurso nacional.",
			],
		},
		{
			company: "Escritório Cinco Portas",
			position: "Arquiteto",
			location: "São Paulo",
			period: "08/2014 – 07/2018",
			bullets: [
				"Projeto de três edifícios residenciais com 38.000 m² numa equipe de 12 pessoas.",
				"Obra de um hotel com 64 quartos em Paraty.",
			],
		},
	],
	projects: [
		{
			name: "Campus Técnico Lagoa dos Patos",
			period: "2024",
			description: "3.800 m² para 600 alunos; ventilação natural, meta de certificação AQUA.",
		},
		{
			name: "Biblioteca Beira do Arroio",
			period: "2022",
			description:
				"Biblioteca de bairro com 260 m² em madeira de reflorestamento e tijolo reciclado, por R$ 2,4 milhões.",
		},
		{
			name: "Casa na Encosta, Canela",
			period: "2021",
			description: "420 m² sobre pilotis; 40% menos energia da rede que a casa antiga.",
		},
	],
	education: [
		{
			school: "Technische Universiteit Delft",
			degree: "Mestrado",
			area: "Arquitetura e Tecnologia da Construção",
			grade: "cum laude",
			location: "Delft, Países Baixos",
			period: "2018 – 2020",
		},
		{
			school: "Universidade Federal do Rio Grande do Sul",
			degree: "Bacharelado",
			area: "Arquitetura e Urbanismo",
			grade: "CR 8,7",
			location: "Porto Alegre",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Software",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Métodos",
			keywords: ["Projeto Bioclimático", "Simulação de Luz Natural", "Coordenação BIM", "Gestão de Contratos"],
		},
	],
	certifications: [
		{
			title: "Arquiteto e Urbanista registrado",
			issuer: "Conselho de Arquitetura e Urbanismo (CAU/RS)",
			date: "2015",
		},
		{
			title: "Certified Passive House Designer",
			issuer: "Passive House Institute",
			date: "2021",
		},
		{
			title: "Autodesk Certified Professional: Revit",
			issuer: "Autodesk",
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
			language: "Alemão",
			fluency: "Avançado",
			level: 4,
		},
	],
	awards: [
		{
			title: "Vencedor, Edifício Público",
			awarder: "Prêmio Construção Verde do Sul",
			date: "2023",
		},
		{
			title: "Finalista, Jovem Arquiteto",
			awarder: "Fórum de Arquitetura Pampa",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
