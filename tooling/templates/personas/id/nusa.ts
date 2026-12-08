import type { Persona } from "../persona";

/** Nusa, the bold page: a digital marketing specialist at a home-goods brand in Surabaya. */
export const nusa: Persona = {
	name: "Wulan Kartikasari",
	headline: "Digital Marketing Specialist · Performance & Social",
	email: "wulan.kartikasari@email.com",
	phone: "+62 856 5554 7203",
	location: "Surabaya, Jawa Timur",
	website: { url: "https://wulankartika.id", label: "wulankartika.id" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/wulankartikasari", link: "https://linkedin.com/in/wulankartikasari" },
		{ icon: "instagram", text: "@wulan.kartika", link: "https://instagram.com/wulan.kartika" },
	],
	summary:
		"**Digital marketer dengan tiga tahun pengalaman mengelola iklan berbayar, konten dan media sosial untuk merek konsumen.** Saya menyusun kampanye dengan target yang jelas, menguji materi iklan baru setiap pekan dan mengalihkan anggaran ke kanal yang paling menjual. Total belanja iklan yang pernah saya kelola mencapai Rp 4,8 miliar di Meta, Google dan TikTok.",
	experience: [
		{
			company: "Teduh Living",
			position: "Digital Marketing Specialist",
			location: "Surabaya",
			period: "Mar 2024 – Sekarang",
			bullets: [
				"Mengelola iklan Meta, Google dan TikTok dengan anggaran Rp 180 juta per bulan; ROAS naik dari 2,9 menjadi 4,6 dalam setahun.",
				"Membangun uji materi iklan mingguan bersama tim desain: 25 iklan baru per pekan, biaya per pembelian turun 38%.",
				"Menumbuhkan pengikut Instagram dan TikTok dari 40.000 menjadi 210.000 lewat video pendek dan kolaborasi kreator.",
			],
		},
		{
			company: "Rakit Media",
			position: "Digital Marketing Executive",
			location: "Surabaya",
			period: "Sep 2022 – Feb 2024",
			bullets: [
				"Mengelola iklan media sosial dan pencarian untuk 9 klien kuliner, pendidikan dan properti dengan belanja Rp 1,6 miliar per tahun.",
				"Menurunkan biaya per lead pengembang perumahan dari Rp 145.000 menjadi Rp 62.000 lewat landing page baru dan uji audiens.",
			],
		},
		{
			company: "Dapur Mbok Darmi",
			position: "Magang Media Sosial",
			location: "Surabaya",
			period: "Feb 2022 – Jul 2022",
			bullets: [
				"Menulis dan menjadwalkan 150 unggahan untuk merek masakan rumahan; pesanan daring naik 60% selama magang.",
			],
		},
	],
	education: [
		{
			school: "Universitas Airlangga",
			degree: "Sarjana Ilmu Komunikasi (S.I.Kom.)",
			area: "Ilmu Komunikasi",
			grade: "IPK 3,61",
			location: "Surabaya",
			period: "2018 – 2022",
		},
	],
	skills: [
		{ name: "Iklan berbayar", keywords: ["Meta Ads", "Google Ads", "TikTok Ads"] },
		{
			name: "Konten & media sosial",
			keywords: ["Copywriting", "Video pendek", "CapCut", "Canva"],
		},
		{ name: "Analitik", keywords: ["GA4", "Looker Studio", "A/B testing", "Excel"] },
	],
	certifications: [
		{ title: "Google Ads Search Certification", issuer: "Google", date: "2024" },
		{ title: "Meta Certified Digital Marketing Associate", issuer: "Meta", date: "2023" },
		{ title: "Google Analytics Certification", issuer: "Google", date: "2025" },
		{ title: "Content Marketing Certification", issuer: "HubSpot Academy", date: "2023" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	columns: { skills: 3, certifications: 2, languages: 3 },
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
