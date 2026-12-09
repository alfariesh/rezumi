import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Recife. */
export const cerah: Persona = {
	name: "Letícia Barbosa Arruda",
	headline: "Recém-formada em Ciência da Computação · Desenvolvedora Front-end",
	email: "leticia.arruda@example.com",
	phone: "+55 81 95555-4028",
	location: "Recife, PE",
	website: {
		url: "https://example.com",
		label: "leticiaarruda.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/leticia-arruda-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/leticia-arruda-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Recém-formada em ciência da computação em busca da primeira vaga como desenvolvedora front-end.** Estágio, freela e um bootcamp de 16 semanas me ensinaram a construir interfaces React acessíveis, testar antes de entregar e pedir feedback cedo.",
	education: [
		{
			school: "Universidade Federal de Pernambuco",
			degree: "Bacharelado",
			area: "Ciência da Computação",
			grade: "CR 8,8",
			location: "Recife",
			period: "2022 – 2026",
		},
		{
			school: "Escola de Código Capibaribe",
			degree: "Bootcamp Front-end",
			area: "16 semanas, meio período",
			grade: "Melhor de 40",
			location: "Online",
			period: "10/2024 – 01/2025",
		},
	],
	experience: [
		{
			company: "Lousa Viva Educação",
			position: "Desenvolvedora Front-end (PJ)",
			location: "Olinda (remoto)",
			period: "10/2025 – 03/2026",
			bullets: ["Criei 14 componentes em React e TypeScript para o painel de professores de 2.100 escolas."],
		},
		{
			company: "Estúdio Web Jangada",
			position: "Estagiária de Desenvolvimento Web",
			location: "Recife",
			period: "03/2025 – 08/2025",
			bullets: ["Refiz o formulário de agendamento de clínicas em Vue; 30% mais agendamentos completos no celular."],
		},
	],
	projects: [
		{
			name: "Caderneta Clínica",
			period: "2026",
			description: "App web offline para dados de crescimento infantil; 18 voluntários registraram 1.300 visitas.",
		},
		{
			name: "Grade do Campus",
			period: "2024",
			description: "App em Next.js para montar a grade sem conflito de horário; 2.300 alunos no primeiro semestre.",
		},
	],
	skills: [
		{
			name: "Front-end",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Qualidade",
			keywords: ["Vitest", "Playwright", "Acessibilidade (WCAG)"],
		},
		{
			name: "Ferramentas",
			keywords: ["Git", "Figma", "APIs REST", "Vite"],
		},
	],
	certifications: [
		{
			title: "Meta Front-End Developer Professional Certificate",
			issuer: "Meta",
			date: "2025",
		},
		{
			title: "AWS Certified Cloud Practitioner",
			issuer: "Amazon Web Services",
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
			language: "Espanhol",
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
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
