import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at Universiti Malaysia Sabah. */
export const cendekia: Persona = {
	name: "Prof. Madya Dr. Siti Aishah Jaafar",
	headline: "Profesor Madya · Ekologi Marin",
	email: "aishah.jaafar@example.com",
	phone: "+60 13-555 8013",
	location: "Kota Kinabalu",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0002-5558-3104",
			link: "https://example.com",
		},
	],
	summary: "**Ahli ekologi marin yang mengkaji padang rumput laut di pantai Sabah.** Dua belas tahun kerja lapangan.",
	experience: [
		{
			company: "Universiti Malaysia Sabah",
			position: "Profesor Madya, Institut Penyelidikan Marin Borneo",
			location: "Kota Kinabalu",
			period: "2023 – Kini",
			bullets: [
				"Mengetuai kumpulan ekologi pesisir: 14 pelajar PhD dan sarjana, 22 stesen pemantauan.",
				"Mengajar ekologi marin dan biostatistik kepada 160 pelajar setahun; menyelia 40 tesis.",
			],
		},
		{
			company: "Universiti Malaysia Sabah",
			position: "Pensyarah Kanan",
			location: "Kota Kinabalu",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universiti Sains Malaysia",
			degree: "Doktor Falsafah (PhD)",
			area: "Biologi Marin",
			location: "Pulau Pinang",
			period: "2012 – 2016",
			description: "Tesis: Toleransi haba rumput laut di bawah kekeruhan berpanjangan.",
		},
		{
			school: "Universiti Putra Malaysia",
			degree: "Sarjana Sains",
			area: "Oseanografi Biologi",
			grade: "PNGK 3.90",
			location: "Serdang",
			period: "2010 – 2012",
			description: "Tesis: Penanaman semula rumput laut di Teluk Sepanggar.",
		},
		{
			school: "Universiti Malaysia Terengganu",
			degree: "Ijazah Sarjana Muda Sains",
			area: "Biologi Marin",
			grade: "PNGK 3.78",
			location: "Kuala Terengganu",
			period: "2007 – 2010",
		},
	],
	publications: [
		{
			title: "Kekeruhan menentukan kematian rumput laut di pantai barat Sabah",
			publisher: "Jurnal Ekologi Pesisir Borneo 14(2)",
			date: "2025",
			description: "Bersama R. Matlin, D. Kong dan J. Lim",
		},
		{
			title: "Transek foto bersama sukarelawan: pemantauan murah untuk pantai cetek",
			publisher: "Pesisir dan Laut 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Enhalus acoroides across a turbidity gradient",
			publisher: "Sulu Sea Ecology Letters 31(4)",
			date: "2022",
		},
		{
			title: "Pemulihan stok ikan selepas gelombang haba 2016",
			publisher: "Kajian Laut Borneo 7(1)",
			date: "2022",
			description: "Bersama R. Matlin (pengarang utama) dan B. Tan",
		},
		{
			title: "Perlindungan keruh: rumput laut di bawah enapan kronik",
			publisher: "Jurnal Ekologi Pesisir Borneo 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Padang Rumput Laut dan Perubahan Iklim (Ketua Projek)",
			awarder: "Dana Penyelidikan Pesisir Biru · RM1.3 juta",
			date: "2023 – 2026",
		},
		{
			title: "Nelayan sebagai Pemerhati Pesisir (Ketua Projek)",
			awarder: "Yayasan Kajian Laut Sulu · RM460,000",
			date: "2021 – 2023",
		},
	],
	languages: [
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 0,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Sangat fasih",
			level: 0,
		},
	],
	titles: {
		awards: "Geran Penyelidikan",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
