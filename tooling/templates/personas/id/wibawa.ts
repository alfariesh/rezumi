import type { Persona } from "../persona";

/** Wibawa, the formal Indonesian CV: an accountant applying to a state-owned company. */
export const wibawa: Persona = {
	photo: "wibawa.jpg",
	name: "Dimas Prasetyo",
	headline: "Staf Akuntansi Senior · Keuangan & Pajak",
	email: "dimas.prasetyo@email.com",
	phone: "+62 815 5550 3962",
	location: "Semarang, Jawa Tengah",
	details: [
		{
			icon: "",
			label: "Tempat, tanggal lahir",
			text: "Semarang, 14 Mei 1995",
		},
		{ icon: "", label: "Jenis kelamin", text: "Laki-laki" },
		{ icon: "", label: "Status", text: "Menikah" },
		{ icon: "", label: "Kewarganegaraan", text: "Indonesia" },
	],
	summary:
		"**Akuntan dengan sembilan tahun pengalaman di audit dan keuangan perusahaan**, kini menangani tutup buku dan pajak untuk produsen baja beromzet Rp 640 miliar per tahun. Teliti, mahir SAP dan Excel, serta siap berkontribusi di BUMN.",
	experience: [
		{
			company: "PT Sinar Baja Nusantara",
			position: "Staf Akuntansi Senior",
			location: "Semarang",
			period: "Jan 2023 – Sekarang",
			bullets: [
				"Memimpin tutup buku bulanan untuk tiga unit bisnis; mempercepat proses dari 12 menjadi 6 hari kerja.",
				"Menyusun SPT Masa PPN serta PPh 21, 23 dan 4(2) setiap bulan tanpa satu pun keterlambatan dalam dua tahun.",
			],
		},
		{
			company: "PT Sinar Baja Nusantara",
			position: "Staf Akuntansi",
			location: "Semarang",
			period: "Agu 2020 – Des 2022",
			bullets: [
				"Merekonsiliasi 14 rekening bank dan buku besar pemasok setiap bulan; menuntaskan selisih lama senilai Rp 2,3 miliar.",
			],
		},
		{
			company: "KAP Hartono, Wijaya & Rekan",
			position: "Auditor Junior",
			location: "Semarang",
			period: "Sep 2017 – Jul 2020",
			bullets: [
				"Mengaudit lebih dari 20 klien manufaktur, dagang dan koperasi; menyusun kertas kerja dan management letter.",
			],
		},
	],
	education: [
		{
			school: "Universitas Diponegoro",
			degree: "Sarjana Akuntansi (S.Ak.)",
			area: "Akuntansi",
			grade: "IPK 3,58",
			location: "Semarang",
			period: "2013 – 2017",
			description:
				"Skripsi: Pengaruh perencanaan pajak terhadap manajemen laba pada perusahaan manufaktur yang terdaftar di bursa.",
		},
	],
	volunteer: [
		{
			organization: "Gerakan Melek Keuangan Semarang",
			location: "",
			period: "2019 – Sekarang",
			description:
				"Relawan pengajar: melatih pembukuan sederhana untuk pedagang kecil; lebih dari 300 peserta dalam 25 sesi.",
		},
	],
	certifications: [
		{ title: "Brevet Pajak A & B", issuer: "Lembaga Pendidikan Pajak Nusantara", date: "2019" },
		{ title: "MOS Excel Expert", issuer: "Microsoft", date: "2021" },
		{
			title: "SAP Finance untuk Pengguna",
			issuer: "Akademi Sistem Bisnis Semarang",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Akuntansi",
			keywords: ["Tutup buku", "PSAK", "Rekonsiliasi"],
		},
		{ name: "Perpajakan", keywords: ["PPN", "PPh 21/23", "e-Faktur", "e-Bupot"] },
		{ name: "Perangkat", keywords: ["SAP S/4HANA", "Accurate", "Excel", "Power BI"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{
			language: "Bahasa Inggris",
			fluency: "Menengah (TOEFL ITP 553)",
			level: 0,
		},
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 0 },
	],
	titles: { volunteer: "Pengalaman Organisasi" },
	columns: { certifications: 3, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
