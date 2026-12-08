import type { Persona } from "../persona";

/** Sekar: a textile designer and batik researcher who lectures at a design school in Surakarta. */
export const sekar: Persona = {
	name: "Kinanti Prameswari",
	headline: "Desainer Tekstil & Peneliti Batik",
	email: "kinanti.prameswari@email.com",
	phone: "+62 856 5551 3827",
	location: "Surakarta, Indonesia",
	website: { url: "https://kinanti.studio", label: "kinanti.studio" },
	details: [
		{ icon: "instagram", text: "@kinanti.wastra", link: "https://instagram.com/kinanti.wastra" },
		{ icon: "behance-02", text: "behance.net/kinantiprameswari", link: "https://behance.net/kinantiprameswari" },
	],
	summary:
		"**Desainer tekstil yang membawa batik pewarna alam ke dalam koleksi kontemporer.** Selama sepuluh tahun saya bekerja bersama perajin batik di Solo, Lasem dan Pekalongan, merancang motif dan palet warna untuk merek fesyen dan interior sekaligus mendokumentasikan teknik di baliknya. Saya juga mengajar desain tekstil dan meneliti pewarna nabati.",
	experience: [
		{
			company: "Wastra Laras Studio",
			position: "Pendiri & Lead Textile Designer",
			location: "Surakarta",
			period: "Jun 2021 – Sekarang",
			bullets: [
				"Merancang empat koleksi per tahun bersama 22 perajin batik; pendapatan studio naik tiga kali lipat sejak 2022.",
				"Mengembangkan palet 14 warna alam dari mahoni, indigo dan daun mangga dengan ketahanan luntur cuci tingkat 4.",
			],
		},
		{
			company: "Sekolah Desain Rupa Nusantara",
			position: "Dosen Tidak Tetap, Desain Tekstil",
			location: "Surakarta",
			period: "Feb 2022 – Sekarang",
			bullets: [
				"Mengajar Teknik Batik dan Desain Permukaan untuk 60 mahasiswa per semester.",
				"Memimpin riset dua tahun atas 120 motif batik pesisir dengan dana Rp350 juta.",
			],
		},
		{
			company: "Kain Rasa Indonesia",
			position: "Desainer Tekstil",
			location: "Jakarta",
			period: "Agu 2016 – Mei 2021",
			bullets: ["Mendesain motif cetak dan batik untuk 11 koleksi siap pakai yang dijual di 45 toko."],
		},
	],
	projects: [
		{
			name: "Arsip Motif Lasem",
			period: "2024 – 2025",
			description:
				"Memotret dan mengkatalogkan 340 kain batik pusaka bersama lima keluarga di Lasem; arsip daring terbukanya telah dikunjungi 18.000 kali.",
		},
		{
			name: "Pameran tunggal “Tanah Warna”",
			period: "2023",
			description: "Dua puluh karya pewarna alam dipamerkan sebulan di Galeri Rupa Kemang; 12 dibeli kolektor pribadi.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Magister Desain (M.Ds.)",
			area: "Kriya Tekstil",
			location: "Bandung",
			period: "2014 – 2016",
			description: "Tesis: ketahanan luntur pewarna kulit kayu mangrove pada katun dan sutra.",
		},
		{
			school: "Institut Seni Indonesia Surakarta",
			degree: "Sarjana Seni (S.Sn.)",
			area: "Kriya Tekstil",
			grade: "IPK 3,74",
			location: "Surakarta",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Desain tekstil",
			keywords: ["Batik tulis & cap", "Pengembangan motif", "Desain permukaan"],
		},
		{
			name: "Warna",
			keywords: ["Pewarna alam", "Indigo", "Uji ketahanan luntur"],
		},
		{
			name: "Riset",
			keywords: ["Dokumentasi lapangan", "Sejarah lisan", "Pengarsipan"],
		},
		{ name: "Perangkat", keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"] },
	],
	awards: [
		{ title: "Emas, Tekstil Kriya", awarder: "Penghargaan Kriya Nusantara", date: "2025" },
		{ title: "Desainer Muda Terbaik", awarder: "Pekan Wastra Indonesia", date: "2022" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	interests: [{ name: "Menenun" }, { name: "Gamelan" }, { name: "Berkebun tanaman pewarna" }],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
