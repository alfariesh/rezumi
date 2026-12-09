import type { Persona } from "../persona";

/** Menara, the accent-topped left sidebar: a project finance manager at a state-owned toll road and port developer. */
export const menara: Persona = {
	name: "Benny Simanjuntak, CFA",
	headline: "Project Finance Manager · Jalan Tol & Pelabuhan",
	email: "benny.simanjuntak@email.com",
	phone: "+62 813 5559 7286",
	location: "Jakarta, Indonesia",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/bennysmjt",
			link: "https://linkedin.com/in/bennysmjt",
		},
	],
	summary:
		"**Pemegang gelar CFA dengan dua belas tahun pengalaman di pembiayaan infrastruktur**, kini menghimpun pendanaan untuk jalan tol dan pelabuhan sebuah BUMN infrastruktur. Saya telah menuntaskan pinjaman proyek, obligasi, dan skema KPBU senilai Rp21 triliun, dengan model keuangan yang dipercaya kreditur dan struktur yang disetujui regulator. Saya terbiasa bekerja di antara bank, kementerian, dan tim konstruksi.",
	experience: [
		{
			company: "PT Bentang Infrastruktur Nusantara (Persero)",
			position: "Project Finance Manager",
			location: "Jakarta",
			period: "Jan 2022 – Sekarang",
			bullets: [
				"Menuntaskan pinjaman sindikasi Rp9,8 triliun dari tujuh bank untuk jalan tol sepanjang 112 km, dengan bunga 65 bps di bawah anggaran.",
				"Menstrukturkan obligasi hijau pertama perusahaan (Rp3 triliun, kelebihan permintaan 3,1 kali) untuk mendanai perluasan dua pelabuhan.",
				"Memimpin lima analis; templat model standar memangkas waktu tinjauan kreditur dari empat minggu menjadi sepuluh hari.",
			],
		},
		{
			company: "Bank Pembangunan Kencana",
			position: "Assistant Vice President, Pembiayaan Infrastruktur",
			location: "Jakarta",
			period: "Mar 2017 – Des 2021",
			bullets: [
				"Mengatur dan memantau pinjaman Rp6,5 triliun untuk jalan tol, pembangkit listrik, dan air minum, tanpa gagal bayar.",
				"Memimpin uji tuntas 11 tender KPBU, mencakup risiko lalu lintas, konstruksi, dan pengadaan lahan.",
			],
		},
		{
			company: "Saka Mitra Konsultan",
			position: "Analis, Transaction Advisory",
			location: "Jakarta",
			period: "Agu 2014 – Feb 2017",
			bullets: [
				"Menyusun model keuangan untuk 14 tender infrastruktur pemerintah, dari studi kelayakan hingga financial close.",
			],
		},
	],
	education: [
		{
			school: "The University of Melbourne",
			degree: "Master of Finance",
			area: "Keuangan (penerima beasiswa LPDP)",
			location: "Melbourne, Australia",
			period: "2013 – 2014",
		},
		{
			school: "Universitas Sumatera Utara",
			degree: "Sarjana Teknik (S.T.)",
			area: "Teknik Sipil",
			grade: "IPK 3,62",
			location: "Medan",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Pembiayaan proyek",
			keywords: ["Pemodelan keuangan", "Struktur utang", "Pinjaman sindikasi"],
		},
		{
			name: "Pasar modal",
			keywords: ["Obligasi hijau", "Sukuk", "Pemeringkatan kredit"],
		},
		{
			name: "Pemerintah & KPBU",
			keywords: ["Struktur KPBU", "Dukungan kelayakan", "Penjaminan pemerintah"],
		},
	],
	certifications: [
		{ title: "CFA Charterholder", issuer: "CFA Institute", date: "2019" },
		{ title: "Certified PPP Professional (CP3P)", issuer: "APMG International", date: "2021" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Batak Toba", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 5 },
	],
	awards: [
		{
			title: "Pembiayaan Jalan Tol Terbaik",
			awarder: "Anugerah Pembiayaan Infrastruktur Nusantara",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
