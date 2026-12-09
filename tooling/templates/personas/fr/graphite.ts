import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in Paris. */
export const graphite: Persona = {
	name: "Karim Haddad",
	headline: "Engineering Manager · Infrastructure de paiement",
	email: "karim.haddad@example.com",
	phone: "06 39 98 31 16",
	location: "Paris",
	website: {
		url: "https://example.com",
		label: "karimhaddad.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "karim-haddad-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "karim-haddad-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Engineering manager et ancien développeur back-end, onze ans dans la fintech**, aujourd’hui responsable d’une passerelle de paiement qui traite 1,1 Md€ par mois. L’argent doit arriver juste du premier coup : API idempotentes, files de traitement équitables et audits sans drame.",
	experience: [
		{
			company: "Virement Clair",
			position: "Engineering Manager, Core Paiements",
			location: "Paris",
			period: "02/2023 – aujourd’hui",
			bullets: [
				"18 ingénieurs en trois équipes (paiement carte, SEPA Instant, reversements marchands) ; huit recrutés, trois promus.",
				"Disponibilité des API de 99,90 % à 99,98 % et minutes d’incident en baisse de 70 %.",
				"40 services menés à la conformité PCI DSS 4.0 sans écart majeur.",
			],
		},
		{
			company: "Virement Clair",
			position: "Développeur back-end senior",
			location: "Paris",
			period: "03/2020 – 01/2023",
			bullets: [
				"Grand livre en partie double en Go et PostgreSQL, 2 millions de transactions/jour ; rapprochement en 4 h au lieu de 3 jours.",
				"Règlements migrés sur Kafka ; les marchands sont payés le jour même.",
			],
		},
		{
			company: "Prêt Calcaire",
			position: "Développeur back-end",
			location: "Lille",
			period: "08/2015 – 02/2020",
			bullets: [
				"API de décaissement et de remboursement en Java pour 600 000 emprunteurs.",
				"Règles antifraude ajoutées ; 2 M€ de demandes suspectes bloquées la première année.",
			],
		},
	],
	education: [
		{
			school: "INSA Lyon",
			degree: "Diplôme d’ingénieur",
			area: "Informatique",
			grade: "Mention Bien",
			location: "Villeurbanne",
			period: "2010 – 2015",
		},
	],
	skills: [
		{
			name: "Back-end",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Paiements",
			keywords: ["Grand livre & rapprochement", "ISO 20022", "SEPA Instant", "PCI DSS"],
		},
		{
			name: "Plateforme",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Management",
			keywords: ["Recrutement", "Gestion d’incidents", "Mentorat", "OKR"],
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
			title: "Leadership en ingénierie logicielle",
			issuer: "Collège Tech Saint-Lazare",
			date: "2024",
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Arabe",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Anglais",
			fluency: "Courant (C1)",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
