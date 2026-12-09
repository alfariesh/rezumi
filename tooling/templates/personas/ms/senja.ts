import type { Persona } from "../persona";

/** Senja: a creative director and photographer in George Town. */
export const senja: Persona = {
	photo: "ms-senja.webp",
	name: "Azlan Fikri",
	headline: "Pengarah Kreatif & Jurugambar",
	email: "azlan.fikri@example.com",
	phone: "+60 17-555 4023",
	location: "George Town, Pulau Pinang",
	website: {
		url: "https://example.com",
		label: "azlanfikri.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@azlan.fikri.studio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/azlan-fikri-studio",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengarah kreatif dan jurugambar yang masih memotret kempennya sendiri.** Lapan tahun saya membina jenama untuk pemanggang kopi, penenun dan label luar, daripada papan mood pertama hingga retus terakhir. Saya suka pasukan kecil, cahaya yang jujur dan idea yang sama berkesan di papan iklan dan di telefon.",
	experience: [
		{
			company: "Agensi Kapal Kertas",
			position: "Pengarah Kreatif",
			location: "George Town",
			period: "03/2023 – Kini",
			bullets: [
				"Mengetuai 12 pereka, penulis iklan dan jurugambar untuk 20 pelanggan tetap.",
				"Memenangi 21 daripada 36 pitch dalam dua tahun; hasil naik 64%.",
				"Membina studio foto dan video sendiri; kos produksi turun 35%.",
			],
		},
		{
			company: "Agensi Kapal Kertas",
			position: "Pengarah Seni",
			location: "George Town",
			period: "01/2020 – 02/2023",
			bullets: [
				"45 kempen makanan, fesyen dan pelancongan dalam cetak, media sosial dan video.",
				"Mereka semula sembilan jenama tempatan; interaksi purata 2.4 kali ganda.",
			],
		},
		{
			company: "Studio Garis Timur",
			position: "Pereka Grafik Muda",
			location: "Kuala Lumpur",
			period: "07/2018 – 12/2019",
			bullets: ["Pembungkusan untuk 30 produk; satu siri kini di 1,400 kedai."],
		},
		{
			company: "Azlan Fikri Fotografi",
			position: "Jurugambar Komersial & Editorial",
			location: "George Town",
			period: "2017 – Kini",
			bullets: [
				"Makanan, produk dan potret untuk lebih 60 pelanggan, 14 kulit majalah.",
				"Bengkel cahaya bulanan untuk 15 peserta.",
			],
		},
	],
	projects: [
		{
			name: "Kopi Tanah Tinggi · Dari Cerun",
			period: "2025",
			description:
				"Kempen di tiga ladang di Sabah; 12 juta tontonan video, jualan dalam talian naik 40% dalam suku tahun itu.",
		},
		{
			name: "Wajah Baharu Kilang Tenun Serai",
			period: "2024",
			description: "Jenama, lookbook dan reka kedai; koleksi pertama habis dijual dalam sembilan hari.",
		},
		{
			name: "Bandar Selepas Hujan, Pameran Solo",
			period: "2022",
			description: "28 foto malam George Town di Galeri Rumah Api; 3,100 pengunjung.",
		},
	],
	education: [
		{
			school: "Akademi Seni Budaya dan Warisan Kebangsaan",
			degree: "Ijazah Sarjana Muda",
			area: "Seni Halus (Fotografi)",
			grade: "PNGK 3.70",
			location: "Kuala Lumpur",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Kreatif",
			keywords: ["Arah Kreatif", "Identiti Jenama", "Arah Seni", "Papan Cerita"],
		},
		{
			name: "Fotografi",
			keywords: ["Produk", "Editorial", "Potret", "Pencahayaan"],
		},
		{
			name: "Alatan",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Emas, Identiti Jenama",
			awarder: "Anugerah Reka Bentuk Pulau Mutiara",
			date: "2024",
		},
		{
			title: "Pemenang, Fotografi Jalanan",
			awarder: "Pertandingan Foto Cahaya Baharu",
			date: "2021",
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
			language: "Bahasa Hokkien",
			fluency: "Baik",
			level: 3,
		},
	],
	interests: [
		{
			name: "Fotografi filem",
		},
		{
			name: "Mendaki gunung",
		},
		{
			name: "Piring hitam",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
