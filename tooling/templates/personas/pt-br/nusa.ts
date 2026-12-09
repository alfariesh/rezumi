import type { Persona } from "../persona";

/** Nusa: a performance marketer in Goiânia. */
export const nusa: Persona = {
	name: "Amanda Ferreira Rocha",
	headline: "Gerente de Marketing Digital · Performance & Social",
	email: "amanda.rocha@example.com",
	phone: "+55 62 95555-1121",
	location: "Goiânia, GO",
	website: {
		url: "https://example.com",
		label: "amandarocha.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/amanda-rocha-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@amanda.rocha.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Gerente de marketing digital com quatro anos de experiência em mídia paga, conteúdo e redes sociais para marcas de consumo.** Planejo campanhas com metas claras, testo criativos novos toda semana e levo a verba para onde vende. Já gerenciei R$ 7 milhões em mídia.",
	experience: [
		{
			company: "Móveis Canto Saudade",
			position: "Gerente de Marketing Digital",
			location: "Goiânia",
			period: "03/2024 – Atual",
			bullets: [
				"Gestão de Meta, Google e TikTok Ads com verba de R$ 180 mil por mês; ROAS subiu de 2,9 para 4,6 em um ano.",
				"Testes semanais com 25 criativos novos; custo por compra caiu 38%.",
				"Instagram e TikTok de 40 mil para 210 mil seguidores.",
			],
		},
		{
			company: "Agência Passarela",
			position: "Analista de Marketing Digital",
			location: "Goiânia",
			period: "09/2022 – 02/2024",
			bullets: [
				"Mídia de nove clientes de alimentação, educação e imóveis, com verba de R$ 1,3 milhão por ano.",
				"Custo por lead de uma incorporadora caiu de R$ 150 para R$ 65 com novas landing pages.",
			],
		},
		{
			company: "Doces da Vó Lurdes",
			position: "Estagiária de Mídias Sociais",
			location: "Anápolis",
			period: "01/2022 – 05/2022",
			bullets: ["Escrevi e agendei 150 posts; pedidos online subiram 60% durante o estágio."],
		},
	],
	education: [
		{
			school: "Universidade Federal de Goiás",
			degree: "Bacharelado",
			area: "Publicidade e Propaganda",
			grade: "Média 8,6",
			location: "Goiânia",
			period: "2018 – 2022",
		},
	],
	skills: [
		{
			name: "Mídia Paga",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Conteúdo & Social",
			keywords: ["Copywriting", "Vídeo Curto", "CapCut", "Canva"],
		},
		{
			name: "Análise",
			keywords: ["GA4", "Looker Studio", "Testes A/B", "Excel"],
		},
	],
	certifications: [
		{
			title: "Google Ads Search Certification",
			issuer: "Google",
			date: "2024",
		},
		{
			title: "Meta Certified Digital Marketing Associate",
			issuer: "Meta",
			date: "2023",
		},
		{
			title: "Google Analytics Certification",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2023",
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
			fluency: "Avançado",
			level: 4,
		},
		{
			language: "Espanhol",
			fluency: "Intermediário",
			level: 3,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
