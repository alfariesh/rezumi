import type { Persona } from "../persona";

/** Mozaik: a brand designer in Kuala Lumpur. */
export const mozaik: Persona = {
	name: "Darren Lau",
	headline: "Pereka Jenama · Identiti, Pembungkusan, Motion",
	email: "darren.lau@example.com",
	phone: "+60 12-555 3129",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "darrenlau.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/darren-lau-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@darren.lau.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Pereka jenama dengan tujuh tahun pengalaman dalam identiti visual** untuk makanan, runcit dan teknologi. Saya membimbing jenama daripada bengkel strategi ke logo, fon dan pembungkusan hingga animasi pendek, dan menyerahkan garis panduan yang benar-benar digunakan pasukan dalaman.",
	experience: [
		{
			company: "Studio Pintu Belakang",
			position: "Pereka Jenama Kanan",
			location: "Kuala Lumpur",
			period: "04/2022 – Kini",
			bullets: [
				"Mengetuai identiti jenama untuk 18 pelanggan, daripada pemanggang kopi hingga aplikasi logistik dengan 2 juta pengguna.",
				"Mereka semula pembungkusan 22 produk snek; jualan naik 35% dalam enam bulan.",
			],
		},
		{
			company: "Snek Ubi Emas",
			position: "Pereka Grafik Dalaman",
			location: "Shah Alam",
			period: "01/2020 – 03/2022",
			bullets: [
				"Mereka pembungkusan dan bahan jualan untuk 40 produk di 1,500 kedai.",
				"Menghasilkan 120 video iklan pendek setahun dan menjimatkan RM320,000 kos agensi.",
			],
		},
		{
			company: "Bengkel Lorong Sembilan",
			position: "Pereka Muda",
			location: "Kuala Lumpur",
			period: "08/2018 – 12/2019",
			bullets: ["Logo, menu dan papan tanda untuk lebih 30 kafe dan kedai."],
		},
	],
	projects: [
		{
			name: "Wajah Baharu Pemanggang Kopi Banjaran",
			period: "2024",
			description:
				"Jenama, pembungkusan dan logo beranimasi untuk sembilan kafe; jualan dalam talian berganda dalam setahun.",
		},
		{
			name: "Identiti Pasar Kraf Tepi Sungai",
			period: "2023",
			description: "Poster, 60 papan tanda dan animasi untuk tiga hari pasar dengan 25,000 pengunjung.",
		},
	],
	education: [
		{
			school: "The One Academy",
			degree: "Ijazah Sarjana Muda",
			area: "Reka Bentuk Grafik",
			grade: "PNGK 3.72",
			location: "Subang Jaya",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Identiti",
			keywords: ["Reka Bentuk Logo", "Sistem Fon", "Garis Panduan"],
		},
		{
			name: "Pembungkusan",
			keywords: ["Acuan Potong", "Produksi Cetak", "Mockup"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Animasi Logo", "Lottie"],
		},
		{
			name: "Alatan",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Identiti Visual Terbaik",
			awarder: "Anugerah Grafik Jalan Petaling",
			date: "2024",
		},
		{
			title: "Emas, Pembungkusan Makanan",
			awarder: "Anugerah Pembungkusan Semenanjung",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 2,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
