import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for minority languages in Saarbrücken. */
export const tepi: Persona = {
	name: "Jannis Krawietz",
	headline: "Machine-Learning-Forscher · Minderheitensprachen",
	email: "jannis.krawietz@example.com",
	phone: "+49 171 3920039",
	location: "Saarbrücken",
	website: {
		url: "https://example.com",
		label: "janniskrawietz.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/jannis-krawietz-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5553-8127",
			link: "https://example.com",
		},
	],
	summary:
		"**Forscher für Sprachmodelle, die auch Sorbisch, Friesisch und andere kleine Sprachen Europas verstehen.** Neun Jahre Erfahrung in NLP-Forschung und Produktion, von maschineller Übersetzung bis Spracherkennung. Meine Modelle beantworten 4 Mio. Anfragen am Tag, meine offenen Datensätze nutzen über 30 Forschungsgruppen.",
	experience: [
		{
			company: "KI-Labor Laternenfisch",
			position: "Senior Research Scientist, NLP",
			location: "Saarbrücken",
			period: "01/2023 – heute",
			bullets: [
				"Leitung eines fünfköpfigen Teams für ein Modell mit 7 Mrd. Parametern in 12 Minderheitensprachen; 9 Punkte besser als offene Vergleichsmodelle.",
				"Benchmark SorbEval mit 40 Aufgaben veröffentlicht, genutzt von 30 Hochschulen und Laboren.",
			],
		},
		{
			company: "Klartext Sprachtechnik",
			position: "Applied Scientist, Sprache",
			location: "Dresden",
			period: "03/2020 – 12/2022",
			bullets: [
				"Spracherkennung für Sorbisch und Friesisch entwickelt; Wortfehlerrate von 31 % auf 14 % gesenkt.",
				"6.000 Stunden Sprachaufnahmen mit 1.900 bezahlten Sprechern gesammelt.",
			],
		},
		{
			company: "Universität Leipzig",
			position: "Wissenschaftliche Hilfskraft, Computerlinguistik",
			location: "Leipzig",
			period: "09/2017 – 02/2020",
			bullets: ["Offenes Parallelkorpus Deutsch–Sorbisch mit 2 Mio. Sätzen aufgebaut."],
		},
	],
	publications: [
		{
			title: "SorbEval: a benchmark for language models in twelve minority languages",
			publisher: "Konferenz für kleine Sprachen 2025",
			date: "2025",
			description: "Erstautor, mit S. Hanke, N. Petersen und M. Tan",
		},
		{
			title: "Günstige Tokens, faire Modelle: Vokabulare für Sorbisch",
			publisher: "Zeitschrift für Minderheitensprachen und Technik 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Sorbian and Frisian",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "Universität des Saarlandes",
			degree: "Master of Science",
			area: "Language Science and Technology",
			grade: "Note 1,1",
			location: "Saarbrücken",
			period: "2015 – 2017",
		},
		{
			school: "Universität Leipzig",
			degree: "Bachelor of Science",
			area: "Informatik",
			grade: "Note 1,5",
			location: "Leipzig",
			period: "2012 – 2015",
		},
	],
	skills: [
		{
			name: "Forschung",
			keywords: ["Sprachmodelle", "Maschinelle Übersetzung", "Spracherkennung", "Evaluation"],
		},
		{
			name: "Technik",
			keywords: ["Destillation", "Datenpipelines", "MLOps"],
		},
		{
			name: "Tools",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Konferenz für kleine Sprachen",
			date: "2025",
		},
		{
			title: "Nachwuchsförderung",
			awarder: "Stiftung Sprachvielfalt Lausitz · 60.000 €",
			date: "2024",
		},
		{
			title: "Masterstipendium",
			awarder: "Bildungsfonds Saaraue",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Obersorbisch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Friesisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
