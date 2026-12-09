import type { Persona } from "../persona";

/** Tepi: a machine learning researcher for minority languages in Kuching. */
export const tepi: Persona = {
	name: "Adrian anak Gerinang",
	headline: "Penyelidik Pembelajaran Mesin · Bahasa Minoriti",
	email: "adrian.gerinang@example.com",
	phone: "+60 13-555 8039",
	location: "Kuching, Sarawak",
	website: {
		url: "https://example.com",
		label: "adriananakgerinang.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/adrian-gerinang-nlp",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5559-0237",
			link: "https://example.com",
		},
	],
	summary:
		"**Penyelidik model bahasa yang turut memahami bahasa Iban, Kadazandusun dan bahasa kecil lain di Asia Tenggara.** Sembilan tahun pengalaman dalam penyelidikan dan produksi NLP, daripada terjemahan mesin hingga pengecaman pertuturan. Model saya menjawab 4 juta permintaan sehari, dan set data terbuka saya digunakan lebih 30 kumpulan penyelidikan.",
	experience: [
		{
			company: "Makmal AI Kelip-Kelip",
			position: "Saintis Penyelidikan Kanan, NLP",
			location: "Kuching",
			period: "01/2023 – Kini",
			bullets: [
				"Mengetuai pasukan lima orang untuk model 7 bilion parameter dalam 12 bahasa minoriti; 9 mata lebih baik daripada model terbuka setanding.",
				"Menerbitkan penanda aras BorneoEval dengan 40 tugasan, digunakan 30 universiti dan makmal.",
			],
		},
		{
			company: "Teknologi Bahasa Tutur",
			position: "Saintis Gunaan, Pertuturan",
			location: "Kuala Lumpur",
			period: "03/2020 – 12/2022",
			bullets: [
				"Pengecaman pertuturan untuk bahasa Iban dan Kadazandusun; kadar ralat perkataan turun daripada 31% kepada 14%.",
				"Mengumpul 6,000 jam rakaman suara daripada 1,900 penutur berbayar.",
			],
		},
		{
			company: "Universiti Malaysia Sarawak",
			position: "Pembantu Penyelidik, Linguistik Pengiraan",
			location: "Kota Samarahan",
			period: "09/2017 – 02/2020",
			bullets: ["Membina korpus selari terbuka Melayu–Iban dengan 2 juta ayat."],
		},
	],
	publications: [
		{
			title: "BorneoEval: a benchmark for language models in twelve minority languages",
			publisher: "Persidangan Bahasa Kecil Asia 2025",
			date: "2025",
			description: "Pengarang utama, bersama S. Hamdan, N. Lim dan M. Tan",
		},
		{
			title: "Token murah, model adil: perbendaharaan kata untuk bahasa Iban",
			publisher: "Jurnal Bahasa Minoriti dan Teknologi 8(1)",
			date: "2024",
		},
		{
			title: "Crowd-sourced speech corpora for Iban and Kadazandusun",
			publisher: "Workshop on Speech for Small Languages",
			date: "2022",
		},
	],
	education: [
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Sarjana Sains",
			area: "Kecerdasan Buatan",
			grade: "PNGK 3.93",
			location: "Bangi",
			period: "2015 – 2017",
		},
		{
			school: "Universiti Malaysia Sarawak",
			degree: "Ijazah Sarjana Muda",
			area: "Sains Komputer",
			grade: "PNGK 3.75",
			location: "Kota Samarahan",
			period: "2012 – 2015",
		},
	],
	skills: [
		{
			name: "Penyelidikan",
			keywords: ["Model Bahasa", "Terjemahan Mesin", "Pengecaman Pertuturan", "Penilaian"],
		},
		{
			name: "Teknikal",
			keywords: ["Distilasi", "Saluran Data", "MLOps"],
		},
		{
			name: "Alatan",
			keywords: ["Python", "PyTorch", "JAX", "Hugging Face", "Kubernetes"],
		},
	],
	awards: [
		{
			title: "Best Paper Award",
			awarder: "Persidangan Bahasa Kecil Asia",
			date: "2025",
		},
		{
			title: "Geran Penyelidik Muda",
			awarder: "Yayasan Kepelbagaian Bahasa Borneo · RM200,000",
			date: "2024",
		},
		{
			title: "Biasiswa Sarjana",
			awarder: "Dana Pendidikan Batang Ai",
			date: "2016",
		},
	],
	languages: [
		{
			language: "Bahasa Iban",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Kadazandusun",
			fluency: "Baik",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards", "languages"],
	},
};
