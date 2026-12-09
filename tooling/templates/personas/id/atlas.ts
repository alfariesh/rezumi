import type { Persona } from "../persona";

/** Atlas, the Swiss grid: a senior UX researcher and product designer at a Bandung tech company. */
export const atlas: Persona = {
	name: "Bima Aditya Nugroho",
	headline: "Senior UX Researcher · Product Design",
	email: "bima.nugroho@email.com",
	phone: "+62 822 5554 3186",
	location: "Bandung, Indonesia",
	website: { url: "https://bimaaditya.design", label: "bimaaditya.design" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/bimaaditya", link: "https://linkedin.com/in/bimaaditya" },
		{ icon: "dribbble", text: "dribbble.com/bimaaditya", link: "https://dribbble.com/bimaaditya" },
	],
	summary:
		"**UX researcher dan product designer dengan delapan tahun pengalaman di aplikasi konsumer dan pertanian.** Saya merancang riset yang menjawab pertanyaan produk, menjalankannya langsung di lapangan bersama petani, pedagang dan pengemudi, lalu mengubah temuannya menjadi alur yang bisa dirilis tim pada kuartal yang sama.",
	experience: [
		{
			company: "Lumbung Tani",
			position: "Senior UX Researcher",
			location: "Bandung",
			period: "Mei 2022 – Sekarang",
			bullets: [
				"Memimpin riset untuk aplikasi petani dan pembeli (450.000 pengguna bulanan); menjalankan lebih dari 60 wawancara lapangan dan uji usability setiap tahun.",
				"Merancang ulang alur unggah hasil panen untuk pengguna dengan literasi rendah lewat input suara dan foto; listing yang selesai naik 38%.",
				"Membangun repositori riset berisi 300 temuan bertag, kini menjadi rujukan pertama setiap brief produk.",
			],
		},
		{
			company: "Studio Garis",
			position: "Product Designer",
			location: "Bandung",
			period: "Feb 2019 – Apr 2022",
			bullets: [
				"Mendesain produk web dan mobile untuk 14 klien di bidang ritel, kesehatan dan pendidikan, dari discovery hingga serah terima.",
				"Menyusun design system studio di Figma, memangkas waktu menuju prototipe pertama dari tiga minggu menjadi delapan hari.",
			],
		},
		{
			company: "Kopi Kode",
			position: "UI/UX Designer",
			location: "Bandung",
			period: "Agu 2017 – Jan 2019",
			bullets: [
				"Mendesain aplikasi pemesanan untuk jaringan 40 kedai kopi; pesanan lewat aplikasi tumbuh hingga 30% dari penjualan.",
				"Menjalankan uji usability pertama perusahaan bersama 20 barista dan pelanggan tetap.",
			],
		},
	],
	projects: [
		{
			name: "Studi keselamatan pengemudi",
			period: "2023",
			description:
				"Studi buku harian bersama 24 pengemudi antar selama empat minggu; menghasilkan peringatan kelelahan yang kini aktif secara bawaan.",
		},
		{
			name: "Cek Harga Pasar",
			period: "2021",
			description:
				"Studi kasus mandiri: alat cek harga untuk pedagang pasar tradisional, diuji di tiga pasar di Bandung.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Sarjana Desain",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,58",
			location: "Bandung",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Riset",
			keywords: ["Wawancara lapangan", "Uji usability", "Studi buku harian", "Survei"],
		},
		{
			name: "Desain",
			keywords: ["Desain interaksi", "Prototyping", "Design systems"],
		},
		{ name: "Perangkat", keywords: ["Figma", "Maze", "Dovetail", "Notion"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Sunda", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
	columns: { projects: 2, skills: 3, languages: 3 },
};
