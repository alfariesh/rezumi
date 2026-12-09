import type { Persona } from "../persona";

/** Teras, the friendly formal page: a fresh accounting graduate applying for a state-owned company's trainee programme. */
export const teras: Persona = {
	name: "Ni Made Ayu Pradnyani",
	headline: "Lulusan Akuntansi · Calon Management Trainee",
	email: "made.pradnyani@email.com",
	phone: "+62 819 5550 7416",
	location: "Denpasar, Bali",
	details: [
		{
			icon: "",
			label: "Tempat, tanggal lahir",
			text: "Gianyar, 9 Maret 2004",
		},
		{ icon: "", label: "Jenis kelamin", text: "Perempuan" },
		{ icon: "linkedin-02", text: "linkedin.com/in/madepradnyani", link: "https://linkedin.com/in/madepradnyani" },
	],
	summary:
		"**Lulusan Akuntansi (IPK 3,82) yang siap memulai karier di Badan Usaha Milik Negara.** Magang audit selama enam bulan melatih saya menguji transaksi, membaca laporan keuangan dan menyusun kertas kerja yang rapi meski dikejar tenggat. Teliti, jujur, dan terbiasa memimpin tim, dari bendahara himpunan mahasiswa hingga pendampingan pelaporan pajak UMKM.",
	education: [
		{
			school: "Universitas Udayana",
			degree: "Sarjana Akuntansi (S.Ak.)",
			area: "Akuntansi",
			grade: "IPK 3,82 / 4,00, cum laude",
			location: "Denpasar",
			period: "Agu 2022 – Jul 2026",
		},
	],
	experience: [
		{
			company: "KAP Adnyana, Suputra & Rekan",
			position: "Magang Auditor (program MBKM)",
			location: "Denpasar",
			period: "Feb 2025 – Jul 2025",
			bullets: [
				"Menguji lebih dari 600 transaksi penjualan dan pembelian untuk 5 klien perhotelan, ritel dan koperasi.",
				"Menyusun kertas kerja aset tetap dan piutang; menemukan penyusutan yang belum dicatat senilai Rp 85 juta di klien hotel.",
			],
		},
		{
			company: "Universitas Udayana",
			position: "Asisten Dosen Pengantar Akuntansi",
			location: "Denpasar",
			period: "Agu 2024 – Jan 2025",
			bullets: [
				"Membimbing tutorial mingguan untuk 90 mahasiswa tahun pertama dan memeriksa 350 tugas dalam satu semester.",
			],
		},
	],
	volunteer: [
		{
			organization: "Himpunan Mahasiswa Akuntansi",
			location: "Denpasar",
			period: "2024 – 2025",
			description:
				"Bendahara Umum: mengelola anggaran Rp 210 juta untuk 14 kegiatan dan menutup masa kepengurusan tanpa temuan audit internal.",
		},
		{
			organization: "Klinik Pajak Mahasiswa Bali",
			location: "Denpasar",
			period: "2024 – 2025",
			description: "Relawan: membantu 140 pelaku UMKM melaporkan SPT Tahunan secara daring selama dua musim pelaporan.",
		},
	],
	skills: [
		{
			name: "Akuntansi",
			keywords: ["PSAK", "Laporan keuangan", "Rekonsiliasi"],
		},
		{ name: "Perpajakan", keywords: ["PPh 21", "PPN", "e-Faktur", "Coretax"] },
		{ name: "Perangkat", keywords: ["Excel", "Accurate Online", "Google Sheets"] },
	],
	certifications: [
		{ title: "Brevet Pajak A & B", issuer: "Ikatan Akuntan Indonesia", date: "2025" },
		{ title: "Microsoft Office Specialist: Excel Associate", issuer: "Microsoft", date: "2024" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Bali", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Baik (TOEFL ITP 567)", level: 3 },
	],
	awards: [
		{
			title: "Juara 1, Olimpiade Akuntansi Mahasiswa Nasional",
			awarder: "Forum Akuntan Muda Indonesia",
			date: "2025",
		},
		{
			title: "Beasiswa Prestasi Akademik",
			awarder: "Yayasan Dharma Swadana Bali",
			date: "2023 – 2026",
		},
	],
	titles: { volunteer: "Pengalaman Organisasi" },
	columns: { volunteer: 2, skills: 3, certifications: 2, languages: 3, awards: 2 },
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
