import type { Persona } from "../persona";

/** Tepi: a machine learning researcher in Cardiff building language models for Celtic and other minority languages. */
export const tepi: Persona = {
	name: "Rhys Morgan",
	headline: "Machine Learning Researcher · Celtic NLP",
	email: "rhys.morgan@example.com",
	phone: "+44 29 2018 0274",
	location: "Cardiff, Wales",
	website: { url: "https://example.com", label: "rhysmorgan.example" },
	details: [
		{ icon: "github", text: "github.com/rhys-morgan-nlp", link: "https://example.com" },
		{ icon: "id-card", text: "ORCID 0000-0003-5552-6048", link: "https://example.com" },
	],
	summary:
		"**Applied scientist building language models that work for Europe’s minority languages, not just English.** Nine years in NLP research and production, from low-resource machine translation to speech recognition for Welsh and Irish. My models serve 4 million requests a day, and my open datasets are used by more than 30 research groups.",
	experience: [
		{
			company: "Lanternfish AI Lab",
			position: "Senior Research Scientist, NLP",
			location: "Cardiff",
			period: "Jan 2023 – Present",
			bullets: [
				"Lead a team of five training a 7-billion-parameter model for Welsh, Irish and 10 other minority languages; it beats open baselines by 9 points on our benchmark.",
				"Released CeltEval, a 40-task benchmark now used by 30 universities and labs.",
			],
		},
		{
			company: "Plainspoken",
			position: "Applied Scientist, Speech",
			location: "Bristol",
			period: "Mar 2020 – Dec 2022",
			bullets: [
				"Built Welsh and Irish speech recognition for a call-center product; word error rate fell from 31% to 14%.",
				"Designed the pipeline that collected 6,000 hours of speech from 1,900 paid volunteer speakers.",
			],
		},
		{
			company: "Cardiff University",
			position: "Research Assistant, Computational Linguistics",
			location: "Cardiff",
			period: "Sep 2017 – Feb 2020",
			bullets: ["Built a 2-million-sentence English–Welsh parallel corpus, now open to all."],
		},
	],
	publications: [
		{
			title: "CeltEval: a benchmark for language models in Welsh, Irish and ten minority languages",
			publisher: "Conference on Low-Resource Language Technology 2025",
			date: "2025",
			description: "First author, with S. Hughes, N. Kerrigan and M. Tan",
		},
		{
			title: "Cheap tokens, fair models: vocabulary design for Celtic languages",
			publisher: "Journal of Minority Language Computing 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Welsh and Irish ASR",
			publisher: "Workshop on Speech for Under-Resourced Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "University of Edinburgh",
			degree: "Master of Science",
			area: "Artificial Intelligence",
			grade: "With distinction",
			location: "Edinburgh",
			period: "2016 – 2017",
		},
		{
			school: "Swansea University",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "First-class honors",
			location: "Swansea",
			period: "2012 – 2015",
		},
	],
	skills: [
		{ name: "Research", keywords: ["Language modeling", "Machine translation", "Speech recognition", "Evaluation"] },
		{ name: "Engineering", keywords: ["Distillation", "Data pipelines", "MLOps"] },
		{ name: "Tools", keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"] },
	],
	awards: [
		{ title: "Best Paper Award", awarder: "Conference on Low-Resource Language Technology", date: "2025" },
		{ title: "Young Researcher Grant", awarder: "Severn Language Trust · £60,000", date: "2024" },
		{ title: "Master’s Scholarship", awarder: "Brecon Education Fund", date: "2016" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Welsh", fluency: "Native", level: 5 },
		{ language: "Irish", fluency: "Professional", level: 4 },
		{ language: "Breton", fluency: "Conversational", level: 3 },
	],
	layout: { main: ["summary", "experience", "publications", "education"], sidebar: ["skills", "awards", "languages"] },
};
