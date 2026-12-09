import type { Persona } from "../persona";

/** Lintasan, the timeline: a junior data analyst and statistics graduate at a grocery delivery app in Jakarta. */
export const lintasan: Persona = {
	name: "Nurul Ainun Rahim",
	headline: "Junior Data Analyst · Lulusan Statistika",
	email: "nurul.rahim@email.com",
	phone: "+62 857 5559 2164",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/nurulainunrahim", link: "https://linkedin.com/in/nurulainunrahim" },
		{ icon: "github", text: "github.com/nurulrahim", link: "https://github.com/nurulrahim" },
	],
	summary:
		"**Lulusan statistika dan junior data analyst dengan pengalaman kerja 18 bulan** di quick commerce, asuransi, dan riset survei. Saya menulis SQL yang rapi, membangun dasbor yang dibuka tim setiap minggu, dan memeriksa setiap angka sebelum masuk ke presentasi. Kini saya mendalami eksperimen dan peramalan.",
	experience: [
		{
			company: "Segar Kilat",
			position: "Junior Data Analyst",
			location: "Jakarta (hybrid)",
			period: "Jun 2025 – Sekarang",
			bullets: [
				"Membangun dasbor stok habis harian di Looker Studio untuk 62 dark store; penjualan yang hilang turun 11% dalam dua kuartal.",
				"Menganalisis 14 uji A/B promo bersama tim growth dan menghentikan dua kampanye senilai Rp420 juta per bulan yang tidak menaikkan pesanan.",
			],
		},
		{
			company: "Asuransi Teduh Sentosa",
			position: "Data Analyst Intern",
			location: "Jakarta",
			period: "Agu 2024 – Jan 2025",
			bullets: ["Membersihkan 300.000 data klaim kesehatan dan menandai 1.900 klaim yang diduga ganda untuk ditinjau."],
		},
		{
			company: "Lembaga Survei Arah Publik",
			position: "Research Intern",
			location: "Makassar",
			period: "Jun 2023 – Agu 2023",
			bullets: [
				"Melakukan pembobotan dan analisis survei rumah tangga 1.200 responden dengan R untuk laporan transportasi kota.",
			],
		},
	],
	education: [
		{
			school: "Universitas Hasanuddin",
			degree: "Sarjana Statistika (S.Stat.)",
			area: "Statistika",
			grade: "IPK 3,74 / 4,00, cum laude",
			location: "Makassar",
			period: "Agu 2021 – Mar 2025",
		},
	],
	projects: [
		{
			name: "Prakiraan kualitas udara Jakarta",
			period: "2025",
			description:
				"Aplikasi Python dan Streamlit dari data sensor terbuka dua tahun; memprakirakan PM2,5 sehari ke depan dengan galat 9 µg/m³.",
		},
		{
			name: "Dasbor harga pangan pasar",
			period: "2024",
			description:
				"Dasbor Tableau Public untuk harga mingguan beras, cabai, dan telur di 35 pasar Makassar; dilihat lebih dari 3.000 kali.",
		},
	],
	skills: [
		{ name: "Data", keywords: ["SQL", "Python (pandas)", "BigQuery"] },
		{
			name: "Statistika",
			keywords: ["Regresi", "A/B testing", "Pembobotan survei"],
		},
		{ name: "Visualisasi", keywords: ["Looker Studio", "Tableau", "R (ggplot2)"] },
	],
	certifications: [
		{ title: "Tableau Desktop Specialist", issuer: "Tableau", date: "2024" },
		{ title: "Google Cloud Certified Associate Data Practitioner", issuer: "Google Cloud", date: "2026" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{
			language: "Bahasa Inggris",
			fluency: "Profesional (IELTS 7,0)",
			level: 4,
		},
		{ language: "Bahasa Bugis", fluency: "Percakapan", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
	columns: { projects: 2, skills: 3, certifications: 2, languages: 3 },
};
