import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Johor Bahru. */
export const cerah: Persona = {
	name: "Lee Xin Yi",
	headline: "Graduan Sains Komputer · Pembangun Frontend",
	email: "xinyi.lee@example.com",
	phone: "+60 16-555 4028",
	location: "Johor Bahru",
	website: {
		url: "https://example.com",
		label: "leexinyi.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lee-xin-yi-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/lee-xin-yi-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduan sains komputer yang mencari jawatan pertama sebagai pembangun frontend.** Latihan industri, kerja sambilan dan bootcamp 16 minggu mengajar saya membina antara muka React yang mudah diakses, menguji sebelum menyerahkan kerja dan meminta maklum balas awal.",
	education: [
		{
			school: "Universiti Teknologi Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Sains Komputer",
			grade: "PNGK 3.76",
			location: "Johor Bahru",
			period: "2022 – 2026",
		},
		{
			school: "Sekolah Kod Teluk",
			degree: "Kursus Intensif Frontend",
			area: "16 minggu, separuh masa",
			grade: "Terbaik daripada 40",
			location: "Dalam talian",
			period: "10/2024 – 01/2025",
		},
	],
	experience: [
		{
			company: "Papan Tulis Edu",
			position: "Pembangun Frontend Sambilan",
			location: "Iskandar Puteri (jarak jauh)",
			period: "10/2025 – 03/2026",
			bullets: ["Membina 14 komponen React dan TypeScript untuk papan pemuka guru di 2,100 sekolah."],
		},
		{
			company: "Studio Web Lumba",
			position: "Pelatih Pembangunan Web",
			location: "Johor Bahru",
			period: "03/2025 – 08/2025",
			bullets: [
				"Membina semula borang temu janji klinik dalam Vue; 30% lebih banyak tempahan mudah alih yang lengkap.",
			],
		},
	],
	projects: [
		{
			name: "Nota Klinik",
			period: "2026",
			description: "Aplikasi web luar talian untuk data tumbesaran kanak-kanak; 18 sukarelawan merekod 1,300 lawatan.",
		},
		{
			name: "Penjadual Kelas Kampus",
			period: "2024",
			description: "Aplikasi Next.js untuk jadual kelas tanpa pertindihan; 2,300 pelajar pada semester pertama.",
		},
	],
	skills: [
		{
			name: "Frontend",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Kualiti",
			keywords: ["Vitest", "Playwright", "Kebolehcapaian (WCAG)"],
		},
		{
			name: "Alatan",
			keywords: ["Git", "Figma", "REST API", "Vite"],
		},
	],
	certifications: [
		{
			title: "Meta Front-End Developer Professional Certificate",
			issuer: "Meta",
			date: "2025",
		},
		{
			title: "AWS Certified Cloud Practitioner",
			issuer: "Amazon Web Services",
			date: "2026",
		},
	],
	languages: [
		{
			language: "Bahasa Mandarin",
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
			fluency: "Asas",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
