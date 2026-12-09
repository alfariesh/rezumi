import type { Persona } from "../persona";

/** Kirana: a brand designer in Belém. */
export const kirana: Persona = {
	name: "Isadora Pantoja Melo",
	headline: "Designer de Marca & Gráfica",
	email: "isadora.melo@example.com",
	phone: "+55 91 95555-4142",
	location: "Belém, PA",
	website: {
		url: "https://example.com",
		label: "isadorapantoja.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/isadora-pantoja-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/isadora-pantoja-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer de marca com nove anos de experiência em alimentos, bebidas e estilo de vida.** A partir de um briefing, construo sistemas visuais claros, do logo à embalagem, e cuido para que sigam consistentes quando a marca cresce. Dois prêmios de design por trabalhos com pequenos negócios.",
	experience: [
		{
			company: "Estúdio Cupuaçu",
			position: "Designer de Marca Sênior",
			location: "Belém",
			period: "03/2022 – Atual",
			bullets: [
				"Liderei mais de 25 projetos de marca, de pousadas boutique a uma rede de cafés com 40 lojas.",
				"Redesenhei uma marca de cosméticos de Marajó; pontos de venda passaram de 12 para 85 em um ano.",
				"Criei um modelo de manual de marca; entregas prontas em uma semana, não três.",
			],
		},
		{
			company: "Agência Broto de Samambaia",
			position: "Designer Gráfica",
			location: "São Paulo",
			period: "07/2019 – 02/2022",
			bullets: [
				"Campanhas e conteúdo de redes para dez marcas; uma alcançou 6 milhões de pessoas.",
				"Criei uma biblioteca de ilustrações e cortei o tempo de produção pela metade.",
			],
		},
		{
			company: "Café Bule de Cobre",
			position: "Designer Gráfica",
			location: "Belém",
			period: "02/2017 – 06/2019",
			bullets: ["Embalagens para 18 cafés e cardápios para 6 cafeterias."],
		},
	],
	projects: [
		{
			name: "Trama Nossa: identidade de marca",
			period: "2024",
			description: "Logo, embalagem e loja pop-up para uma cooperativa de 120 artesãs; vendas dobraram.",
		},
		{
			name: "Sinalização da Rota do Sabor",
			period: "2023",
			description: "Mapa, placas e ícones para uma rota gastronômica de 3 km com 9 mil visitantes por mês.",
		},
	],
	education: [
		{
			school: "Universidade do Estado do Pará",
			degree: "Bacharelado",
			area: "Design Gráfico",
			grade: "CR 8,9",
			location: "Belém",
			period: "2013 – 2016",
		},
	],
	awards: [
		{
			title: "Ouro, Design de Embalagem",
			awarder: "Prêmio Design Norte Amazônico",
			date: "2024",
		},
		{
			title: "Melhor Marca, Pequenos Negócios",
			awarder: "Festival Gráfico do Norte",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Marca",
			keywords: ["Identidade Visual", "Manual de Marca", "Direção de Arte"],
		},
		{
			name: "Design",
			keywords: ["Embalagem", "Tipografia", "Ilustração", "Sinalização"],
		},
		{
			name: "Produção",
			keywords: ["Pré-impressão", "Gestão de Cor", "Mockups"],
		},
		{
			name: "Ferramentas",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{
			title: "Adobe Certified Professional: Illustrator",
			issuer: "Adobe",
			date: "2021",
		},
		{
			title: "Fundamentos de Estratégia de Marca",
			issuer: "Escola Aberta de Branding",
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
			name: "Caligrafia",
		},
		{
			name: "Tecidos antigos",
		},
		{
			name: "Cerâmica marajoara",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
