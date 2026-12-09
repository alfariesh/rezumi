import type { Persona } from "../persona";

/** Ivory: a senior product designer leading design systems and research at a health app in Jakarta. */
export const ivory: Persona = {
	name: "Clarissa Tanuwidjaja",
	headline: "Senior Product Designer · Design System",
	email: "clarissa.tanuwidjaja@email.com",
	phone: "+62 817 5559 2638",
	location: "Jakarta, Indonesia",
	website: { url: "https://clarissatanu.design", label: "clarissatanu.design" },
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/clarissatanu",
			link: "https://linkedin.com/in/clarissatanu",
		},
		{ icon: "dribbble", text: "dribbble.com/clarissatanu", link: "https://dribbble.com/clarissatanu" },
	],
	summary:
		"**Product designer dengan sepuluh tahun pengalaman di aplikasi kesehatan dan mobilitas.** Saya membangun design system yang membuat tim merilis layar yang konsisten lebih cepat, dan setiap perubahan besar saya dukung dengan riset: wawancara, uji kegunaan, dan data setelah rilis.",
	experience: [
		{
			company: "Kanaya Health",
			position: "Senior Product Designer, Design Systems",
			location: "Jakarta",
			period: "Mar 2022 – Sekarang",
			bullets: [
				"Memimpin design system Lentera: 140 komponen dan token yang dipakai 9 tim di web, iOS, dan Android.",
				"Memangkas waktu dari desain hingga build layar baru sebesar 38% dan menekan cacat UI di QA hingga separuhnya.",
				"Mendesain ulang pemesanan telemedisin setelah mewawancarai 30 pasien; pemesanan yang tuntas naik dari 61% menjadi 79%.",
			],
		},
		{
			company: "Lajur",
			position: "Product Designer",
			location: "Jakarta",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Merancang aplikasi mitra untuk 45.000 pengemudi ojek; setiap rilis diuji bersama pengemudi di tiga hub.",
				"Menyederhanakan isi ulang dompet di aplikasi; tiket bantuan soal pembayaran turun 27%.",
			],
		},
		{
			company: "Studio Piksel Sembilan",
			position: "UI/UX Designer",
			location: "Jakarta",
			period: "Agu 2016 – Jun 2019",
			bullets: ["Merancang situs dan aplikasi untuk lebih dari 20 klien di bidang ritel, perbankan, dan pendidikan."],
		},
	],
	projects: [
		{
			name: "Lentera Design System",
			period: "2022 – 2025",
			description:
				"Token, pustaka Figma, dan kit React beserta dokumentasi; dipakai 9 tim, dari semula 2, dalam 18 bulan.",
		},
		{
			name: "Pemesanan klinik untuk pasien lansia",
			period: "2024",
			description:
				"Riset lapangan dengan 24 pasien berusia di atas 60 tahun; huruf besar dan panduan suara membuat pemesanan yang tuntas naik dua kali lipat.",
		},
	],
	education: [
		{
			school: "Universitas Bina Nusantara",
			degree: "Sarjana Desain (S.Ds.)",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,62",
			location: "Jakarta",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Desain",
			keywords: ["Design system", "Desain interaksi", "Prototyping", "Aksesibilitas"],
		},
		{
			name: "Riset",
			keywords: ["Wawancara", "Uji kegunaan", "Diary study"],
		},
		{ name: "Perangkat", keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"] },
	],
	awards: [
		{
			title: "Emas, Produk Kesehatan Digital",
			awarder: "Anugerah Desain Digital Nusantara",
			date: "2024",
		},
		{
			title: "Finalis, Tantangan Desain Inklusif",
			awarder: "Forum Desain Inklusif Asia",
			date: "2023",
		},
	],
	columns: { projects: 2, skills: 3 },
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
