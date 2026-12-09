import type { Persona } from "../persona";

/** Mozaik: a brand designer in Curitiba. */
export const mozaik: Persona = {
	name: "Rafael Zanetti Moura",
	headline: "Designer de Marca · Identidade, Embalagem, Motion",
	email: "rafael.moura@example.com",
	phone: "+55 41 95555-3129",
	location: "Curitiba, PR",
	website: {
		url: "https://example.com",
		label: "rafaelzanetti.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/rafael-zanetti-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@rafael.zanetti.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Designer de marca com sete anos de experiência em identidade visual** para alimentos, varejo e tecnologia. Conduzo marcas do workshop de estratégia ao logo, às fontes e à embalagem, até animações curtas, e entrego manuais que os times internos de fato usam.",
	experience: [
		{
			company: "Estúdio Portão Lateral",
			position: "Designer de Marca Sênior",
			location: "Curitiba",
			period: "04/2022 – Atual",
			bullets: [
				"Liderei identidades para 18 clientes, de torrefações a um app de logística com 2 milhões de usuários.",
				"Redesenhei a embalagem de 22 snacks; vendas subiram 35% em seis meses.",
			],
		},
		{
			company: "Salgadinhos Mandioca de Ouro",
			position: "Designer Gráfico Interno",
			location: "São José dos Pinhais",
			period: "01/2020 – 03/2022",
			bullets: [
				"Embalagens e material de PDV para 40 produtos em 1.500 lojas.",
				"Produzi 120 vídeos curtos por ano e economizei R$ 320 mil em agência.",
			],
		},
		{
			company: "Oficina Travessa Nove",
			position: "Designer Júnior",
			location: "Curitiba",
			period: "08/2018 – 12/2019",
			bullets: ["Logos, cardápios e sinalização para mais de 30 cafés e lojas."],
		},
	],
	projects: [
		{
			name: "Nova Cara da Torrefação Serra do Mar",
			period: "2024",
			description: "Marca, embalagem e logo animado para nove cafeterias; vendas online dobraram em um ano.",
		},
		{
			name: "Identidade da Feira de Artesanato Beira-Rio",
			period: "2023",
			description: "Cartazes, 60 placas e animações para três dias de feira com 25 mil visitantes.",
		},
	],
	education: [
		{
			school: "Universidade Tecnológica Federal do Paraná",
			degree: "Bacharelado",
			area: "Design Gráfico",
			grade: "CR 8,5",
			location: "Curitiba",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Identidade",
			keywords: ["Design de Logo", "Sistema Tipográfico", "Manual de Marca"],
		},
		{
			name: "Embalagem",
			keywords: ["Faca de Corte", "Produção Gráfica", "Mockups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Logo Animado", "Lottie"],
		},
		{
			name: "Ferramentas",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Melhor Identidade Visual",
			awarder: "Prêmio Gráfico Rua XV",
			date: "2024",
		},
		{
			title: "Ouro, Embalagem de Alimentos",
			awarder: "Prêmio Embalagem do Sul",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 2,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
