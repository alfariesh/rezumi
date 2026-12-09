import type { Persona } from "../persona";

/** Atlas: a UX researcher at a farm marketplace in Kuala Lumpur. */
export const atlas: Persona = {
	name: "Chong Pei Ling",
	headline: "Penyelidik UX Kanan · Reka Bentuk Produk",
	email: "chong.peiling@example.com",
	phone: "+60 12-555 9118",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "chongpeiling.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/chong-pei-ling-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/chong-pei-ling-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**Penyelidik UX dan pereka produk dengan lapan tahun pengalaman dalam aplikasi pengguna dan pertanian.** Saya merancang kajian yang menjawab soalan produk, menjalankannya di lapangan bersama pekebun, pembeli dan penghantar, dan menjadikannya aliran kerja yang dibina pasukan dalam suku tahun yang sama.",
	experience: [
		{
			company: "Tuaian Segar",
			position: "Penyelidik UX Kanan",
			location: "Kuala Lumpur",
			period: "05/2022 – Kini",
			bullets: [
				"Penyelidikan untuk aplikasi pekebun dan pembeli (450,000 pengguna sebulan); lebih 60 temu bual dan ujian kebolehgunaan setahun.",
				"Mereka semula sebut harga di ladang dengan input suara dan foto; 38% lebih banyak sebut harga lengkap.",
				"Membina arkib 300 dapatan, kini titik mula setiap taklimat produk.",
			],
		},
		{
			company: "Studio Sirih Pinang",
			position: "Pereka Produk",
			location: "Kuala Lumpur",
			period: "02/2019 – 04/2022",
			bullets: [
				"Mereka bentuk produk web dan aplikasi untuk 14 pelanggan dalam runcit, kesihatan dan pendidikan.",
				"Membina sistem reka bentuk dalam Figma; prototaip pertama siap dalam lapan hari, bukan tiga minggu.",
			],
		},
		{
			company: "Roastery Pokok Jati",
			position: "Pereka UI/UX",
			location: "Melaka",
			period: "08/2017 – 01/2019",
			bullets: [
				"Mereka aplikasi pesanan untuk 40 kafe; pesanan aplikasi mencapai 30% jualan.",
				"Menjalankan ujian kebolehgunaan pertama syarikat bersama 20 barista dan pelanggan tetap.",
			],
		},
	],
	projects: [
		{
			name: "Kajian Keselamatan Penghantar",
			period: "2023",
			description: "Kajian diari empat minggu bersama 24 penghantar; asas amaran rehat yang digunakan hari ini.",
		},
		{
			name: "Semakan Harga Pasar Tani",
			period: "2021",
			description: "Kajian kes sendiri: perbandingan harga untuk gerai, diuji di tiga pasar tani di Kuala Lumpur.",
		},
	],
	education: [
		{
			school: "Universiti Multimedia",
			degree: "Ijazah Sarjana Muda",
			area: "Reka Bentuk Media Interaktif",
			grade: "PNGK 3.65",
			location: "Cyberjaya",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Penyelidikan",
			keywords: ["Temu Bual", "Ujian Kebolehgunaan", "Kajian Diari", "Tinjauan"],
		},
		{
			name: "Reka Bentuk",
			keywords: ["Reka Bentuk Interaksi", "Prototaip", "Sistem Reka Bentuk"],
		},
		{
			name: "Alatan",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
		},
	],
	languages: [
		{
			language: "Bahasa Mandarin",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
