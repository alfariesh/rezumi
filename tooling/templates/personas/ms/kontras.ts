import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in Kuala Lumpur. */
export const kontras: Persona = {
	name: "Danial Hakim Yusri",
	headline: "Pengarah Seni & Pereka Motion",
	email: "danial.hakim@example.com",
	phone: "+60 17-555 3134",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "danialhakimyusri.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/danial-hakim-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/danial-hakim-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengarah seni dan pereka motion dengan sembilan tahun pengalaman dalam reka bentuk dan pengiklanan**, daripada iklan enam saat hingga fasad LED selebar 60 meter. Saya membawa idea daripada lakaran pertama hingga render akhir dan menyatukan animasi, ilustrasi dan 3D menjadi bahasa visual yang kuat. Lebih 120 juta tontonan di TV, dalam talian dan iklan luar.",
	experience: [
		{
			company: "Studio Gasing Merah",
			position: "Pengarah Seni",
			location: "Kuala Lumpur",
			period: "04/2022 – Kini",
			bullets: [
				"Mengetuai tujuh pereka dan animator untuk sembilan pelanggan tetap dalam telekomunikasi, perbankan dan barangan pengguna.",
				"Kempen Hari Raya sebuah syarikat telekomunikasi: 48 juta tontonan, ingatan jenama naik 22 mata.",
				"Membina kit motion dalam After Effects dan Cinema 4D; daripada papan cerita ke suntingan dalam 9 hari, bukan 15.",
			],
		},
		{
			company: "Studio Bas Mini",
			position: "Pereka Motion Kanan",
			location: "Kuala Lumpur",
			period: "01/2019 – 03/2022",
			bullets: [
				"Menganimasikan lebih 140 iklan TV dan dalam talian untuk 30 pelanggan.",
				"Membina produksi 3D dengan Cinema 4D dan Redshift, 30% hasil pada 2021.",
			],
		},
		{
			company: "Portal Berita Seberang",
			position: "Pereka Grafik",
			location: "Petaling Jaya",
			period: "08/2017 – 12/2018",
			bullets: [
				"Grafik harian dan video pendek untuk portal berita; Instagram naik daripada 80,000 kepada 410,000 pengikut.",
			],
		},
	],
	projects: [
		{
			name: "Fasad LED Cahaya Kota",
			period: "2025",
			description: "Gelung 3D dua minit untuk ulang tahun sebuah bank, dilihat 2.3 juta orang seminggu.",
		},
		{
			name: "Siri Pantun Bergerak",
			period: "2023",
			description: "30 pantun dan peribahasa beranimasi; 1.4 juta tontonan di Instagram dan Vimeo.",
		},
	],
	education: [
		{
			school: "Universiti Malaysia Sarawak",
			degree: "Ijazah Sarjana Muda",
			area: "Seni Gunaan (Animasi)",
			grade: "PNGK 3.68",
			location: "Kota Samarahan",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Arah Seni",
			keywords: ["Idea Kempen", "Papan Cerita", "Tipografi"],
		},
		{
			name: "Motion",
			keywords: ["Animasi 2D", "3D & CGI", "Tipografi Kinetik"],
		},
		{
			name: "Alatan",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Emas, Grafik Motion",
			awarder: "Festival Iklan Selat Melaka",
			date: "2025",
		},
		{
			title: "Tajuk Pembukaan Terbaik",
			awarder: "Pesta Imej Bergerak Ibu Kota",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
