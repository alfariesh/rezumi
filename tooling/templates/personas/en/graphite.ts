import type { Persona } from "../persona";

/** Graphite, the charcoal right sidebar: an engineering manager and former backend engineer at a payments company in Denver. */
export const graphite: Persona = {
	name: "Omar Haddad",
	headline: "Engineering Manager · Payments Infrastructure",
	email: "omar.haddad@example.com",
	phone: "+1 303 555 0116",
	location: "Denver, Colorado",
	website: { url: "https://example.com", label: "omarhaddad.example" },
	profiles: [
		{ network: "GitHub", username: "omar-haddad-pay", url: "https://example.com" },
		{ network: "LinkedIn", username: "omar-haddad-pay", url: "https://example.com" },
	],
	summary:
		"**Engineering manager and former backend engineer with eleven years in fintech**, now leading the teams behind a payment gateway that settles $1.8 billion a month. I care about money moving correctly the first time: idempotent APIs, a humane on-call and audits passed without drama. I still review designs and write code when needed.",
	experience: [
		{
			company: "Tillstone Payments",
			position: "Engineering Manager, Payments Core",
			location: "Denver",
			period: "Feb 2023 – Present",
			bullets: [
				"Lead 18 engineers in three squads owning card acquiring, ACH and merchant settlement; hired eight and promoted three.",
				"Raised payment API availability from 99.90% to 99.98% and cut monthly incident minutes by 70%.",
				"Took 40 services through PCI DSS 4.0 certification with zero major findings.",
			],
		},
		{
			company: "Tillstone Payments",
			position: "Senior Backend Engineer",
			location: "Denver",
			period: "Mar 2020 – Jan 2023",
			bullets: [
				"Designed a double-entry ledger in Go and PostgreSQL for 2 million transactions a day; reconciliation fell from three days to four hours.",
				"Moved settlement batch jobs to Kafka streams; merchants now receive funds the same day instead of T+2.",
			],
		},
		{
			company: "Quartzridge Lending",
			position: "Backend Engineer",
			location: "Boulder",
			period: "Aug 2015 – Feb 2020",
			bullets: [
				"Built the loan disbursement and repayment APIs in Java for 600,000 borrowers.",
				"Added a fraud rules engine that blocked $3.2 million of suspicious applications in its first year.",
			],
		},
	],
	education: [
		{
			school: "University of Colorado Boulder",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "GPA 3.55",
			location: "Boulder",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Backend", keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"] },
		{ name: "Payments", keywords: ["Ledgers & reconciliation", "ISO 8583", "ACH", "PCI DSS"] },
		{ name: "Platform", keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"] },
		{ name: "Leadership", keywords: ["Hiring", "Incident management", "1:1 coaching", "OKRs"] },
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", date: "2022" },
		{ title: "PCI Professional (PCIP)", issuer: "PCI Security Standards Council", date: "2023" },
		{ title: "Engineering Leadership Program", issuer: "Front Range Tech Academy", date: "2024" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Arabic", fluency: "Fluent", level: 5 },
		{ language: "French", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
