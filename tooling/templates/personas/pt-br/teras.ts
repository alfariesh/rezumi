import type { Persona } from "../persona";

/** Teras: an accounting graduate applying to a trainee programme in São Paulo. */
export const teras: Persona = {
	name: "Gabriela Nunes Pereira",
	headline: "Recém-formada em Contábeis · Candidata a Trainee",
	email: "gabriela.pereira@example.com",
	phone: "+55 11 95555-4032",
	location: "São Paulo, SP",
	details: [
		{
			icon: "",
			label: "Disponibilidade",
			text: "Janeiro de 2027",
		},
		{
			icon: "",
			label: "Local de trabalho",
			text: "Todo o Brasil",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/gabriela-pereira-contabil",
			link: "https://example.com",
		},
	],
	summary:
		"**Recém-formada em ciências contábeis (média 8,9) em busca do programa de trainee de uma estatal.** No estágio de seis meses em auditoria, conferi documentos, li demonstrações financeiras e mantive registros em dia. Sou cuidadosa e assumo responsabilidades, como a tesouraria do centro acadêmico.",
	education: [
		{
			school: "Universidade de São Paulo (FEA)",
			degree: "Bacharelado",
			area: "Ciências Contábeis",
			grade: "Média 8,9",
			location: "São Paulo",
			period: "02/2023 – 12/2026",
		},
	],
	experience: [
		{
			company: "Hamada, Teles & Associados Auditores",
			position: "Estagiária de Auditoria",
			location: "São Paulo",
			period: "02/2025 – 07/2025",
			bullets: [
				"Conferi mais de 600 documentos de vendas e compras de cinco clientes de hotelaria, varejo e agro.",
				"Preparei controles de ativo imobilizado e contas a receber; achei R$ 62 mil em depreciação não lançada.",
			],
		},
		{
			company: "Universidade de São Paulo (FEA)",
			position: "Monitora de Contabilidade Introdutória",
			location: "São Paulo",
			period: "08/2024 – 12/2024",
			bullets: ["Plantões semanais para 90 calouros e correção de 350 exercícios."],
		},
	],
	volunteer: [
		{
			organization: "Centro Acadêmico de Contabilidade",
			location: "São Paulo",
			period: "2024 – 2025",
			description: "Tesoureira: geri orçamento de R$ 70 mil para 14 eventos, contas aprovadas sem ressalvas.",
		},
		{
			organization: "Núcleo de Apoio Contábil e Fiscal (NAF)",
			location: "São Paulo",
			period: "2024 – 2025",
			description: "Ajudei 140 MEIs e famílias com a declaração do IR em dois anos.",
		},
	],
	skills: [
		{
			name: "Contabilidade",
			keywords: ["CPC/IFRS", "Demonstrações Financeiras", "Conciliações"],
		},
		{
			name: "Tributos",
			keywords: ["Simples Nacional", "IRPF", "SPED"],
		},
		{
			name: "Ferramentas",
			keywords: ["Excel", "Domínio Sistemas", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Fundamentos de Tributação para Pequenas Empresas",
			issuer: "Escola de Negócios Jabaquara",
			date: "2025",
		},
		{
			title: "Microsoft Office Specialist: Excel Associate",
			issuer: "Microsoft",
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
			fluency: "Avançado",
			level: 4,
		},
		{
			language: "Espanhol",
			fluency: "Intermediário",
			level: 3,
		},
	],
	awards: [
		{
			title: "1º lugar, Desafio de Casos de Contabilidade",
			awarder: "Fórum Jovens Contadores",
			date: "2025",
		},
		{
			title: "Bolsa por Mérito",
			awarder: "Instituto Educacional Ipiranga Alto",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Atividades & Voluntariado",
	},
	columns: {
		volunteer: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
