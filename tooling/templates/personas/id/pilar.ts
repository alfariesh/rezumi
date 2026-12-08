import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional development bank in West Sumatra. */
export const pilar: Persona = {
	name: "Hafizh Rahman Chaniago",
	headline: "Manajer Risiko Kredit · Bank Pembangunan Daerah",
	email: "hafizh.chaniago@email.com",
	phone: "+62 813 5557 4820",
	location: "Padang, Sumatera Barat",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/hafizhchaniago",
			link: "https://linkedin.com/in/hafizhchaniago",
		},
	],
	summary:
		"**Manajer risiko kredit dengan empat belas tahun pengalaman di bank daerah, bank umum, dan BPR.** Saya memimpin pengelolaan risiko kredit di bank pembangunan daerah dengan portofolio Rp 9,8 triliun, dari scorecard dan limit hingga laporan untuk direksi dan regulator. Tujuan saya: kredit UMKM dan pegawai terus tumbuh, sementara kredit bermasalah tetap rendah.",
	experience: [
		{
			company: "Bank Pembangunan Daerah Swarna Andalas",
			position: "Manajer Risiko Kredit",
			location: "Padang",
			period: "Jun 2021 – Sekarang",
			bullets: [
				"Memimpin 8 analis yang mengawasi portofolio kredit Rp 9,8 triliun di 46 kantor cabang.",
				"Menurunkan NPL gross dari 4,1% menjadi 2,6% dalam tiga tahun lewat daftar pantauan dini dan limit UMKM yang lebih ketat.",
				"Membangun scorecard aplikasi pertama bank untuk kredit pegawai; waktu persetujuan turun dari lima hari menjadi satu hari.",
			],
		},
		{
			company: "PT Bank Saka Niaga",
			position: "Analis Kredit Senior, UMKM",
			location: "Pekanbaru",
			period: "Mar 2016 – Mei 2021",
			bullets: [
				"Menelaah lebih dari 600 proposal kredit UMKM dan komersial senilai Rp 2,4 triliun; 94% rekomendasi saya disetujui komite kredit.",
				"Merestrukturisasi 180 kredit terdampak pandemi; 86% kembali lancar dalam satu tahun.",
			],
		},
		{
			company: "PT BPR Rangkiang Nagari",
			position: "Account Officer Kredit",
			location: "Bukittinggi",
			period: "Agu 2012 – Feb 2016",
			bullets: [
				"Mengelola 350 kredit mikro dan pertanian; menjaga tunggakan di bawah 2% selama tiga tahun berturut-turut.",
			],
		},
	],
	education: [
		{
			school: "Universitas Andalas",
			degree: "Magister Manajemen (M.M.)",
			area: "Manajemen Keuangan",
			grade: "IPK 3,82",
			location: "Padang",
			period: "2022 – 2024",
		},
		{
			school: "Universitas Gadjah Mada",
			degree: "Sarjana Ekonomi (S.E.)",
			area: "Akuntansi",
			grade: "IPK 3,61",
			location: "Yogyakarta",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Sertifikasi Manajemen Risiko Level 4",
			issuer: "Lembaga Sertifikasi Profesi Perbankan",
			date: "2022",
		},
		{ title: "Financial Risk Manager (FRM)", issuer: "GARP", date: "2020" },
		{ title: "Analisis Kredit UMKM", issuer: "Institut Bankir Indonesia", date: "2017" },
		{
			title: "Pemodelan Risiko Kredit Basel III",
			issuer: "Akademi Risiko Perbankan Nusantara",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Risiko kredit",
			keywords: ["Scorecard", "Penetapan limit", "Stress test", "PSAK 71"],
		},
		{
			name: "Regulasi",
			keywords: ["Laporan profil risiko", "Basel III", "Pelaporan OJK"],
		},
		{ name: "Perangkat", keywords: ["SQL", "Python", "SAS", "Excel"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Minang", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	columns: { certifications: 2, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
