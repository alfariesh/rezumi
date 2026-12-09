import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for minority languages in Inverness. */
export const tepi: Persona = {
	name: "Ruaridh MacAulay",
	headline: "Machine Learning Researcher · Minority Languages",
	email: "ruaridh.macaulay@example.com",
	phone: "07700 900039",
	location: "Inverness",
	website: {
		url: "https://example.com",
		label: "ruaridhmacaulay.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/ruaridh-macaulay-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-2296-0714",
			link: "https://example.com",
		},
	],
	summary:
		"**Language model researcher working on Scottish Gaelic, Welsh, Irish and other small languages of Europe.** Nine years in NLP research and production, from machine translation to speech recognition. My models answer 4 million requests a day, and my open datasets are used by over 30 research groups.",
	experience: [
		{
			company: "Marram AI",
			position: "Senior Research Scientist, NLP",
			location: "Inverness",
			period: "Jan 2023 – Present",
			bullets: [
				"Lead a team of five on a 7-billion-parameter model in 12 minority languages; 9 points ahead of comparable open models.",
				"Released the GaelEval benchmark with 40 tasks, used by 30 universities and labs.",
			],
		},
		{
			company: "Tuath Speech Technologies",
			position: "Applied Scientist, Speech",
			location: "Glasgow",
			period: "Mar 2020 – Dec 2022",
			bullets: [
				"Speech recognition for Scottish Gaelic and Irish; word error rate down from 31% to 14%.",
				"Collected 6,000 hours of voice recordings from 1,900 paid speakers.",
			],
		},
		{
			company: "University of the Highlands and Islands",
			position: "Research Assistant, Computational Linguistics",
			location: "Isle of Skye",
			period: "Sep 2017 – Feb 2020",
			bullets: ["Built an open Gaelic–English parallel corpus of 2 million sentences."],
		},
	],
	publications: [
		{
			title: "GaelEval: a benchmark for language models in twelve minority languages",
			publisher: "Conference on Lesser-Resourced Languages 2025",
			date: "2025",
			description: "Lead author, with S. Rees, N. Ó Briain and M. Kerr",
		},
		{
			title: "Cheap tokens, fair models: vocabularies for Scottish Gaelic",
			publisher: "Journal of Minority Languages and Technology 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Scottish Gaelic and Irish",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "University of Edinburgh",
			degree: "MSc",
			area: "Artificial Intelligence",
			grade: "Distinction",
			location: "Edinburgh",
			period: "2016 – 2017",
		},
		{
			school: "University of Glasgow",
			degree: "BSc (Hons)",
			area: "Computing Science",
			grade: "First-class honours",
			location: "Glasgow",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Research",
			keywords: ["Language models", "Machine translation", "Speech recognition", "Evaluation"],
		},
		{
			name: "Technical",
			keywords: ["Distillation", "Data pipelines", "MLOps"],
		},
		{
			name: "Tools",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Conference on Lesser-Resourced Languages",
			date: "2025",
		},
		{
			title: "Early Career Researcher Grant",
			awarder: "Linguistic Diversity Trust · £90,000",
			date: "2024",
		},
		{
			title: "MSc Scholarship",
			awarder: "Hebridean Education Fund",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Scottish Gaelic",
			fluency: "Native",
			level: 5,
		},
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Irish",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Welsh",
			fluency: "Good",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
