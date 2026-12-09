import type { Persona } from "../persona";

/** Purnama: a senior relationship manager in private banking in Jakarta. */
export const purnama: Persona = {
	photo: "purnama.jpg",
	name: "Anindya Dewi",
	headline: "Senior Relationship Manager · Private Banking",
	email: "anindya.dewi@email.com",
	phone: "+62 815 5556 0937",
	location: "Jakarta, Indonesia",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/anindyadewi", link: "https://linkedin.com/in/anindyadewi" }],
	summary:
		"**Private banker dengan pengalaman empat belas tahun di manajemen kekayaan**, kini mendampingi 48 keluarga dengan total aset Rp4,6 T. Saya menyusun portofolio sesuai tujuan keluarga, dari suksesi usaha hingga pendidikan anak di luar negeri, dan menjaga hubungan jangka panjang: tak satu pun dari 20 nasabah utama saya berpindah dalam lima tahun terakhir.",
	experience: [
		{
			company: "Bank Karsa Utama",
			position: "Senior Relationship Manager, Private Banking",
			location: "Jakarta",
			period: "Jan 2022 – Sekarang",
			bullets: [
				"Mengelola 48 keluarga ultra-high-net-worth dengan aset Rp4,6 T; menumbuhkan portofolio 38% dalam tiga tahun.",
				"Menghimpun dana baru Rp1,2 T pada 2025, tertinggi dari 26 private banker.",
				"Membina tiga RM junior; dua di antaranya dipromosikan dalam 18 bulan.",
			],
		},
		{
			company: "Bank Karsa Utama",
			position: "Relationship Manager, Private Banking",
			location: "Jakarta",
			period: "Jul 2018 – Des 2021",
			bullets: [
				"Menumbuhkan dana kelolaan 35 nasabah warisan dari Rp0,6 T menjadi Rp2,1 T.",
				"Menyusun portofolio obligasi dan reksa dana tanpa temuan di empat audit.",
				"Memperkenalkan tinjauan keluarga per kuartal bersama penasihat pajak dan hukum, yang diadopsi seluruh tim pada 2021.",
			],
		},
		{
			company: "Bank Samudra Raya",
			position: "Relationship Manager, Priority Banking",
			location: "Jakarta",
			period: "Mar 2014 – Jun 2018",
			bullets: [
				"Melayani 220 nasabah prioritas berdana Rp1,3 T; pendapatan fee naik 52%.",
				"Masuk tiga besar nasional penjualan bancassurance pada 2016 dan 2017.",
			],
		},
		{
			company: "Bank Samudra Raya",
			position: "Officer Development Program, Personal Banker",
			location: "Jakarta",
			period: "Agu 2011 – Feb 2014",
			bullets: ["Lulus program officer, lalu menambah dana cabang Rp85 miliar dalam setahun."],
		},
	],
	education: [
		{
			school: "Universitas Prasetiya Mulya",
			degree: "Magister Manajemen (M.M.)",
			area: "Keuangan (kelas eksekutif)",
			location: "Jakarta",
			period: "2016 – 2018",
		},
		{
			school: "Universitas Indonesia",
			degree: "Sarjana Ekonomi (S.E.)",
			area: "Manajemen",
			grade: "IPK 3,57",
			location: "Depok",
			period: "2007 – 2011",
		},
	],
	awards: [
		{
			title: "Private Banker of the Year",
			awarder: "Bank Karsa Utama",
			date: "2024",
			description: "Pertumbuhan dan retensi nasabah tertinggi di seluruh jaringan private banking.",
		},
		{
			title: "Dana Baru Bersih Terbaik",
			awarder: "Bank Karsa Utama",
			date: "2022",
			description: "Dana nasabah baru Rp640 miliar dalam satu tahun.",
		},
		{
			title: "President’s Club, Priority Banking",
			awarder: "Bank Samudra Raya",
			date: "2016, 2017",
			description: "Masuk 2% relationship manager prioritas terbaik nasional, dua tahun berturut-turut.",
		},
	],
	skills: [
		{
			name: "Penasihat kekayaan",
			keywords: ["Penyusunan portofolio", "Pendapatan tetap", "Perencanaan suksesi"],
		},
		{
			name: "Pengembangan nasabah",
			keywords: ["Prospek nasabah", "Family office", "KYC & APU-PPT"],
		},
	],
	certifications: [
		{ title: "Lisensi WMI", issuer: "OJK", date: "2019" },
		{ title: "Certified Financial Planner", issuer: "FPSB Indonesia", date: "2020" },
		{
			title: "Lisensi Agen Asuransi Jiwa",
			issuer: "Asosiasi Asuransi Jiwa Nusantara",
			date: "2014",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 5 },
		{ language: "Bahasa Mandarin", fluency: "Percakapan", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education", "awards"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
