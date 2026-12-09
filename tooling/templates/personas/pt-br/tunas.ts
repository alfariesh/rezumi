import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Porto Velho. */
export const tunas: Persona = {
	name: "Kauã Oliveira Cunha",
	headline: "Recém-formado em Sistemas de Informação · Analista de Dados",
	email: "kaua.cunha@example.com",
	phone: "+55 69 95555-0144",
	location: "Porto Velho, RO",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/kaua-cunha-dados",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/kaua-cunha-dados",
			link: "https://example.com",
		},
	],
	summary:
		"**Recém-formado em sistemas de informação em busca da primeira vaga como analista de dados ou de negócios.** No estágio e em freelas, aprendi a limpar dados bagunçados, construir dashboards que de fato são usados e explicar números de forma simples. Domino SQL, Python e Power BI.",
	education: [
		{
			school: "Universidade Federal de Rondônia",
			degree: "Bacharelado",
			area: "Sistemas de Informação",
			grade: "CR 8,7",
			location: "Porto Velho",
			period: "2022 – 2026",
			description:
				"TCC: Previsão semanal de vendas para 1.200 itens de varejo com gradient boosting, 14% mais precisa que a média móvel.",
		},
	],
	experience: [
		{
			company: "Cesta Madeira",
			position: "Analista de Dados (freela)",
			location: "Porto Velho (híbrido)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Criei um dashboard Power BI de desempenho de 3.400 fornecedores, usado toda semana por compras.",
				"Escrevi uma checagem em SQL que revelou R$ 38 mil em pedidos duplicados num trimestre.",
				"Apresentei análises mensais; duas sugestões entraram no planejamento de promoções.",
			],
		},
		{
			company: "Transportes Guaporé Ligeiro",
			position: "Estagiário de Análise de Negócios",
			location: "Ji-Paraná",
			period: "07/2025 – 09/2025",
			bullets: [
				"Mapeei o processo de devoluções em 12 entrevistas no armazém; tempo de processo caiu 20%.",
				"Escrevi os requisitos do formulário de devolução que a TI construiu na sprint seguinte.",
			],
		},
	],
	projects: [
		{
			name: "Dashboard de Vendas do Comércio de Bairro",
			period: "2025",
			description: "Painel em Google Sheets e Looker Studio para 15 lanchonetes de um bairro residencial.",
		},
		{
			name: "Análise dos Ônibus Urbanos",
			period: "2024",
			description:
				"Análise em Python de 2 milhões de registros abertos de viagens; 2º lugar entre 48 equipes num desafio universitário.",
		},
	],
	volunteer: [
		{
			organization: "Empresa Júnior de Sistemas",
			location: "Porto Velho",
			period: "2023 – 2024",
			description: "Coordenei a área de dados: pesquisa com 900 alunos e curso gratuito de SQL para 120 calouros.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Dados",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualização",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Análise",
			keywords: ["Mapeamento de Processos", "Previsão", "Testes A/B"],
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
	titles: {
		volunteer: "Atividades Extracurriculares",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
