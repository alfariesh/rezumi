import type { Persona } from "../persona";

/** Fajar: a communication graduate in Shah Alam. */
export const fajar: Persona = {
	name: "Tharshini Muniandy",
	headline: "Graduan Komunikasi · PR & Kandungan",
	email: "tharshini.muniandy@example.com",
	phone: "+60 16-555 4042",
	location: "Shah Alam",
	website: {
		url: "https://example.com",
		label: "tharshinimuniandy.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/tharshini-muniandy-pr",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduan komunikasi yang mencari jawatan pertama dalam PR atau kandungan.** Melalui latihan industri dan kerja sambilan, saya menulis kenyataan media yang benar-benar disiarkan, menyediakan kalendar kandungan dan menganalisis data. Empat tahun dalam media kampus menjadikan saya pantas: dengan tarikh akhir, temu bual dan video pendek.",
	education: [
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Komunikasi (Perhubungan Awam)",
			grade: "PNGK 3.70",
			location: "Bangi",
			period: "2022 – 2026",
			description:
				"Projek tahun akhir: Cara pihak berkuasa tempatan membalas aduan di Instagram, analisis kandungan 2,400 komen.",
		},
	],
	experience: [
		{
			company: "Agensi Daun Kesum",
			position: "PR & Kandungan Sambilan",
			location: "Petaling Jaya (hibrid)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Menulis 18 kenyataan media untuk empat pelanggan dalam makanan dan pelancongan; 12 disiarkan media tempatan dan nasional.",
				"Membina keratan media mingguan dengan lebih 300 artikel.",
				"Membantu menganjurkan pelancaran produk dengan 120 tetamu dan 35 wakil media.",
			],
		},
		{
			company: "Kembara Hutan Hijau",
			position: "Pelatih Media Sosial",
			location: "Shah Alam",
			period: "06/2025 – 08/2025",
			bullets: [
				"Menyediakan kalendar kandungan tiga bulan untuk Instagram dan TikTok; daripada 8,000 kepada 21,000 pengikut.",
				"Menyunting 30 video pendek; satu klip tentang air terjun mencapai 1.2 juta tontonan.",
			],
		},
	],
	volunteer: [
		{
			organization: "Akhbar Kampus Gema Langat",
			location: "Bangi",
			period: "2023 – 2026",
			description:
				"Ketua Editor (2025): mengetuai 24 penulis, menerbitkan 140 artikel dan mengembangkan laman web kepada 45,000 pembaca sebulan.",
		},
		{
			organization: "Radio Kampus Gelombang Tiga",
			location: "Bangi",
			period: "2022 – 2024",
			description: "Mengacara dan menerbitkan rancangan bual bicara mingguan: 52 episod, 9,000 muat turun podcast.",
		},
	],
	skills: [
		{
			name: "PR",
			keywords: ["Kenyataan Media", "Pemantauan Media", "Acara"],
		},
		{
			name: "Kandungan",
			keywords: ["Penulisan", "Video Pendek", "Kalendar Kandungan"],
		},
		{
			name: "Alatan",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2026",
		},
	],
	languages: [
		{
			language: "Bahasa Tamil",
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
	interests: [
		{
			name: "Podcast",
		},
		{
			name: "Fotografi jalanan",
		},
		{
			name: "Membuat kek",
		},
	],
	titles: {
		volunteer: "Media Kampus",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
