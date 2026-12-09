import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in São Paulo. */
export const cahaya: Persona = {
	name: "Rodrigo Nakamura Lins",
	headline: "Arquiteto de Nuvem · Plataforma de Dados & BI",
	email: "rodrigo.lins@example.com",
	phone: "+55 11 95555-3143",
	location: "São Paulo, SP",
	profiles: [
		{
			network: "LinkedIn",
			username: "rodrigo-lins-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "rodrigo-lins-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Arquiteto de nuvem e dados que leva sistemas financeiros regulados para a nuvem com segurança de auditoria.** Treze anos em bancos e seguros, os últimos quatro à frente da plataforma de dados e BI de quatro seguradoras. Penso primeiro em custo, segurança e conformidade, depois em dados confiáveis para 2.000 usuários.",
	experience: [
		{
			company: "Grupo Segurador Mata Serena",
			position: "Head de Plataforma de Dados & BI",
			location: "São Paulo",
			period: "03/2022 – Atual",
			bullets: [
				"Lidero 16 engenheiros de dados e desenvolvedores de BI para quatro seguradoras com 3,2 milhões de segurados.",
				"Migrei 140 TB de Oracle e Teradata para um lakehouse no Azure; custo de infraestrutura caiu 38%.",
				"Troquei 900 relatórios em Excel por 60 painéis Power BI validados; fechamento mensal em quatro dias, não nove.",
			],
		},
		{
			company: "Grupo Segurador Mata Serena",
			position: "Arquiteto de Nuvem",
			location: "São Paulo",
			period: "01/2019 – 02/2022",
			bullets: [
				"Landing zones no Azure e na AWS; auditorias SUSEP e ISO 27001 sem achados graves.",
				"Migrei 41 aplicações de sinistros e apólices, com 99,95% de disponibilidade desde então.",
				"Implantei FinOps e economizei R$ 7,8 milhões em nuvem em dois anos.",
			],
		},
		{
			company: "Banco Jequitibá Paulista",
			position: "Desenvolvedor de BI Sênior",
			location: "Barueri",
			period: "07/2013 – 12/2018",
			bullets: [
				"Primeiro data warehouse do banco: 1,8 milhão de clientes de varejo, 120 relatórios.",
				"Automatizei os relatórios regulatórios mensais; preparação em um dia, não seis.",
			],
		},
	],
	education: [
		{
			school: "Fundação Instituto de Administração",
			degree: "MBA",
			area: "Tecnologia da Informação",
			grade: "Nota 9,2",
			location: "São Paulo",
			period: "2015 – 2018",
		},
		{
			school: "Universidade Presbiteriana Mackenzie",
			degree: "Bacharelado",
			area: "Ciência da Computação",
			grade: "CR 8,1",
			location: "São Paulo",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Nuvem",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Plataforma de Dados",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Modelagem de Dados"],
		},
		{
			name: "Governança",
			keywords: ["Governança de Dados", "ISO 27001", "LGPD", "FinOps"],
		},
	],
	certifications: [
		{
			title: "Azure Solutions Architect Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "Databricks Certified Data Engineer Professional",
			issuer: "Databricks",
			date: "2024",
		},
		{
			title: "TOGAF Enterprise Architecture Foundation",
			issuer: "The Open Group",
			date: "2020",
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
			fluency: "Avançado",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
