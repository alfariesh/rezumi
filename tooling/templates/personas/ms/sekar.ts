import type { Persona } from "../persona";

/** Sekar: a textile designer and natural dye researcher in Kuala Terengganu. */
export const sekar: Persona = {
	name: "Wan Syahirah Wan Mahmud",
	headline: "Pereka Tekstil & Penyelidik Pewarna Semula Jadi",
	email: "syahirah.mahmud@example.com",
	phone: "+60 19-555 4040",
	location: "Kuala Terengganu",
	website: {
		url: "https://example.com",
		label: "wansyahirahwanmahmud.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@wan.syahirah.tekstil",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/wan-syahirah-tekstil",
			link: "https://example.com",
		},
	],
	summary:
		"**Pereka tekstil yang membawa pewarna tumbuhan dan tenunan tangan ke dalam koleksi masa kini.** Sepuluh tahun saya bekerja dengan penenun songket dan pembatik di Terengganu dan Kelantan, mereka corak dan palet warna untuk fesyen dan hiasan dalaman serta mendokumentasikan tekniknya. Saya juga mengajar dan menyelidik.",
	experience: [
		{
			company: "Atelier Mengkudu & Tarum",
			position: "Pengasas dan Ketua Pereka Tekstil",
			location: "Kuala Terengganu",
			period: "06/2021 – Kini",
			bullets: [
				"Empat koleksi setahun bersama 22 penenun dan pewarna; hasil meningkat tiga kali ganda sejak 2022.",
				"Membangunkan 14 pewarna tumbuhan daripada mengkudu, tarum dan kulit bakau dengan ketahanan basuhan tahap 4.",
			],
		},
		{
			company: "Kolej Kraf Seberang Laut",
			position: "Pensyarah Sambilan Reka Bentuk Tekstil",
			location: "Kuala Terengganu",
			period: "02/2022 – Kini",
			bullets: [
				"Teknik pewarnaan dan reka permukaan untuk 60 pelajar setiap semester.",
				"Mengetuai kajian dua tahun ke atas 120 motif songket lama (RM250,000).",
			],
		},
		{
			company: "Studio Kain Lima Lorong",
			position: "Pereka Tekstil",
			location: "Kuala Lumpur",
			period: "08/2016 – 05/2021",
			bullets: ["Mereka cetakan dan tenunan untuk sebelas koleksi di 45 kedai."],
		},
	],
	projects: [
		{
			name: "Arkib Motif Songket Terengganu",
			period: "2024 – 2025",
			description:
				"340 helai kain warisan keluarga difoto dan dikatalog; 18,000 lawatan ke arkib dalam talian terbuka.",
		},
		{
			name: "Warna Tanah, Pameran Solo",
			period: "2023",
			description: "20 karya berwarna tumbuhan di Galeri Lantai Kayu; 12 terjual.",
		},
	],
	education: [
		{
			school: "Universiti Teknologi MARA",
			degree: "Sarjana Seni Reka",
			area: "Reka Bentuk Tekstil",
			location: "Shah Alam",
			period: "2014 – 2016",
			description: "Tesis: Ketahanan warna kulit bakau pada kapas dan sutera.",
		},
		{
			school: "Universiti Malaysia Kelantan",
			degree: "Ijazah Sarjana Muda",
			area: "Teknologi Kreatif (Tekstil)",
			grade: "PNGK 3.76",
			location: "Bachok",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Reka Bentuk Tekstil",
			keywords: ["Tenunan Tangan", "Pembangunan Corak", "Reka Permukaan"],
		},
		{
			name: "Warna",
			keywords: ["Pewarna Tumbuhan", "Tarum", "Ujian Ketahanan"],
		},
		{
			name: "Penyelidikan",
			keywords: ["Dokumentasi Lapangan", "Temu Bual", "Pengarkiban"],
		},
		{
			name: "Alatan",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Emas, Kraf Tekstil",
			awarder: "Anugerah Kraf Tenun Senja",
			date: "2025",
		},
		{
			title: "Pereka Muda Terbaik",
			awarder: "Minggu Kain Nusantara",
			date: "2022",
		},
	],
	languages: [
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
			language: "Bahasa Jepun",
			fluency: "Asas",
			level: 2,
		},
	],
	interests: [
		{
			name: "Menyulam",
		},
		{
			name: "Gambus",
		},
		{
			name: "Kebun pewarna",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
