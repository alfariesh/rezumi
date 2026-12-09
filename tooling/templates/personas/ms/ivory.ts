import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in Kuala Lumpur. */
export const ivory: Persona = {
	name: "Ong Jia Hui",
	headline: "Pereka Produk Kanan · Sistem Reka Bentuk",
	email: "jiahui.ong@example.com",
	phone: "+60 16-555 8183",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "ongjiahui.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ong-jia-hui-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/ong-jia-hui-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Pereka produk dengan sepuluh tahun pengalaman dalam aplikasi kesihatan dan mobiliti.** Saya membina sistem reka bentuk yang membolehkan pasukan menghantar antara muka seragam dengan lebih pantas, dan menyandarkan perubahan besar pada temu bual, ujian kebolehgunaan dan angka selepas pelancaran.",
	experience: [
		{
			company: "Klinik Saku",
			position: "Pereka Produk Kanan, Sistem Reka Bentuk",
			location: "Kuala Lumpur",
			period: "03/2022 – Kini",
			bullets: [
				"Mengetuai sistem reka bentuk Pelita dengan 140 komponen untuk sembilan pasukan di web, iOS dan Android.",
				"Masa membina skrin baharu turun 38% dan pepijat UI dalam QA berkurang separuh.",
				"Mereka semula konsultasi video selepas 30 temu bual; kadar selesai naik daripada 61% kepada 79%.",
			],
		},
		{
			company: "Pandu Rakan",
			position: "Pereka Produk",
			location: "Kuala Lumpur",
			period: "07/2019 – 02/2022",
			bullets: [
				"Mereka aplikasi untuk 45,000 pemandu dan menguji setiap versi di tiga lokasi.",
				"Memudahkan tambah nilai baki; 27% kurang pertanyaan sokongan tentang bayaran.",
			],
		},
		{
			company: "Studio Titik Tiga",
			position: "Pereka UI/UX",
			location: "Petaling Jaya",
			period: "08/2016 – 06/2019",
			bullets: ["Mereka laman web dan aplikasi untuk lebih 20 pelanggan dalam runcit, perbankan dan pendidikan."],
		},
	],
	projects: [
		{
			name: "Sistem Reka Bentuk Pelita",
			period: "2022 – 2025",
			description:
				"Token, pustaka Figma dan komponen React; berkembang daripada dua kepada sembilan pasukan dalam 18 bulan.",
		},
		{
			name: "Tempahan Janji Temu untuk Warga Emas",
			period: "2024",
			description:
				"Kajian lapangan dengan 24 orang berumur lebih 60 tahun; fon lebih besar dan panduan suara menggandakan tempahan.",
		},
	],
	education: [
		{
			school: "Sunway University",
			degree: "Ijazah Sarjana Muda",
			area: "Reka Bentuk Interaktif",
			grade: "PNGK 3.70",
			location: "Subang Jaya",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Reka Bentuk",
			keywords: ["Sistem Reka Bentuk", "Reka Bentuk Interaksi", "Prototaip", "Kebolehcapaian"],
		},
		{
			name: "Penyelidikan",
			keywords: ["Temu Bual", "Ujian Kebolehgunaan", "Kajian Diari"],
		},
		{
			name: "Alatan",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Emas, Kesihatan Digital",
			awarder: "Anugerah Reka Bentuk Digital Selangor",
			date: "2024",
		},
		{
			title: "Finalis, Reka Bentuk Inklusif",
			awarder: "Forum Akses Terbuka",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
