import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Petaling Jaya. */
export const meridian: Persona = {
	photo: "ms-meridian.webp",
	name: "Kavitha Subramaniam",
	headline: "Pengurus Produk Kanan · Pembayaran Digital",
	email: "kavitha.subramaniam@example.com",
	phone: "+60 12-555 3142",
	location: "Petaling Jaya",
	website: {
		url: "https://example.com",
		label: "kavithasubramaniam.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/kavitha-subramaniam-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus produk dengan lapan tahun pengalaman dalam pembayaran digital**, daripada pendaftaran peniaga hingga halaman bayar yang digunakan 4 juta orang sebulan. Saya menyusun pelan hala tuju berdasarkan kajian pengguna dan data, meyakinkan pasukan kejuruteraan, dan menghantar hasil dalam langkah kecil yang boleh diukur.",
	experience: [
		{
			company: "Dompet Serindit",
			position: "Pengurus Produk Kanan",
			location: "Petaling Jaya",
			period: "03/2022 – Kini",
			bullets: [
				"Mengetuai pasukan halaman bayar seramai 11 orang; kadar pembayaran berjaya naik daripada 91% kepada 97.5% dalam setahun.",
				"Memperkenalkan bil kongsi dan kad tersimpan, kini 18% daripada nilai transaksi bulanan.",
				"Menubuhkan sesi eksperimen mingguan bersama sains data: lebih 40 ujian A/B setahun.",
			],
		},
		{
			company: "Dompet Serindit",
			position: "Pengurus Produk, Platform Peniaga",
			location: "Petaling Jaya",
			period: "01/2019 – 02/2022",
			bullets: [
				"Memendekkan pendaftaran peniaga daripada lima hari kepada kurang sejam dengan semakan dokumen automatik.",
				"Meningkatkan peniaga kecil aktif daripada 60,000 kepada 310,000 melalui papan pemuka layan diri.",
			],
		},
		{
			company: "Kurier Tebuan",
			position: "Pengurus Produk Muda",
			location: "Shah Alam",
			period: "07/2016 – 12/2018",
			bullets: [
				"Melancarkan penjejakan langsung untuk 1,200 penghantar; pertanyaan status penghantaran berkurang satu pertiga.",
			],
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Ijazah Sarjana Muda",
			area: "Kejuruteraan Perindustrian",
			grade: "PNGK 3.68",
			location: "Kuala Lumpur",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Produk",
			keywords: ["Penemuan", "Pelan Hala Tuju", "Penetapan Harga", "OKR"],
		},
		{
			name: "Data",
			keywords: ["SQL", "Ujian A/B", "Amplitude", "Looker"],
		},
		{
			name: "Pelaksanaan",
			keywords: ["Scrum", "Spesifikasi", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Pengurusan Risiko Pembayaran",
			issuer: "Akademi Pembayaran Seri Kembangan",
			date: "2023",
		},
	],
	languages: [
		{
			language: "Bahasa Tamil",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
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
