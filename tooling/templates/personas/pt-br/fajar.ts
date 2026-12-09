import type { Persona } from "../persona";

/** Fajar: a communication graduate in Belo Horizonte. */
export const fajar: Persona = {
	name: "Jéssica Lopes Brandão",
	headline: "Recém-formada em Comunicação · Assessoria & Conteúdo",
	email: "jessica.brandao@example.com",
	phone: "+55 31 95555-4042",
	location: "Belo Horizonte, MG",
	website: {
		url: "https://example.com",
		label: "jessicabrandao.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/jessica-brandao-comunicacao",
			link: "https://example.com",
		},
	],
	summary:
		"**Recém-formada em comunicação em busca da primeira vaga em assessoria de imprensa ou conteúdo.** No estágio e em freelas, escrevi releases que de fato foram publicados, montei calendários editoriais e analisei dados. Quatro anos de mídia universitária me deixaram ágil com prazo, entrevista e vídeo curto.",
	education: [
		{
			school: "Pontifícia Universidade Católica de Minas Gerais",
			degree: "Bacharelado",
			area: "Relações Públicas",
			grade: "CR 8,9",
			location: "Belo Horizonte",
			period: "2022 – 2026",
			description:
				"TCC: Como prefeituras respondem a reclamações no Instagram, análise de conteúdo de 2.400 comentários.",
		},
	],
	experience: [
		{
			company: "Agência Folha de Louro",
			position: "Assessoria & Conteúdo (freela)",
			location: "Belo Horizonte (híbrido)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Escrevi 18 releases para quatro clientes de gastronomia e turismo; 12 publicados na mídia regional e nacional.",
				"Montei o clipping semanal, com mais de 300 matérias.",
				"Ajudei a organizar um lançamento com 120 convidados e 35 jornalistas.",
			],
		},
		{
			company: "Trilhas Mata Verde",
			position: "Estagiária de Mídias Sociais",
			location: "Nova Lima",
			period: "06/2025 – 08/2025",
			bullets: [
				"Calendário de três meses para Instagram e TikTok; de 8 mil para 21 mil seguidores.",
				"Editei 30 vídeos curtos; um sobre cachoeiras chegou a 1,2 milhão de views.",
			],
		},
	],
	volunteer: [
		{
			organization: "Jornal Laboratório Eco da Serra",
			location: "Belo Horizonte",
			period: "2023 – 2026",
			description:
				"Editora-chefe (2025): coordenei 24 redatores, publiquei 140 matérias e levei o site a 45 mil leitores por mês.",
		},
		{
			organization: "Rádio Universitária Onda Três",
			location: "Belo Horizonte",
			period: "2022 – 2024",
			description: "Apresentei e produzi um programa semanal de entrevistas: 52 episódios, 9 mil downloads.",
		},
	],
	skills: [
		{
			name: "Assessoria",
			keywords: ["Releases", "Clipping", "Eventos"],
		},
		{
			name: "Conteúdo",
			keywords: ["Redação", "Vídeo Curto", "Calendário Editorial"],
		},
		{
			name: "Ferramentas",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2026",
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
			fluency: "Avançado",
			level: 4,
		},
	],
	interests: [
		{
			name: "Podcasts",
		},
		{
			name: "Fotografia de rua",
		},
		{
			name: "Confeitaria",
		},
	],
	titles: {
		volunteer: "Mídia Universitária",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
