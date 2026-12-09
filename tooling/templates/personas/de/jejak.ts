import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Hanover. */
export const jejak: Persona = {
	name: "Anke Thielmann",
	headline: "Engineering Managerin · Agrarplattform",
	email: "anke.thielmann@example.com",
	phone: "+49 171 3920021",
	location: "Hannover",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/anke-thielmann-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/anke-thielmann-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Engineering Managerin, die als Praktikantin mit SQL-Berichten begann** und über Backend und Plattform in die Teamleitung kam. Ich führe zwei Teams für Bestellungen und Auszahlungen an 48.000 Höfe und stehe für ruhige Releases, klare Zuständigkeiten und Menschen, die sich weiterentwickeln.",
	experience: [
		{
			company: "Ackerlotse",
			position: "Engineering Managerin",
			location: "Hannover",
			period: "01/2023 – heute",
			bullets: [
				"14 Entwickler in zwei Teams für Bestellung und Auszahlung.",
				"Von einem auf 30 Deployments pro Woche gesteigert; Fehlerquote bei Änderungen von 14 % auf 4 % gesenkt.",
				"Neun Personen eingestellt, vier befördert; 93 % bleiben über ein Jahr.",
			],
		},
		{
			company: "Ackerlotse",
			position: "Senior Softwareentwicklerin",
			location: "Hannover",
			period: "03/2021 – 12/2022",
			bullets: [
				"Auszahlungen in Go neu gebaut; Fehlbuchungen von 2,1 % auf 0,2 % gesenkt.",
				"22 Services ohne Ausfall auf Kubernetes umgezogen.",
			],
		},
		{
			company: "Regalwelt Digital",
			position: "Senior Softwareentwicklerin",
			location: "Braunschweig",
			period: "07/2018 – 02/2021",
			bullets: [
				"E-Book-Suche über 2 Mio. Titel; p95-Latenz von 900 auf 120 ms.",
				"Monolith in fünf Services geteilt; drei Teams releasen unabhängig.",
				"Sechs Juniors betreut und schriftliche Design-Reviews eingeführt.",
			],
		},
		{
			company: "Lerchenfeld Datensysteme",
			position: "Softwareentwicklerin",
			location: "Göttingen",
			period: "08/2015 – 06/2018",
			bullets: [
				"APIs mit Java und PostgreSQL für die Schulanmeldung in elf Städten.",
				"Erste automatisierte Tests, 70 % Abdeckung der Kernmodule.",
			],
		},
		{
			company: "Lerchenfeld Datensysteme",
			position: "Praktikantin Softwareentwicklung",
			location: "Göttingen",
			period: "01/2015 – 07/2015",
			bullets: ["12 monatliche SQL-Berichte automatisiert."],
		},
	],
	education: [
		{
			school: "Leibniz Universität Hannover",
			degree: "Master of Science",
			area: "Informatik (berufsbegleitend)",
			grade: "Note 1,4",
			location: "Hannover",
			period: "2019 – 2021",
		},
		{
			school: "Georg-August-Universität Göttingen",
			degree: "Bachelor of Science",
			area: "Angewandte Informatik",
			grade: "Note 1,8",
			location: "Göttingen",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Codewerkstatt Leine e. V.",
			location: "Hannover",
			period: "2019 – heute",
			description: "Mentorin; 40 Quereinsteigerinnen beim Start in die Softwareentwicklung begleitet.",
		},
	],
	skills: [
		{
			name: "Technik",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Führung",
			keywords: ["Recruiting", "Karrierestufen", "Incident-Reviews", "OKRs"],
		},
		{
			name: "Umsetzung",
			keywords: ["Scrum", "DORA-Metriken", "Roadmapping"],
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Spanisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Bouldern",
		},
		{
			name: "Programmierkurse für Kinder",
		},
		{
			name: "Langlauf",
		},
	],
	titles: {
		volunteer: "Ehrenamt",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
