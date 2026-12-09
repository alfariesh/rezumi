import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in Kuala Lumpur. */
export const aksara: Persona = {
	name: "Aina Sofea Mokhtar",
	headline: "Editor Rencana & Strategis Kandungan",
	email: "aina.sofeamokhtar@example.com",
	phone: "+60 13-555 8117",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "ainasofeamokhtar.example",
	},
	summary:
		"Saya menjaga cerita panjang tentang bandar, makanan dan orang yang menggerakkan kedua-duanya, dan memastikan cerita itu sampai kepada pembacanya. Dalam sepuluh tahun, saya bergerak daripada meja berita tempatan ke jawatan ketua rencana sebuah majalah yang mencapai 2.3 juta orang sebulan: cetak, dalam talian dan podcast.",
	experience: [
		{
			company: "Majalah Jendela Lama",
			position: "Ketua Rencana & Strategis Kandungan",
			location: "Kuala Lumpur",
			period: "02/2022 – Kini",
			bullets: [
				"Mengetuai enam penulis dan dua jurugambar; menugaskan dan menyunting sepuluh rencana panjang sebulan.",
				"Perancangan topik berasaskan data pembaca; purata masa membaca naik daripada 2:40 kepada 6:15 minit.",
				"Mencipta dan mengacarakan podcast mingguan Ruang Menunggu, 45,000 pendengar sebulan.",
				"Melancarkan surat berita berbayar: 18,000 langganan pada tahun pertama.",
			],
		},
		{
			company: "Harian Pesisir Timur",
			position: "Penulis",
			location: "Kuantan",
			period: "06/2018 – 01/2022",
			bullets: [
				"Menulis lebih 60 rencana tentang kehidupan bandar dan perkhidmatan awam; tiga dipetik dalam mesyuarat majlis.",
				"Menyediakan panduan SEO dan tajuk pertama bilik berita; trafik carian rencana berganda.",
			],
		},
		{
			company: "Berita Muara Senja",
			position: "Pelatih, kemudian Wartawan",
			location: "Kuala Terengganu",
			period: "08/2015 – 05/2018",
			bullets: ["Budaya, pendidikan dan politik tempatan untuk akhbar harian, empat berita seminggu."],
		},
	],
	publications: [
		{
			title: "Jalan yang Tenggelam Dua Kali Setahun",
			publisher: "Majalah Jendela Lama",
			date: "09/2024",
			description: "Banjir di sebuah kampung di tebing Sungai Pahang.",
		},
		{
			title: "Syif Terakhir di Kedai Roti Simpang",
			publisher: "Majalah Jendela Lama",
			date: "03/2023",
			description: "Setahun di kedai roti keluarga berusia 70 tahun.",
		},
	],
	education: [
		{
			school: "Universiti Teknologi MARA",
			degree: "Ijazah Sarjana Muda",
			area: "Kewartawanan (Kepujian)",
			grade: "PNGK 3.71",
			location: "Shah Alam",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Penyuntingan",
			keywords: ["Menyunting", "Perancangan Topik", "Semakan Fakta"],
		},
		{
			name: "Strategi",
			keywords: ["Kalendar Kandungan", "SEO", "Google Analytics"],
		},
		{
			name: "Audio",
			keywords: ["Skrip", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Rencana Terbaik",
			awarder: "Anugerah Majalah Kota Raya",
			date: "2024",
		},
		{
			title: "Finalis, Kewartawanan Tempatan",
			awarder: "Forum Wartawan Bandar",
			date: "2020",
		},
	],
	titles: {
		publications: "Rencana Pilihan",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
