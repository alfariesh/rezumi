import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Fortaleza. */
export const lintasan: Persona = {
	name: "Larissa Holanda Maia",
	headline: "Analista de Dados Júnior · Formada em Estatística",
	email: "larissa.maia@example.com",
	phone: "+55 85 95555-4035",
	location: "Fortaleza, CE",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/larissa-maia-dados",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/larissa-maia-dados",
			link: "https://example.com",
		},
	],
	summary:
		"**Estatística e analista de dados júnior com dois anos de experiência** em delivery de mercado, seguros e pesquisas de opinião. Escrevo SQL limpo, construo dashboards usados toda semana e confiro cada número antes de ele ir para o slide.",
	experience: [
		{
			company: "Feira Ligeira",
			position: "Analista de Dados Júnior",
			location: "Fortaleza (híbrido)",
			period: "06/2025 – Atual",
			bullets: [
				"Dashboard diário de ruptura em 62 centros de distribuição; receita perdida caiu 11% em dois trimestres.",
				"Avaliei 14 testes A/B de promoções e encerrei duas campanhas que perdiam R$ 85 mil por mês.",
			],
		},
		{
			company: "Seguradora Unida Carnaúba",
			position: "Estagiária de Dados",
			location: "Fortaleza",
			period: "07/2024 – 12/2024",
			bullets: ["Limpei 300 mil registros de sinistros e sinalizei 1.900 possíveis duplicidades para revisão."],
		},
		{
			company: "Laboratório de Pesquisas Mandacaru",
			position: "Estagiária de Pesquisa Social",
			location: "Caucaia",
			period: "11/2023 – 02/2024",
			bullets: ["Ponderação e análise de pesquisa domiciliar com 1.200 entrevistados em R para estudo de transporte."],
		},
	],
	education: [
		{
			school: "Universidade Federal do Ceará",
			degree: "Bacharelado",
			area: "Estatística",
			grade: "IRA 8,9",
			location: "Fortaleza",
			period: "2021 – 2025",
		},
	],
	projects: [
		{
			name: "Qualidade do Ar em Fortaleza",
			period: "2025",
			description:
				"App em Python e Streamlit com dados abertos de monitoramento; previsão de PM2,5 para o dia seguinte.",
		},
		{
			name: "Preço na Feira Livre",
			period: "2024",
			description: "Dashboard no Tableau com preços de verduras, frutas e ovos em 35 feiras; mais de 3 mil acessos.",
		},
	],
	skills: [
		{
			name: "Dados",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Estatística",
			keywords: ["Regressão", "Testes A/B", "Ponderação"],
		},
		{
			name: "Visualização",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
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
			language: "Coreano",
			fluency: "Básico",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
