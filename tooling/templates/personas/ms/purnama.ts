import type { Persona } from "../persona";

/** Purnama: a private banker in Kuala Lumpur. */
export const purnama: Persona = {
	photo: "ms-purnama.webp",
	name: "Lim Mei Shan",
	headline: "Pengurus Perhubungan Kanan · Perbankan Persendirian",
	email: "meishan.lim@example.com",
	phone: "+60 12-555 9188",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lim-mei-shan",
			link: "https://example.com",
		},
	],
	summary:
		"**Jurubank persendirian dengan empat belas tahun pengalaman dalam pengurusan kekayaan**, kini untuk 48 keluarga dengan aset gabungan RM4.5 bilion. Saya menyusun portfolio mengikut matlamat keluarga, daripada pewarisan perniagaan hingga pengajian anak. Tiada satu pun daripada 20 hubungan terbesar saya hilang dalam lima tahun.",
	experience: [
		{
			company: "Teratak Private Bank",
			position: "Pengurus Perhubungan Kanan, Perbankan Persendirian",
			location: "Kuala Lumpur",
			period: "01/2022 – Kini",
			bullets: [
				"Mengurus 48 keluarga berharta tinggi dengan RM4.5 bilion; aset diurus naik 38% dalam tiga tahun.",
				"Memperoleh RM650 juta dana baharu bersih pada 2025, tempat pertama daripada 26.",
				"Membimbing tiga pegawai muda; dua dinaikkan pangkat dalam 18 bulan.",
			],
		},
		{
			company: "Teratak Private Bank",
			position: "Pengurus Perhubungan, Perbankan Persendirian",
			location: "Kuala Lumpur",
			period: "07/2018 – 12/2021",
			bullets: [
				"Mengembangkan portfolio 35 pelanggan warisan daripada RM590 juta kepada RM2 bilion.",
				"Portfolio bon dan dana tanpa teguran dalam empat audit.",
				"Memperkenalkan mesyuarat suku tahunan bersama penasihat cukai dan guaman.",
			],
		},
		{
			company: "Bank Pesisir Selatan",
			position: "Pegawai Pelanggan Premier",
			location: "Johor Bahru",
			period: "03/2014 – 06/2018",
			bullets: [
				"Mengurus 220 pelanggan premier dengan RM1.1 bilion; pendapatan yuran naik 52%.",
				"Antara tiga pegawai terbaik bank pada 2016 dan 2017.",
			],
		},
		{
			company: "Bank Pesisir Selatan",
			position: "Pelatih Pengurusan, kemudian Pegawai Perbankan",
			location: "Johor Bahru",
			period: "08/2011 – 02/2014",
			bullets: ["Menamatkan program pelatih; deposit cawangan naik RM40 juta."],
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Sarjana Pentadbiran Perniagaan",
			area: "Kewangan (separuh masa)",
			location: "Kuala Lumpur",
			period: "2016 – 2018",
		},
		{
			school: "Universiti Putra Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Ekonomi",
			grade: "PNGK 3.64",
			location: "Serdang",
			period: "2008 – 2011",
		},
	],
	awards: [
		{
			title: "Jurubank Persendirian Terbaik",
			awarder: "Teratak Private Bank",
			date: "2024",
			description: "Pertumbuhan dan pengekalan pelanggan terbaik dalam perbankan persendirian.",
		},
		{
			title: "Dana Baharu Terbanyak",
			awarder: "Teratak Private Bank",
			date: "2022",
			description: "RM500 juta dana pelanggan baharu dalam setahun.",
		},
		{
			title: "Kelab Pegawai Terbaik",
			awarder: "Bank Pesisir Selatan",
			date: "2016, 2017",
			description: "Dua tahun berturut-turut dalam 2% pegawai terbaik.",
		},
	],
	skills: [
		{
			name: "Pengurusan Kekayaan",
			keywords: ["Pembinaan Portfolio", "Bon", "Perancangan Pewarisan"],
		},
		{
			name: "Pembangunan Pelanggan",
			keywords: ["Prospek", "Pejabat Keluarga", "AML"],
		},
	],
	certifications: [
		{
			title: "Certified Financial Planner (CFP)",
			issuer: "Financial Planning Association of Malaysia",
			date: "2020",
		},
		{
			title: "Lesen CMSRL",
			issuer: "Suruhanjaya Sekuriti Malaysia",
			date: "2014",
		},
		{
			title: "Pengantara Insurans",
			issuer: "Institut Insurans Malaysia",
			date: "2019",
		},
	],
	languages: [
		{
			language: "Bahasa Kantonis",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
