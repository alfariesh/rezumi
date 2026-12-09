import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in São Paulo. */
export const ivory: Persona = {
	name: "Carolina Matsuda Ribeiro",
	headline: "Product Designer Sênior · Design Systems",
	email: "carolina.ribeiro@example.com",
	phone: "+55 11 95555-8183",
	location: "São Paulo, SP",
	website: {
		url: "https://example.com",
		label: "carolinaribeiro.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/carolina-ribeiro-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/carolina-ribeiro-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Product designer com dez anos de experiência em apps de saúde e mobilidade.** Construo design systems que permitem aos times entregar interfaces consistentes mais rápido, e baseio grandes mudanças em entrevistas, testes de usabilidade e nos números depois do lançamento.",
	experience: [
		{
			company: "Clínica de Bolso",
			position: "Product Designer Sênior, Design System",
			location: "São Paulo",
			period: "03/2022 – Atual",
			bullets: [
				"Lidero o design system Lampião, com 140 componentes para nove times em web, iOS e Android.",
				"Tempo para construir telas novas caiu 38% e bugs de UI no QA caíram pela metade.",
				"Redesenhei a teleconsulta após 30 entrevistas; taxa de conclusão subiu de 61% para 79%.",
			],
		},
		{
			company: "Carona Parceira",
			position: "Product Designer",
			location: "São Paulo",
			period: "07/2019 – 02/2022",
			bullets: [
				"Desenhei o app de 45 mil motoristas e testei cada versão em três cidades.",
				"Simplifiquei a recarga de saldo; 27% menos chamados de suporte sobre pagamento.",
			],
		},
		{
			company: "Estúdio Três Pontos",
			position: "Designer UI/UX",
			location: "Santo André",
			period: "08/2016 – 06/2019",
			bullets: ["Sites e apps para mais de 20 clientes de varejo, bancos e educação."],
		},
	],
	projects: [
		{
			name: "Design System Lampião",
			period: "2022 – 2025",
			description: "Tokens, biblioteca no Figma e componentes React; de dois para nove times em 18 meses.",
		},
		{
			name: "Agendamento para Idosos",
			period: "2024",
			description:
				"Pesquisa de campo com 24 pessoas acima de 60 anos; fonte maior e guia por voz dobraram os agendamentos.",
		},
	],
	education: [
		{
			school: "Universidade Presbiteriana Mackenzie",
			degree: "Bacharelado",
			area: "Design",
			grade: "CR 8,5",
			location: "São Paulo",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Design",
			keywords: ["Design Systems", "Design de Interação", "Prototipação", "Acessibilidade"],
		},
		{
			name: "Pesquisa",
			keywords: ["Entrevistas", "Testes de Usabilidade", "Estudos de Diário"],
		},
		{
			name: "Ferramentas",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Ouro, Saúde Digital",
			awarder: "Prêmio Paulista de Design Digital",
			date: "2024",
		},
		{
			title: "Finalista, Design Inclusivo",
			awarder: "Fórum Acesso Aberto",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
