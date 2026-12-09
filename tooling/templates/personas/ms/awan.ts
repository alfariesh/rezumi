import type { Persona } from "../persona";

/** Awan: a social media and community manager in Kota Kinabalu. */
export const awan: Persona = {
	name: "Ain Syuhada Razak",
	headline: "Pengurus Media Sosial & Komuniti",
	email: "ain.syuhada@example.com",
	phone: "+60 19-555 4037",
	location: "Kota Kinabalu, Sabah",
	details: [
		{
			icon: "instagram",
			text: "@ain.syuhada.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ain-syuhada",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus media sosial dan komuniti dengan tiga tahun pengalaman dalam jenama gaya hidup.** Saya merancang kandungan yang orang simpan dan kongsi, menjaga komuniti di belakangnya, daripada kumpulan sembang hingga pertemuan bulanan, dan membaca angka untuk tahu apa yang berkesan. Di Selipar Batu, saya membina komuniti 38,000 ahli.",
	experience: [
		{
			company: "Selipar Batu",
			position: "Pengurus Media Sosial & Komuniti",
			location: "Kota Kinabalu",
			period: "02/2025 – Kini",
			bullets: [
				"Instagram, TikTok dan komuniti label kasut dan beg; daripada 64,000 kepada 210,000 pengikut dalam 18 bulan.",
				"Mengasaskan Kelab Tapak: 38,000 ahli yang membeli semula 2.4 kali lebih kerap.",
				"120 pencipta kandungan kecil setahun dengan bajet tetap RM160,000; kos setiap jualan turun 41%.",
			],
		},
		{
			company: "Penginapan Teluk Senyap",
			position: "Pengurus Media Sosial",
			location: "Semporna",
			period: "09/2023 – 01/2025",
			bullets: [
				"Kandungan untuk empat resort butik; tempahan terus melalui Instagram naik daripada 6% kepada 15%.",
				"Masa membalas mesej dipendekkan daripada tiga jam kepada 20 minit.",
			],
		},
		{
			company: "Cerita Tanjung Aru",
			position: "Pelatih Kandungan",
			location: "Kota Kinabalu",
			period: "02/2023 – 07/2023",
			bullets: ["Menulis dan menyunting 90 video pendek tentang makanan tempatan; satu siri melebihi 2 juta tontonan."],
		},
	],
	education: [
		{
			school: "Universiti Malaysia Sabah",
			degree: "Ijazah Sarjana Muda",
			area: "Komunikasi",
			grade: "PNGK 3.66",
			location: "Kota Kinabalu",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "Jalan-jalan Perlahan KK",
			period: "2025 – Kini",
			description: "Lawatan bulanan untuk ahli kelab; setakat ini 1,600 peserta.",
		},
		{
			name: "Kempen Foto #KeluarRumah",
			period: "2025",
			description: "4,300 hantaran daripada pelanggan; yang terbaik menjadi katalog tahunan.",
		},
	],
	skills: [
		{
			name: "Media Sosial",
			keywords: ["Perancangan Kandungan", "Video Pendek", "Penulisan"],
		},
		{
			name: "Komuniti",
			keywords: ["Pembinaan", "Acara", "Kerjasama Pencipta"],
		},
		{
			name: "Analisis",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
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
			language: "Bahasa Kadazandusun",
			fluency: "Baik",
			level: 3,
		},
	],
	interests: [
		{
			name: "Fotografi filem",
		},
		{
			name: "Menyelam skuba",
		},
	],
	certifications: [
		{
			title: "Meta Certified Community Manager",
			issuer: "Meta",
			date: "2024",
		},
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2023",
		},
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
