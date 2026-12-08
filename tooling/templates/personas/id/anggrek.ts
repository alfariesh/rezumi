import type { Persona } from "../persona";

/** Anggrek: a guest experience director at a boutique resort group in Bali. */
export const anggrek: Persona = {
	name: "Ni Komang Ayu Widyastuti",
	headline: "Direktur Pengalaman Tamu · Resor Butik",
	email: "ayu.widyastuti@email.com",
	phone: "+62 812 5553 7146",
	location: "Ubud, Bali",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ayuwidyastuti",
			link: "https://linkedin.com/in/ayuwidyastuti",
		},
	],
	summary:
		"**Pemimpin hospitality dengan empat belas tahun pengalaman di hotel mewah dan butik di Bali, Lombok, dan Yogyakarta.** Saya memimpin pengalaman tamu di lima resor, mengubah keramahan khas Bali menjadi standar layanan yang bisa dijalankan tim setiap hari. Skor ulasan, tamu yang kembali, dan retensi staf adalah ukuran kinerja saya.",
	experience: [
		{
			company: "Kirta Arum Resorts",
			position: "Director of Guest Experience",
			location: "Ubud, Bali",
			period: "Apr 2021 – Sekarang",
			bullets: [
				"Memimpin pengalaman tamu di lima resor dengan 212 vila dan suite, membawahi 9 manajer dan 140 staf front-of-house.",
				"Menaikkan rata-rata skor ulasan grup dari 9,1 menjadi 9,6 dan tamu yang kembali menginap dari 18% menjadi 31% dalam tiga tahun.",
			],
		},
		{
			company: "Segara Kencana Hotels",
			position: "Guest Relations & Front Office Manager",
			location: "Lombok",
			period: "Jan 2016 – Mar 2021",
			bullets: [
				"Membuka hotel tepi pantai berkapasitas 64 kamar; mencapai okupansi 82% dan rating tamu 4,8 pada tahun pertama beroperasi penuh.",
			],
		},
		{
			company: "Ndalem Sekar Heritage Hotel",
			position: "Guest Relations Officer",
			location: "Yogyakarta",
			period: "Agu 2012 – Des 2015",
			bullets: [
				"Melayani lebih dari 300 tamu VIP dan rombongan pernikahan per tahun; melatih 25 staf baru tentang tur budaya dan etiket pelayanan.",
			],
		},
	],
	education: [
		{
			school: "Universitas Udayana",
			degree: "Magister Manajemen (M.M.)",
			area: "Manajemen Pariwisata",
			grade: "IPK 3,84",
			location: "Denpasar",
			period: "2018 – 2020",
		},
		{
			school: "Politeknik Pariwisata Bali",
			degree: "Sarjana Terapan Pariwisata (S.Tr.Par.)",
			area: "Manajemen Perhotelan",
			grade: "IPK 3,71",
			location: "Badung, Bali",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Pengalaman tamu",
			keywords: ["Desain layanan", "Standar layanan mewah", "Penanganan keluhan"],
		},
		{
			name: "Kepemimpinan",
			keywords: ["Pelatihan staf", "Tim multi-properti", "Penganggaran"],
		},
		{ name: "Sistem", keywords: ["Opera PMS", "Revinate", "ReviewPro"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 5 },
		{ language: "Bahasa Jepang", fluency: "Percakapan", level: 3 },
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{
			title: "Sertifikat Kompetensi General Manager Hotel",
			issuer: "BNSP",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Pengalaman Tamu Terbaik, Grup Resor Butik",
			awarder: "Nusantara Hospitality Awards",
			date: "2025",
		},
	],
	columns: { skills: 3, languages: 3, certifications: 2 },
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
