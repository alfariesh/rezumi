import type { Persona } from "../persona";

/** Menara: a project finance manager for public infrastructure in Kuala Lumpur. */
export const menara: Persona = {
	name: "Kelvin Ng, CFA",
	headline: "Pengurus Pembiayaan Projek · Lebuh Raya & Pelabuhan",
	email: "kelvin.ng@example.com",
	phone: "+60 12-555 3138",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/kelvin-ng-pf",
			link: "https://example.com",
		},
	],
	summary:
		"**Pemegang piagam CFA dengan dua belas tahun pengalaman dalam pembiayaan infrastruktur**, kini bertanggungjawab ke atas lebuh raya dan pelabuhan bagi syarikat milik kerajaan. Saya telah menyelesaikan pinjaman projek, sukuk dan kontrak PPP bernilai RM6.4 bilion, dengan model yang dipercayai bank dan struktur yang diluluskan pengawal selia.",
	experience: [
		{
			company: "Infrastruktur Tanjung Bendera Berhad",
			position: "Pengurus Pembiayaan Projek",
			location: "Kuala Lumpur",
			period: "01/2022 – Kini",
			bullets: [
				"Menyelesaikan pinjaman sindiket RM3 bilion bersama tujuh bank untuk 112 km lebuh raya, 65 mata asas bawah bajet.",
				"Menstruktur sukuk hijau pertama (RM950 juta, dilanggan 3.1 kali) untuk dua pembesaran pelabuhan.",
				"Mengetuai lima penganalisis; semakan bank siap dalam sepuluh hari, bukan empat minggu, berkat model standard.",
			],
		},
		{
			company: "Bank Infrastruktur Seri Mahkota",
			position: "Pengurus Kanan, Pembiayaan Infrastruktur",
			location: "Kuala Lumpur",
			period: "03/2017 – 12/2021",
			bullets: [
				"Meluluskan dan memantau pembiayaan RM2 bilion untuk jalan, loji janakuasa dan projek air, tanpa kemungkiran.",
				"Mengetuai usaha wajar untuk sebelas bidaan PPP.",
			],
		},
		{
			company: "Perunding Meranti & Rakan",
			position: "Penganalisis, Khidmat Transaksi",
			location: "Kuala Lumpur",
			period: "08/2014 – 02/2017",
			bullets: ["Model kewangan untuk 14 tender awam, daripada kajian kebolehlaksanaan hingga penutupan."],
		},
	],
	education: [
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Sarjana",
			area: "Kewangan Gunaan",
			grade: "PNGK 3.84",
			location: "Bangi",
			period: "2012 – 2014",
		},
		{
			school: "Universiti Teknologi Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Kejuruteraan Awam",
			grade: "PNGK 3.58",
			location: "Johor Bahru",
			period: "2008 – 2012",
		},
	],
	skills: [
		{
			name: "Pembiayaan Projek",
			keywords: ["Model Kewangan", "Struktur Kredit", "Pinjaman Sindiket"],
		},
		{
			name: "Pasaran Modal",
			keywords: ["Sukuk Hijau", "Nota Jangka Sederhana", "Penarafan"],
		},
		{
			name: "Sektor Awam",
			keywords: ["Kontrak PPP", "Model Bayaran Ketersediaan", "Jaminan Kerajaan"],
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified PPP Professional (CP3P)",
			issuer: "APMG International",
			date: "2021",
		},
	],
	languages: [
		{
			language: "Bahasa Mandarin",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Baik",
			level: 3,
		},
	],
	awards: [
		{
			title: "Pembiayaan Lebuh Raya Terbaik",
			awarder: "Anugerah Infrastruktur Serantau",
			date: "2024",
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
