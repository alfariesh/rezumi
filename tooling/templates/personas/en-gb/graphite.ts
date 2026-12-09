import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in Edinburgh. */
export const graphite: Persona = {
	name: "Euan Gillespie",
	headline: "Engineering Manager · Payments Infrastructure",
	email: "euan.gillespie@example.com",
	phone: "0131 496 0116",
	location: "Edinburgh",
	website: {
		url: "https://example.com",
		label: "euangillespie.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "euan-gillespie-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "euan-gillespie-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Engineering manager and former backend engineer with eleven years in fintech**, now responsible for a payment gateway moving £1.2bn a month. Money has to land correctly first time: idempotent APIs, fair job queues and audits without drama.",
	experience: [
		{
			company: "Quayfold Payments",
			position: "Engineering Manager, Core Payments",
			location: "Edinburgh",
			period: "Feb 2023 – Present",
			bullets: [
				"18 engineers in three teams for card payments, Faster Payments and merchant payouts; hired eight, promoted three.",
				"API availability up from 99.90% to 99.98% and outage minutes down 70%.",
				"Took 40 services through PCI DSS 4.0 with no major findings.",
			],
		},
		{
			company: "Quayfold Payments",
			position: "Senior Backend Engineer",
			location: "Edinburgh",
			period: "Mar 2020 – Jan 2023",
			bullets: [
				"Double-entry ledger in Go and PostgreSQL for 2 million transactions a day; reconciliation in four hours, not three days.",
				"Moved settlement onto Kafka; merchants now get paid the same day.",
			],
		},
		{
			company: "Fernlea Lending",
			position: "Backend Engineer",
			location: "Dundee",
			period: "Aug 2015 – Feb 2020",
			bullets: [
				"Disbursement and repayment APIs in Java for 600,000 borrowers.",
				"Added anti-fraud rules; blocked £2.1m of suspicious applications in the first year.",
			],
		},
	],
	education: [
		{
			school: "Heriot-Watt University",
			degree: "BEng (Hons)",
			area: "Computer Systems Engineering",
			grade: "2:1",
			location: "Edinburgh",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Backend",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Payments",
			keywords: ["Ledgers & reconciliation", "ISO 20022", "Faster Payments", "PCI DSS"],
		},
		{
			name: "Platform",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Leadership",
			keywords: ["Hiring", "Incident management", "Mentoring", "OKRs"],
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "PCI Professional (PCIP)",
			issuer: "PCI Security Standards Council",
			date: "2023",
		},
		{
			title: "Software Engineering Leadership",
			issuer: "Restalrig Technology College",
			date: "2024",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Spanish",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "French",
			fluency: "Good",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
