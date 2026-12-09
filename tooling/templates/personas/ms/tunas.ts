import type { Persona } from "../persona";

/** Tunas: an information systems graduate in Miri. */
export const tunas: Persona = {
	photo: "ms-tunas.webp",
	name: "Jason anak Liman",
	headline: "Graduan Sistem Maklumat · Penganalisis Data",
	email: "jason.liman@example.com",
	phone: "+60 16-555 0144",
	location: "Miri, Sarawak",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/jason-liman-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/jason-liman-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduan sistem maklumat yang mencari jawatan pertama sebagai penganalisis data atau perniagaan.** Melalui latihan industri dan kerja sambilan, saya belajar membersihkan data yang bersepah, membina papan pemuka yang benar-benar digunakan, dan menerangkan angka dengan mudah. Mahir SQL, Python dan Power BI.",
	education: [
		{
			school: "Curtin University Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Sistem Maklumat",
			grade: "PNGK 3.70",
			location: "Miri",
			period: "2022 – 2026",
			description:
				"Projek tahun akhir: Ramalan jualan mingguan untuk 1,200 barangan runcit dengan gradient boosting, 14% lebih tepat daripada purata bergerak.",
		},
	],
	experience: [
		{
			company: "Bakul Borneo",
			position: "Penganalisis Data Sambilan",
			location: "Miri (hibrid)",
			period: "10/2025 – 03/2026",
			bullets: [
				"Membina papan pemuka Power BI prestasi 3,400 peniaga, digunakan pasukan perolehan setiap minggu.",
				"Menulis semakan SQL yang mendedahkan pesanan berganda bernilai RM38,000 dalam satu suku tahun.",
				"Membentangkan analisis bulanan; dua cadangan digunakan dalam perancangan promosi.",
			],
		},
		{
			company: "Angkutan Lambir Jaya",
			position: "Pelatih Analisis Perniagaan",
			location: "Bintulu",
			period: "07/2025 – 09/2025",
			bullets: [
				"Memetakan proses pemulangan barang melalui 12 temu bual di gudang; masa proses turun 20%.",
				"Menulis keperluan borang pemulangan yang dibina pasukan IT pada sprint berikutnya.",
			],
		},
	],
	projects: [
		{
			name: "Papan Pemuka Jualan Kedai Kecil",
			period: "2025",
			description: "Papan pemuka Google Sheets dan Looker Studio untuk 15 gerai makan di kawasan perumahan.",
		},
		{
			name: "Analisis Data Bas Bandar",
			period: "2024",
			description:
				"Analisis Python ke atas 2 juta rekod perjalanan terbuka; tempat ke-2 daripada 48 pasukan dalam pertandingan universiti.",
		},
	],
	volunteer: [
		{
			organization: "Kelab Sistem Maklumat",
			location: "Miri",
			period: "2023 – 2024",
			description: "Mengetuai unit data: tinjauan 900 pelajar dan kursus SQL percuma untuk 120 pelajar tahun pertama.",
		},
	],
	certifications: [
		{
			title: "Google Data Analytics Professional Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Power BI Data Analyst Associate",
			issuer: "Microsoft",
			date: "2026",
		},
	],
	skills: [
		{
			name: "Data",
			keywords: ["SQL", "Python (pandas)", "Excel"],
		},
		{
			name: "Visualisasi",
			keywords: ["Power BI", "Looker Studio", "Tableau"],
		},
		{
			name: "Analisis",
			keywords: ["Pemetaan Proses", "Ramalan", "Ujian A/B"],
		},
	],
	languages: [
		{
			language: "Bahasa Iban",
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
	titles: {
		volunteer: "Penglibatan",
	},
	columns: {
		projects: 2,
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
