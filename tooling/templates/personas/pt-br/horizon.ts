import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in São Paulo. */
export const horizon: Persona = {
	name: "Felipe Andrade Coutinho",
	headline: "Head de Analytics · E-commerce",
	email: "felipe.coutinho@example.com",
	phone: "+55 11 95555-3120",
	location: "São Paulo, SP",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/felipe-coutinho-dados",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/felipe-coutinho-dados",
			link: "https://example.com",
		},
	],
	summary:
		"**Head de analytics com doze anos de experiência em bancos, logística e e-commerce.** Monto times que respondem perguntas de receita: qual promoção se paga, para onde a demanda vai e qual o efeito real de cada mudança. Hoje, num marketplace com 9 milhões de compradores por mês.",
	experience: [
		{
			company: "Feirão Online",
			position: "Head de Analytics",
			location: "São Paulo",
			period: "04/2022 – Atual",
			bullets: [
				"Lidero 24 analistas e analytics engineers; time construído a partir de nove pessoas desde 2022.",
				"Métricas únicas com dbt e BigQuery para 1.800 usuários por semana; custo de consultas caiu 46%.",
				"Lancei a plataforma de experimentos, com 220 testes por ano; R$ 95 milhões de receita incremental em 2025.",
			],
		},
		{
			company: "Feirão Online",
			position: "Coordenador de Analytics, Marketplace",
			location: "São Paulo",
			period: "01/2020 – 03/2022",
			bullets: [
				"Implantei previsão de vendas por lojista; rupturas de estoque caíram 23%.",
				"Criei o modelo de ROI de promoções que governa R$ 27 milhões por trimestre.",
			],
		},
		{
			company: "Caixa Veloz Logística",
			position: "Analista de Dados Sênior",
			location: "Cajamar",
			period: "06/2016 – 12/2019",
			bullets: [
				"Modelo de prazo de entrega para 140 centros; pacotes atrasados caíram 18%.",
				"Automatizei 35 relatórios semanais, poupando 60 horas de trabalho por semana.",
			],
		},
		{
			company: "Banco Pau-Ferro S.A.",
			position: "Analista de Dados, Risco de Crédito",
			location: "São Paulo",
			period: "08/2013 – 05/2016",
			bullets: ["Modelo de alerta precoce para 1,2 milhão de cartões; inadimplência caiu 0,8 ponto percentual."],
		},
	],
	projects: [
		{
			name: "Cupom Certeiro",
			period: "2024",
			description: "Modelo de uplift para quem só compra com cupom; mesma receita com 28% menos verba promocional.",
		},
		{
			name: "Academia de Analytics",
			period: "2023 – 2025",
			description: "Curso interno de SQL e dashboards; 420 colaboradores treinados.",
		},
	],
	education: [
		{
			school: "Universidade de São Paulo",
			degree: "Bacharelado",
			area: "Economia, ênfase em Estatística",
			grade: "Média 8,3",
			location: "São Paulo",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analytics",
			keywords: ["Experimentação", "Inferência Causal", "Previsão", "Segmentação"],
		},
		{
			name: "Ciência de Dados",
			keywords: ["Modelos de Uplift", "Séries Temporais", "Score de Crédito"],
		},
		{
			name: "Liderança",
			keywords: ["Contratação", "OKR", "Mentoria", "Stakeholders"],
		},
		{
			name: "Ferramentas",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Liderança Orientada a Dados",
			issuer: "Escola de Gestão Lago Azul",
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
			fluency: "Fluente",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
