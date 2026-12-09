import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Londrina. */
export const jejak: Persona = {
	name: "Fernanda Kowalski Ramos",
	headline: "Engineering Manager · Plataforma Agro",
	email: "fernanda.ramos@example.com",
	phone: "+55 43 95555-7021",
	location: "Londrina, PR",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/fernanda-ramos-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/fernanda-ramos-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Engineering manager que começou como estagiária escrevendo relatórios em SQL** e cresceu por backend e plataforma. Lidero dois times de pedidos e pagamentos para 48 mil produtores rurais, com deploys tranquilos e responsabilidades claras.",
	experience: [
		{
			company: "Semente Digital",
			position: "Engineering Manager",
			location: "Londrina",
			period: "01/2023 – Atual",
			bullets: [
				"14 engenheiros em dois times de pedidos e pagamentos.",
				"De um para 30 deploys por semana; taxa de falha de mudanças caiu de 14% para 4%.",
				"Contratei nove pessoas e promovi quatro; 93% ficam mais de um ano.",
			],
		},
		{
			company: "Semente Digital",
			position: "Engenheira de Software Sênior",
			location: "Londrina",
			period: "03/2021 – 12/2022",
			bullets: [
				"Reescrevi o sistema de pagamentos em Go; pagamentos errados caíram de 2,1% para 0,2%.",
				"Migrei 22 serviços para Kubernetes sem indisponibilidade.",
			],
		},
		{
			company: "Estante Nuvem",
			position: "Engenheira de Software Sênior",
			location: "Curitiba",
			period: "07/2018 – 02/2021",
			bullets: [
				"Busca de 2 milhões de e-books; p95 caiu de 900 para 120 ms.",
				"Quebrei o monólito em cinco serviços; três times passaram a fazer deploy sozinhos.",
				"Mentorei seis engenheiros júnior e criei as revisões de design.",
			],
		},
		{
			company: "Pombo Correio Sistemas",
			position: "Engenheira de Software",
			location: "Maringá",
			period: "08/2015 – 06/2018",
			bullets: [
				"APIs em Java e PostgreSQL para matrículas escolares em onze municípios.",
				"Primeiros testes automatizados, 70% de cobertura.",
			],
		},
		{
			company: "Pombo Correio Sistemas",
			position: "Estagiária de Engenharia de Software",
			location: "Maringá",
			period: "01/2015 – 07/2015",
			bullets: ["Automatizei 12 relatórios mensais em SQL."],
		},
	],
	education: [
		{
			school: "Universidade Federal do Paraná",
			degree: "Mestrado",
			area: "Informática (meio período)",
			grade: "Conceito A",
			location: "Curitiba",
			period: "2019 – 2021",
		},
		{
			school: "Universidade Estadual de Maringá",
			degree: "Bacharelado",
			area: "Ciência da Computação",
			grade: "CR 8,1",
			location: "Maringá",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Oficina de Código Comunitária",
			location: "Londrina",
			period: "2019 – Atual",
			description: "Mentora; acompanhei 40 mulheres em transição de carreira para desenvolvimento de software.",
		},
	],
	skills: [
		{
			name: "Técnico",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Liderança",
			keywords: ["Contratação", "Plano de Carreira", "Post-mortems", "OKR"],
		},
		{
			name: "Execução",
			keywords: ["Scrum", "Métricas DORA", "Roadmap"],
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
			language: "Polonês",
			fluency: "Intermediário",
			level: 3,
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Trilhas",
		},
		{
			name: "Aulas de programação para crianças",
		},
		{
			name: "Ciclismo",
		},
	],
	titles: {
		volunteer: "Trabalho Voluntário",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
