import type { Persona } from "../persona";

/** Bingkai: a public policy analyst at a think tank who also lectures in public administration. */
export const bingkai: Persona = {
	name: "Andi Tenri Azizah",
	headline: "Analis Kebijakan Senior · Desentralisasi Fiskal",
	email: "tenri.azizah@email.com",
	phone: "+62 811 5556 2093",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/tenriazizah", link: "https://linkedin.com/in/tenriazizah" },
		{ icon: "id-card", text: "ORCID 0000-0003-5556-2917", link: "https://orcid.org/0000-0003-5556-2917" },
	],
	summary:
		"**Peneliti kebijakan dengan sebelas tahun pengalaman di bidang desentralisasi fiskal, dana desa, dan layanan dasar di Indonesia timur.** Saya merancang studi lapangan, mengolah temuan menjadi policy brief yang dapat ditindaklanjuti kementerian dan pemerintah daerah, serta mengajar analisis kebijakan publik bagi mahasiswa S1.",
	experience: [
		{
			company: "Pusat Riset Kebijakan Lontara",
			position: "Analis Kebijakan Senior",
			location: "Jakarta",
			period: "Mar 2021 – Sekarang",
			bullets: [
				"Memimpin program desentralisasi fiskal: 6 peneliti, hibah Rp 4,2 miliar, dan 11 studi sejak 2021.",
				"Menyurvei 1.200 desa tentang belanja dana desa; temuannya menjadi masukan bagi revisi formula alokasi pada 2024.",
			],
		},
		{
			company: "Universitas Tirta Kencana",
			position: "Dosen Tidak Tetap, Administrasi Publik",
			location: "Jakarta",
			period: "Feb 2022 – Sekarang",
			bullets: [
				"Mengampu Analisis Kebijakan Publik dan Metode Penelitian bagi 90 mahasiswa per semester; membimbing 14 skripsi.",
			],
		},
		{
			company: "Yayasan Suara Desa Timur",
			position: "Staf Peneliti",
			location: "Makassar",
			period: "Jul 2015 – Jan 2019",
			bullets: [
				"Menjalankan survei rumah tangga di 60 desa di Sulawesi Selatan dan Sulawesi Tenggara; melatih 40 enumerator lokal.",
			],
		},
	],
	education: [
		{
			school: "Australian National University",
			degree: "Master of Public Policy",
			area: "Analisis Kebijakan",
			location: "Canberra, Australia",
			period: "2019 – 2020",
		},
		{
			school: "Universitas Hasanuddin",
			degree: "Sarjana Administrasi Publik (S.A.P.)",
			area: "Ilmu Administrasi Negara",
			grade: "IPK 3,76",
			location: "Makassar",
			period: "2011 – 2015",
		},
	],
	publications: [
		{
			title: "Who captures the village fund? Evidence from 1,200 Indonesian villages",
			publisher: "Asia-Pacific Decentralisation Review 8(2)",
			date: "2025",
			description: "Bersama M. Lubis dan P. Hartley",
		},
		{
			title: "Transfer berbasis kinerja dan mutu layanan dasar di Sulawesi",
			publisher: "Jurnal Kebijakan Publik Nusantara 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Hibah riset Rp 850 juta",
			awarder: "Dana Riset Kebijakan Nusantara",
			date: "2023",
		},
		{
			title: "Makalah Terbaik, Bidang Kebijakan Publik",
			awarder: "Kongres Administrasi Publik Indonesia",
			date: "2024",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Bugis", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih (IELTS 8,0)", level: 5 },
	],
	titles: { awards: "Penghargaan & Hibah" },
	columns: { awards: 2, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
