import type { Persona } from "../persona";

/** Marquee: a creative producer in Kuala Lumpur. */
export const marquee: Persona = {
	name: "Hariz Iskandar",
	headline: "Penerbit Kreatif · Filem & Kandungan Jenama",
	email: "hariz.iskandar@example.com",
	phone: "+60 12-555 3149",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "hariziskandar.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "hariz.iskandar.film",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@hariz-iskandar-film",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "hariz-iskandar-film",
			url: "https://example.com",
		},
	],
	summary:
		"**Penerbit kreatif yang membawa idea ke layar tepat pada masanya dan dalam bajet.** Sebelas tahun pengalaman dengan video muzik, filem pendek dan kempen jenama: lebih 90 produksi dengan bajet sehingga RM1.3 juta. Saya membentuk kru, mencari lokasi dan memastikan pengarah, pelanggan dan label rakaman sehaluan.",
	experience: [
		{
			company: "Filem Gelendong",
			position: "Penerbit Kreatif Kanan",
			location: "Kuala Lumpur",
			period: "02/2022 – Kini",
			bullets: [
				"25 kempen dan video muzik setahun untuk telekomunikasi, makanan dan label rakaman, bajet RM80,000 hingga RM1.3 juta.",
				"96% projek siap dalam bajet; margin naik daripada 18% kepada 27%.",
				"Membina rangkaian 140 pekerja bebas di enam bandar; masa persediaan setiap penggambaran berkurang seminggu.",
			],
		},
		{
			company: "Produksi Cahaya Beranda",
			position: "Penerbit",
			location: "Kuala Lumpur",
			period: "03/2018 – 01/2022",
			bullets: [
				"Menerbitkan 38 video muzik; sebelas melebihi 10 juta tontonan.",
				"Bertanggungjawab ke atas siri filem pendek pertama syarikat: tiga filem, dua di festival antarabangsa.",
			],
		},
		{
			company: "Produksi Enam Belas Batu",
			position: "Penyelaras Produksi",
			location: "Petaling Jaya",
			period: "07/2015 – 02/2018",
			bullets: ["Menyelaras lebih 60 penggambaran iklan, daripada permit dan uji bakat hingga pascaproduksi."],
		},
	],
	projects: [
		{
			name: "Pulang ke Tasik, Filem Pendek",
			period: "2025",
			description: "Drama 19 minit di Tasik Kenyir; ditayangkan di 14 festival, dua anugerah.",
		},
		{
			name: "Kempen Suara dari Desa",
			period: "2024",
			description:
				"Kempen dokumentari di enam kampung untuk syarikat telekomunikasi; 28 juta tontonan, ingatan jenama naik 19 mata.",
		},
	],
	education: [
		{
			school: "Universiti Sains Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Komunikasi (Filem dan Video)",
			grade: "PNGK 3.58",
			location: "Pulau Pinang",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Produksi",
			keywords: ["Bajet", "Jadual Penggambaran", "Kru", "Pencarian Lokasi"],
		},
		{
			name: "Kreatif",
			keywords: ["Treatment", "Uji Bakat", "Pitch"],
		},
		{
			name: "Alatan",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Filem Pendek Terbaik",
			awarder: "Festival Filem Tepi Tasik",
			date: "2025",
		},
		{
			title: "Perak, Kraf Filem",
			awarder: "Minggu Iklan Selatan",
			date: "2024",
		},
		{
			title: "Video Muzik Terbaik",
			awarder: "Anugerah Imej Bunyi",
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
			language: "Bahasa Indonesia",
			fluency: "Baik",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
