import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Vitória. */
export const wibawa: Persona = {
	name: "Leonardo Coelho Antunes",
	headline: "Contador Sênior · Contabilidade & Tributos",
	email: "leonardo.antunes@example.com",
	phone: "+55 27 95555-3015",
	location: "Vitória, ES",
	details: [
		{
			icon: "",
			label: "Registro",
			text: "CRC-ES 1ES555017/O-4",
		},
		{
			icon: "",
			label: "Disponibilidade",
			text: "Imediata",
		},
		{
			icon: "",
			label: "CNH",
			text: "B",
		},
		{
			icon: "",
			label: "Nacionalidade",
			text: "Brasileira",
		},
	],
	summary:
		"**Contador, nove anos em auditoria e contabilidade empresarial**; domínio de SAP e Domínio Sistemas, agora com foco no serviço público.",
	experience: [
		{
			company: "Siderúrgica Orquídea Ltda.",
			position: "Contador Sênior",
			location: "Serra",
			period: "01/2023 – Atual",
			bullets: [
				"Fechamento mensal de três unidades; prazo reduzido de 12 para 6 dias úteis.",
				"Apuração de ICMS, PIS/Cofins e retenções em dia, dois anos sem atraso.",
			],
		},
		{
			company: "Siderúrgica Orquídea Ltda.",
			position: "Analista Contábil",
			location: "Serra",
			period: "08/2020 – 12/2022",
			bullets: ["Conciliei 14 contas bancárias e fornecedores todo mês; regularizei saldos antigos de R$ 720 mil."],
		},
		{
			company: "Ramos, Wagner & Associados Auditores",
			position: "Auditor",
			location: "Vila Velha",
			period: "09/2017 – 07/2020",
			bullets: ["Auditoria das demonstrações anuais de mais de 20 clientes da indústria, atacado e cooperativas."],
		},
	],
	education: [
		{
			school: "Universidade Federal do Espírito Santo",
			degree: "Bacharelado",
			area: "Ciências Contábeis",
			grade: "CR 7,8",
			location: "Vitória",
			period: "2013 – 2017",
		},
	],
	volunteer: [
		{
			organization: "Associação Educação Financeira na Comunidade",
			location: "",
			period: "2019 – Atual",
			description:
				"Instrutor voluntário de orçamento doméstico e escrituração; mais de 300 participantes em 25 cursos.",
		},
	],
	certifications: [
		{
			title: "Exame de Suficiência",
			issuer: "Conselho Federal de Contabilidade",
			date: "2017",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Financeiro",
			issuer: "Centro de Treinamento Contábil Moxuara",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Contabilidade",
			keywords: ["Fechamento", "CPC/IFRS", "Conciliações"],
		},
		{
			name: "Tributos",
			keywords: ["ICMS", "PIS/Cofins", "IRPJ/CSLL"],
		},
		{
			name: "Ferramentas",
			keywords: ["SAP S/4HANA", "Domínio", "Excel", "Power BI"],
		},
	],
	languages: [
		{
			language: "Português",
			fluency: "Nativo",
			level: 0,
		},
		{
			language: "Inglês",
			fluency: "Intermediário",
			level: 0,
		},
		{
			language: "Espanhol",
			fluency: "Básico",
			level: 0,
		},
	],
	titles: {
		volunteer: "Trabalho Voluntário",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
