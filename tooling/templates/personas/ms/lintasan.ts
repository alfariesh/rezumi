import type { Persona } from "../persona";

/** Lintasan: a junior data analyst in Penang. */
export const lintasan: Persona = {
	name: "Yap Hui Min",
	headline: "Penganalisis Data Muda · Graduan Statistik",
	email: "huimin.yap@example.com",
	phone: "+60 16-555 4035",
	location: "Pulau Pinang",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/yap-hui-min-stats",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/yap-hui-min-stats",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduan statistik dan penganalisis data muda dengan dua tahun pengalaman** dalam penghantaran makanan, insurans dan kajian tinjauan. Saya menulis SQL yang kemas, membina papan pemuka yang digunakan setiap minggu dan menyemak setiap angka sebelum ia masuk ke slaid.",
	experience: [
		{
			company: "Sayur Laju",
			position: "Penganalisis Data Muda",
			location: "Bayan Lepas (hibrid)",
			period: "06/2025 – Kini",
			bullets: [
				"Papan pemuka harian kehabisan stok di 62 gudang; hasil yang hilang turun 11% dalam dua suku tahun.",
				"Menilai 14 ujian A/B promosi dan menghentikan dua kempen yang merugikan RM85,000 sebulan.",
			],
		},
		{
			company: "Insurans Bersatu Kenari",
			position: "Penganalisis Data Sambilan",
			location: "Kuala Lumpur",
			period: "07/2024 – 12/2024",
			bullets: ["Membersihkan 300,000 rekod tuntutan dan menandakan 1,900 kemungkinan pendua untuk semakan."],
		},
		{
			company: "Makmal Tinjauan Seberang",
			position: "Pelatih Penyelidikan Sosial",
			location: "Butterworth",
			period: "11/2023 – 02/2024",
			bullets: ["Pemberat dan analisis tinjauan isi rumah 1,200 responden dalam R untuk laporan pengangkutan."],
		},
	],
	education: [
		{
			school: "Universiti Sains Malaysia",
			degree: "Ijazah Sarjana Muda Sains",
			area: "Statistik",
			grade: "PNGK 3.71",
			location: "Pulau Pinang",
			period: "2021 – 2025",
		},
	],
	projects: [
		{
			name: "Kualiti Udara Lembah Klang",
			period: "2025",
			description: "Aplikasi Python dan Streamlit atas data pemantauan terbuka; ramalan PM2.5 untuk hari esok.",
		},
		{
			name: "Harga di Pasar Pagi",
			period: "2024",
			description: "Papan pemuka Tableau untuk harga sayur, buah dan telur di 35 pasar; lebih 3,000 tontonan.",
		},
	],
	skills: [
		{
			name: "Data",
			keywords: ["SQL", "Python (pandas)", "BigQuery"],
		},
		{
			name: "Statistik",
			keywords: ["Regresi", "Ujian A/B", "Pemberat"],
		},
		{
			name: "Visualisasi",
			keywords: ["Looker Studio", "Tableau", "R (ggplot2)"],
		},
	],
	certifications: [
		{
			title: "Tableau Desktop Specialist",
			issuer: "Tableau",
			date: "2024",
		},
		{
			title: "Google Cloud Associate Data Practitioner",
			issuer: "Google Cloud",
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
			language: "Bahasa Korea",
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
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
