import type { Persona } from "../persona";

/** Senja: a creative director and photographer in Salvador. */
export const senja: Persona = {
	name: "Lucas Nascimento Brito",
	headline: "Diretor de Criação & Fotógrafo",
	email: "lucas.brito@example.com",
	phone: "+55 71 95555-4023",
	location: "Salvador, BA",
	website: {
		url: "https://example.com",
		label: "lucasbrito.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@lucas.brito.estudio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/lucas-brito-estudio",
			link: "https://example.com",
		},
	],
	summary:
		"**Diretor de criação e fotógrafo que ainda fotografa as próprias campanhas.** Há oito anos construo marcas para torrefações, tecelagens e marcas outdoor, do primeiro moodboard ao último retoque. Gosto de times pequenos, luz honesta e ideias que funcionam tanto no outdoor quanto no celular.",
	experience: [
		{
			company: "Agência Barco de Papel",
			position: "Diretor de Criação",
			location: "Salvador",
			period: "03/2023 – Atual",
			bullets: [
				"Lidero 12 designers, redatores e fotógrafos para 20 clientes fixos.",
				"Vencemos 21 de 36 concorrências em dois anos; receita subiu 64%.",
				"Montei estúdio próprio de foto e vídeo; custo de produção caiu 35%.",
			],
		},
		{
			company: "Agência Barco de Papel",
			position: "Diretor de Arte",
			location: "Salvador",
			period: "01/2020 – 02/2023",
			bullets: [
				"45 campanhas de gastronomia, moda e turismo em impresso, redes sociais e vídeo.",
				"Redesenhei nove marcas locais; engajamento médio 2,4 vezes maior.",
			],
		},
		{
			company: "Estúdio Linha Leste",
			position: "Designer Gráfico Júnior",
			location: "Recife",
			period: "07/2018 – 12/2019",
			bullets: ["Embalagens para 30 produtos; uma linha hoje está em 1.400 lojas."],
		},
		{
			company: "Lucas Brito Fotografia",
			position: "Fotógrafo Comercial & Editorial",
			location: "Salvador",
			period: "2017 – Atual",
			bullets: [
				"Gastronomia, produto e retrato para mais de 60 clientes, 14 capas de revista.",
				"Oficina mensal de iluminação para 15 participantes.",
			],
		},
	],
	projects: [
		{
			name: "Café da Chapada · Da Encosta",
			period: "2025",
			description:
				"Campanha em três fazendas na Chapada Diamantina; 12 milhões de views, vendas online +40% no trimestre.",
		},
		{
			name: "Nova Cara da Tecelagem Capim-Santo",
			period: "2024",
			description: "Marca, lookbook e projeto de loja; a primeira coleção esgotou em nove dias.",
		},
		{
			name: "A Cidade Depois da Chuva, exposição individual",
			period: "2022",
			description: "28 fotos noturnas de Salvador na Galeria Casa do Farol; 3.100 visitantes.",
		},
	],
	education: [
		{
			school: "Universidade Federal da Bahia",
			degree: "Bacharelado",
			area: "Artes Visuais (Fotografia)",
			grade: "CR 8,6",
			location: "Salvador",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Criação",
			keywords: ["Direção de Criação", "Identidade de Marca", "Direção de Arte", "Storyboard"],
		},
		{
			name: "Fotografia",
			keywords: ["Produto", "Editorial", "Retrato", "Iluminação"],
		},
		{
			name: "Ferramentas",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Ouro, Identidade de Marca",
			awarder: "Prêmio Design Baía de Todos os Santos",
			date: "2024",
		},
		{
			title: "Vencedor, Fotografia de Rua",
			awarder: "Concurso Foto Luz Nova",
			date: "2021",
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
			name: "Trekking",
		},
		{
			name: "Discos de vinil",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
