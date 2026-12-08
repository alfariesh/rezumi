import type { Persona } from "../persona";

/** Tunas, the first-job page: an Information Systems graduate looking for a data analyst role. */
export const tunas: Persona = {
	photo: "tunas.jpg",
	name: "Rizky Ramadhan",
	headline: "Lulusan Sistem Informasi · Data Analyst",
	email: "rizky.ramadhan@email.com",
	phone: "+62 857 5556 0923",
	location: "Surabaya, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/rizkyramadhan", link: "https://linkedin.com/in/rizkyramadhan" },
		{ icon: "github", text: "github.com/rizkyramadhan", link: "https://github.com/rizkyramadhan" },
	],
	summary:
		"**Lulusan baru Sistem Informasi yang mencari posisi pertama sebagai data analyst atau business analyst.** Dua kali magang mengajarkan saya membersihkan data yang berantakan, membuat dasbor yang benar-benar dipakai, dan menjelaskan angka kepada tim non-teknis. Cepat belajar dan terbiasa dengan SQL, Python dan Power BI.",
	education: [
		{
			school: "Institut Teknologi Sepuluh Nopember",
			degree: "Sarjana Komputer (S.Kom.)",
			area: "Sistem Informasi",
			grade: "IPK 3,68 / 4,00",
			location: "Surabaya",
			period: "Agu 2022 – Agu 2026",
			description:
				"Skripsi: peramalan permintaan mingguan 1.200 produk toko kelontong dengan gradient boosting, 14% lebih akurat dari rata-rata bergerak yang dipakai toko.",
		},
	],
	experience: [
		{
			company: "Pasar Raya Daring",
			position: "Data Analyst Intern",
			location: "Surabaya (hybrid)",
			period: "Feb 2026 – Jul 2026",
			bullets: [
				"Membuat dasbor Power BI kinerja penjual untuk 3.400 merchant, kini ditinjau setiap pekan oleh tim kategori.",
				"Menulis query SQL untuk pengecekan data yang menemukan pesanan ganda senilai Rp180 juta dalam satu kuartal.",
				"Mempresentasikan insight bulanan kepada category lead; dua rekomendasi saya masuk ke rencana promo Q3.",
			],
		},
		{
			company: "PT Samudra Logistik Timur",
			position: "Business Analyst Intern",
			location: "Surabaya",
			period: "Jul 2025 – Sep 2025",
			bullets: [
				"Memetakan proses retur gudang lewat wawancara dengan 12 staf; alur baru memangkas waktu penanganan 20%.",
				"Menyusun kebutuhan pengguna untuk formulir pelacakan retur yang dibangun tim IT pada sprint berikutnya.",
			],
		},
	],
	projects: [
		{
			name: "Dasbor penjualan UMKM",
			period: "2025",
			description:
				"Dasbor Google Sheets dan Looker Studio untuk 15 kedai makanan dalam program pengabdian masyarakat kampus.",
		},
		{
			name: "Analisis penumpang angkutan kota",
			period: "2024",
			description:
				"Analisis Python atas 2 juta data perjalanan terbuka; juara 2 dari 48 tim dalam kompetisi data kampus.",
		},
	],
	volunteer: [
		{
			organization: "Himpunan Mahasiswa Sistem Informasi",
			location: "Surabaya",
			period: "2023 – 2024",
			description:
				"Kepala Divisi Riset & Data: menjalankan survei 900 mahasiswa dan kelas SQL gratis untuk 120 adik tingkat.",
		},
	],
	certifications: [
		{ title: "Google Data Analytics Professional Certificate", issuer: "Google", date: "2025" },
		{ title: "Power BI Data Analyst Associate", issuer: "Microsoft", date: "2026" },
	],
	skills: [
		{ name: "Data", keywords: ["SQL", "Python (pandas)", "Excel"] },
		{ name: "Visualisasi", keywords: ["Power BI", "Looker Studio", "Tableau"] },
		{
			name: "Analisis",
			keywords: ["Pemetaan proses", "Peramalan", "A/B testing"],
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Baik (TOEFL ITP 583)", level: 3 },
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 5 },
	],
	titles: { volunteer: "Organisasi Kampus" },
	layout: {
		main: ["summary", "education", "experience", "projects", "volunteer"],
		sidebar: ["certifications", "skills", "languages"],
	},
	columns: { projects: 2, certifications: 2, skills: 3, languages: 3 },
};
