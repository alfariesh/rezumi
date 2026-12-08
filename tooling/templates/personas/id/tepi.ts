import type { Persona } from "../persona";

/** Tepi: a machine learning researcher building language models for Indonesian and regional languages. */
export const tepi: Persona = {
	name: "Arya Mahardika",
	headline: "Peneliti Machine Learning · NLP Bahasa Indonesia",
	email: "arya.mahardika@email.com",
	phone: "+62 812 5553 8146",
	location: "Jakarta, Indonesia",
	website: { url: "https://aryamahardika.ai", label: "aryamahardika.ai" },
	details: [
		{ icon: "github", text: "github.com/aryamahardika", link: "https://github.com/aryamahardika" },
		{ icon: "id-card", text: "ORCID 0000-0003-5552-7719", link: "https://orcid.org/0000-0003-5552-7719" },
	],
	summary:
		"**Applied scientist yang membangun model bahasa untuk bahasa-bahasa daerah Indonesia, bukan hanya bahasa Indonesia.** Sembilan tahun berkiprah di riset dan produksi NLP, dari terjemahan mesin sumber daya rendah hingga pengenalan ucapan bahasa Jawa dan Sunda. Model saya melayani 4 juta permintaan per hari, dan dataset terbuka saya dipakai lebih dari 30 kelompok riset.",
	experience: [
		{
			company: "Lentera Nalar AI Lab",
			position: "Senior Research Scientist, NLP",
			location: "Jakarta",
			period: "Jan 2023 – Sekarang",
			bullets: [
				"Memimpin tim lima orang melatih model 7 miliar parameter untuk bahasa Indonesia dan 12 bahasa daerah; unggul 9 poin dari model terbuka di benchmark kami.",
				"Merilis NusaEval, benchmark 40 tugas yang kini dipakai lebih dari 30 kampus dan lab.",
			],
		},
		{
			company: "Suarakata",
			position: "Applied Scientist, Speech",
			location: "Bandung",
			period: "Mar 2020 – Des 2022",
			bullets: [
				"Membangun pengenalan ucapan bahasa Jawa dan Sunda untuk produk call center; word error rate turun dari 31% ke 14%.",
				"Merancang pipeline yang menghimpun 6.000 jam rekaman suara dari 1.900 penutur relawan berbayar.",
			],
		},
		{
			company: "Institut Teknologi Bandung",
			position: "Asisten Peneliti, Linguistik Komputasional",
			location: "Bandung",
			period: "Sep 2017 – Feb 2020",
			bullets: ["Menyusun korpus paralel Indonesia–Jawa berisi 2 juta kalimat yang dirilis dengan lisensi terbuka."],
		},
	],
	publications: [
		{
			title: "NusaEval: a benchmark for language models in Indonesian and twelve regional languages",
			publisher: "Conference on Low-Resource Language Technology 2025",
			date: "2025",
			description: "Penulis utama, bersama S. Hutapea, N. Rahim dan M. Tan",
		},
		{
			title: "Cheap tokens, fair models: vocabulary design for Austronesian languages",
			publisher: "Journal of Computational Linguistics in Asia 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Javanese and Sundanese ASR",
			publisher: "Workshop on Speech for Under-Resourced Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "University of Edinburgh",
			degree: "Master of Science",
			area: "Artificial Intelligence",
			grade: "Predikat distinction",
			location: "Edinburgh, Inggris",
			period: "2016 – 2017",
		},
		{
			school: "Institut Teknologi Bandung",
			degree: "Sarjana Teknik (S.T.)",
			area: "Teknik Informatika",
			grade: "IPK 3,71",
			location: "Bandung",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Riset",
			keywords: ["Pemodelan bahasa", "Terjemahan mesin", "Pengenalan ucapan", "Evaluasi"],
		},
		{
			name: "Rekayasa",
			keywords: ["Distilasi", "Pipeline data", "MLOps"],
		},
		{ name: "Perangkat", keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"] },
	],
	awards: [
		{
			title: "Makalah Terbaik",
			awarder: "Conference on Low-Resource Language Technology",
			date: "2025",
		},
		{
			title: "Hibah Peneliti Muda",
			awarder: "Yayasan Riset Bahasa Nusantara · Rp600 juta",
			date: "2024",
		},
		{ title: "Beasiswa Magister", awarder: "LPDP", date: "2016" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Bali", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih (IELTS 7,5)", level: 5 },
		{ language: "Bahasa Jawa", fluency: "Percakapan", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
