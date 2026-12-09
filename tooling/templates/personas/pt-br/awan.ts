import type { Persona } from "../persona";

/** Awan: a social media and community manager in Florianópolis. */
export const awan: Persona = {
	name: "Bianca Rezende Moraes",
	headline: "Gerente de Mídias Sociais & Comunidade",
	email: "bianca.moraes@example.com",
	phone: "+55 48 95555-4037",
	location: "Florianópolis, SC",
	details: [
		{
			icon: "instagram",
			text: "@bianca.moraes.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/bianca-moraes",
			link: "https://example.com",
		},
	],
	summary:
		"**Gerente de mídias sociais e comunidade com três anos de experiência em marcas de estilo de vida.** Planejo conteúdo que as pessoas salvam e compartilham, cuido da comunidade por trás dele, dos grupos de mensagem aos encontros mensais, e leio os números para saber o que funciona. Na Chinelo de Pedra, construí uma comunidade de 38 mil membros.",
	experience: [
		{
			company: "Chinelo de Pedra",
			position: "Gerente de Mídias Sociais & Comunidade",
			location: "Florianópolis",
			period: "02/2025 – Atual",
			bullets: [
				"Instagram, TikTok e comunidade de uma marca de calçados e bolsas; de 64 mil para 210 mil seguidores em 18 meses.",
				"Fundei o Clube da Sola: 38 mil membros que recompram 2,4 vezes mais.",
				"120 microcriadores por ano com verba fixa de R$ 160 mil; custo por venda caiu 41%.",
			],
		},
		{
			company: "Pousadas Enseada Quieta",
			position: "Analista de Mídias Sociais",
			location: "Garopaba",
			period: "09/2023 – 01/2025",
			bullets: [
				"Conteúdo para quatro pousadas boutique; reservas diretas pelo Instagram subiram de 6% para 15%.",
				"Tempo de resposta às mensagens caiu de três horas para 20 minutos.",
			],
		},
		{
			company: "Histórias da Lagoa",
			position: "Estagiária de Conteúdo",
			location: "Florianópolis",
			period: "02/2023 – 07/2023",
			bullets: ["Roteirizei e editei 90 vídeos curtos sobre comida local; uma série passou de 2 milhões de views."],
		},
	],
	education: [
		{
			school: "Universidade Federal de Santa Catarina",
			degree: "Bacharelado",
			area: "Jornalismo",
			grade: "CR 8,6",
			location: "Florianópolis",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "Caminhadas Sem Pressa",
			period: "2025 – Atual",
			description: "Passeios mensais para membros do clube; até agora 1.600 participantes.",
		},
		{
			name: "Campanha #BotaPraRua",
			period: "2025",
			description: "4.300 fotos de clientes; as melhores viraram o catálogo anual.",
		},
	],
	skills: [
		{
			name: "Mídias Sociais",
			keywords: ["Planejamento de Conteúdo", "Vídeo Curto", "Redação"],
		},
		{
			name: "Comunidade",
			keywords: ["Construção", "Eventos", "Parcerias com Criadores"],
		},
		{
			name: "Análise",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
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
	interests: [
		{
			name: "Fotografia analógica",
		},
		{
			name: "Mergulho",
		},
	],
	certifications: [
		{
			title: "Meta Certified Community Manager",
			issuer: "Meta",
			date: "2024",
		},
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2023",
		},
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
