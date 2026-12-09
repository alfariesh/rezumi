import type { Persona } from "../persona";

/** Kirana: a brand designer in Ipoh. */
export const kirana: Persona = {
	photo: "ms-kirana.webp",
	name: "Nur Izzati Hamdan",
	headline: "Pereka Jenama & Grafik",
	email: "izzati.hamdan@example.com",
	phone: "+60 12-555 4142",
	location: "Ipoh",
	website: {
		url: "https://example.com",
		label: "nurizzatihamdan.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/izzati-hamdan-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/izzati-hamdan-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Pereka jenama dengan sembilan tahun pengalaman dalam makanan, minuman dan gaya hidup.** Daripada satu taklimat, saya membina sistem visual yang jelas, daripada logo hingga pembungkusan, dan memastikannya konsisten apabila jenama berkembang. Dua anugerah reka bentuk untuk kerja bersama pengusaha kecil.",
	experience: [
		{
			company: "Studio Limau Kasturi",
			position: "Pereka Jenama Kanan",
			location: "Ipoh",
			period: "03/2022 – Kini",
			bullets: [
				"Mengetuai lebih 25 projek jenama, daripada hotel butik hingga rangkaian kopi dengan 40 cawangan.",
				"Mereka semula jenama penjagaan kulit dari Langkawi; tempat jualan naik daripada 12 kepada 85 dalam setahun.",
				"Membina templat garis panduan jenama; serahan siap dalam seminggu, bukan tiga.",
			],
		},
		{
			company: "Agensi Pucuk Paku",
			position: "Pereka Grafik",
			location: "Kuala Lumpur",
			period: "07/2019 – 02/2022",
			bullets: [
				"Mereka kempen dan kandungan media sosial untuk sepuluh jenama; satu mencapai 6 juta orang.",
				"Membina pustaka ilustrasi bersama dan memendekkan masa produksi separuh.",
			],
		},
		{
			company: "Kopi Cerek Tembaga",
			position: "Pereka Grafik",
			location: "Ipoh",
			period: "02/2017 – 06/2019",
			bullets: ["Mereka pembungkusan untuk 18 jenis kopi dan menu untuk 6 kafe."],
		},
	],
	projects: [
		{
			name: "Tenun Kita: Identiti Jenama",
			period: "2024",
			description: "Logo, pembungkusan dan kedai pop-up untuk koperasi 120 penenun; jualan berganda.",
		},
		{
			name: "Papan Tanda Laluan Makan Lama",
			period: "2023",
			description: "Peta, papan tanda dan ikon untuk laluan makanan 3 km dengan 9,000 pengunjung sebulan.",
		},
	],
	education: [
		{
			school: "Universiti Teknologi MARA",
			degree: "Ijazah Sarjana Muda",
			area: "Reka Bentuk Grafik dan Media Digital",
			grade: "PNGK 3.74",
			location: "Shah Alam",
			period: "2013 – 2016",
		},
	],
	awards: [
		{
			title: "Emas, Reka Bentuk Pembungkusan",
			awarder: "Anugerah Reka Bentuk Lembah Kinta",
			date: "2024",
		},
		{
			title: "Jenama Terbaik, Perniagaan Kecil",
			awarder: "Festival Grafik Utara",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Jenama",
			keywords: ["Identiti Visual", "Garis Panduan Jenama", "Arah Seni"],
		},
		{
			name: "Reka Bentuk",
			keywords: ["Pembungkusan", "Tipografi", "Ilustrasi", "Papan Tanda"],
		},
		{
			name: "Produksi",
			keywords: ["Pracetak", "Pengurusan Warna", "Mockup"],
		},
		{
			name: "Alatan",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{
			title: "Adobe Certified Professional: Illustrator",
			issuer: "Adobe",
			date: "2021",
		},
		{
			title: "Asas Strategi Jenama",
			issuer: "Sekolah Jenama Terbuka",
			date: "2023",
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
			fluency: "Baik",
			level: 3,
		},
	],
	interests: [
		{
			name: "Seni khat",
		},
		{
			name: "Tekstil lama",
		},
		{
			name: "Seramik",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
