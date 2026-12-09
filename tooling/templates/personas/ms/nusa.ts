import type { Persona } from "../persona";

/** Nusa: a performance marketer in Kuala Lumpur. */
export const nusa: Persona = {
	name: "Aisyah Humaira Johari",
	headline: "Pengurus Pemasaran Digital · Prestasi & Sosial",
	email: "aisyah.humaira@example.com",
	phone: "+60 14-555 1121",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "aisyahhumairajohari.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/aisyah-humaira-growth",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@aisyah.humaira.growth",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus pemasaran digital dengan empat tahun pengalaman dalam iklan, kandungan dan media sosial untuk jenama pengguna.** Saya merancang kempen dengan sasaran jelas, menguji kreatif baharu setiap minggu dan memindahkan bajet ke tempat yang menjual. Telah mengurus bajet iklan RM7 juta.",
	experience: [
		{
			company: "Perabot Ruang Rindu",
			position: "Pengurus Pemasaran Digital",
			location: "Kuala Lumpur",
			period: "03/2024 – Kini",
			bullets: [
				"Mengurus iklan Meta, Google dan TikTok dengan bajet RM180,000 sebulan; ROAS naik daripada 2.9 kepada 4.6 dalam setahun.",
				"Ujian mingguan dengan 25 kreatif baharu; kos setiap pembelian turun 38%.",
				"Mengembangkan Instagram dan TikTok daripada 40,000 kepada 210,000 pengikut.",
			],
		},
		{
			company: "Agensi Jejantas",
			position: "Pengurus Pemasaran Digital Muda",
			location: "Petaling Jaya",
			period: "09/2022 – 02/2024",
			bullets: [
				"Mengurus iklan sembilan pelanggan dalam makanan, pendidikan dan hartanah dengan bajet RM1.3 juta setahun.",
				"Kos setiap prospek pemaju perumahan turun daripada RM150 kepada RM65 dengan halaman pendaratan baharu.",
			],
		},
		{
			company: "Kuih Opah Senah",
			position: "Pelatih Media Sosial",
			location: "Seremban",
			period: "01/2022 – 05/2022",
			bullets: ["Menulis dan menjadual 150 hantaran; pesanan dalam talian naik 60% sepanjang latihan."],
		},
	],
	education: [
		{
			school: "Universiti Putra Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Komunikasi (Media Digital)",
			grade: "PNGK 3.67",
			location: "Serdang",
			period: "2018 – 2022",
		},
	],
	skills: [
		{
			name: "Iklan",
			keywords: ["Meta Ads", "Google Ads", "TikTok Ads"],
		},
		{
			name: "Kandungan & Sosial",
			keywords: ["Penulisan Iklan", "Video Pendek", "CapCut", "Canva"],
		},
		{
			name: "Analisis",
			keywords: ["GA4", "Looker Studio", "Ujian A/B", "Excel"],
		},
	],
	certifications: [
		{
			title: "Google Ads Search Certification",
			issuer: "Google",
			date: "2024",
		},
		{
			title: "Meta Certified Digital Marketing Associate",
			issuer: "Meta",
			date: "2023",
		},
		{
			title: "Google Analytics Certification",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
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
			language: "Bahasa Korea",
			fluency: "Baik",
			level: 3,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
