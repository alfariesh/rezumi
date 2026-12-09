import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in São Paulo. */
export const graphite: Persona = {
	name: "Thiago Monteiro Sampaio",
	headline: "Engineering Manager · Infraestrutura de Pagamentos",
	email: "thiago.sampaio@example.com",
	phone: "+55 11 95555-3116",
	location: "São Paulo, SP",
	website: {
		url: "https://example.com",
		label: "thiagosampaio.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "thiago-sampaio-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "thiago-sampaio-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Engineering manager e ex-engenheiro backend com onze anos em fintech**, hoje responsável por um gateway que processa R$ 5,5 bilhões por mês. Dinheiro precisa chegar certo na primeira vez: APIs idempotentes, filas justas e auditoria sem drama.",
	experience: [
		{
			company: "Tostão Pagamentos",
			position: "Engineering Manager, Core de Pagamentos",
			location: "São Paulo",
			period: "02/2023 – Atual",
			bullets: [
				"18 engenheiros em três times de cartão, Pix e repasse a lojistas; oito contratações, três promoções.",
				"Disponibilidade da API subiu de 99,90% para 99,98% e minutos de incidente caíram 70%.",
				"Levei 40 serviços pelo PCI DSS 4.0 sem achados graves.",
			],
		},
		{
			company: "Tostão Pagamentos",
			position: "Engenheiro Backend Sênior",
			location: "São Paulo",
			period: "03/2020 – 01/2023",
			bullets: [
				"Ledger de partidas dobradas em Go e PostgreSQL para 2 milhões de transações/dia; conciliação em quatro horas, não três dias.",
				"Migrei a liquidação para Kafka; lojistas passaram a receber no mesmo dia.",
			],
		},
		{
			company: "Crédito Pedra Branca",
			position: "Engenheiro Backend",
			location: "Curitiba",
			period: "08/2015 – 02/2020",
			bullets: [
				"APIs de concessão e cobrança em Java para 600 mil tomadores.",
				"Criei regras antifraude; barrei R$ 9,6 milhões em pedidos suspeitos no primeiro ano.",
			],
		},
	],
	education: [
		{
			school: "Universidade Tecnológica Federal do Paraná",
			degree: "Bacharelado",
			area: "Engenharia de Computação",
			grade: "CR 8,2",
			location: "Curitiba",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Backend",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Pagamentos",
			keywords: ["Ledger & Conciliação", "ISO 20022", "Pix", "PCI DSS"],
		},
		{
			name: "Plataforma",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Liderança",
			keywords: ["Contratação", "Gestão de Incidentes", "Mentoria", "OKR"],
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "PCI Professional (PCIP)",
			issuer: "PCI Security Standards Council",
			date: "2023",
		},
		{
			title: "Liderança em Engenharia de Software",
			issuer: "Escola de Tecnologia Vila Olímpia",
			date: "2024",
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
			level: 5,
		},
		{
			language: "Espanhol",
			fluency: "Avançado",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
