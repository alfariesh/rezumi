import type { Persona } from "../persona";

/** Aksara, the editorial page: a features editor and content strategist at a magazine. */
export const aksara: Persona = {
	name: "Laras Kusumawardhani",
	headline: "Features Editor & Content Strategist",
	email: "laras.kusumawardhani@email.com",
	phone: "+62 813 5552 4471",
	location: "Yogyakarta, Indonesia",
	website: { url: "https://laraskusuma.id", label: "laraskusuma.id" },
	summary:
		"Saya menyunting tulisan panjang tentang kota, makanan dan orang-orang yang menghidupinya, lalu merancang strategi agar cerita itu sampai ke pembaca. Dalam sepuluh tahun saya berpindah dari ruang redaksi daerah hingga memimpin desk feature majalah yang dibaca 2,3 juta orang setiap bulan, di cetak, situs, dan podcast.",
	experience: [
		{
			company: "Majalah Lembayung",
			position: "Features Editor & Content Strategist",
			location: "Yogyakarta",
			period: "Feb 2022 – Sekarang",
			bullets: [
				"Memimpin enam penulis dan dua fotografer; menugaskan dan menyunting 10 feature panjang setiap bulan.",
				"Menata ulang kalender redaksi dengan data pembaca; rata-rata waktu baca naik dari 2:40 menjadi 6:15 menit.",
				"Menggagas dan membawakan Ruang Tunggu, podcast mingguan dengan 45.000 pendengar per bulan.",
				"Meluncurkan newsletter mingguan berbayar yang mencapai 18.000 pelanggan pada tahun pertama.",
			],
		},
		{
			company: "Kanal Kota",
			position: "Senior Writer",
			location: "Jakarta",
			period: "Jun 2018 – Jan 2022",
			bullets: [
				"Menulis 60+ feature tentang kehidupan kota dan layanan publik; tiga di antaranya dikutip dalam rapat DPRD.",
				"Menyusun panduan SEO dan uji judul pertama situs; trafik pencarian ke feature berlipat dua dalam setahun.",
			],
		},
		{
			company: "Warta Jogja",
			position: "Reporter",
			location: "Yogyakarta",
			period: "Agu 2015 – Mei 2018",
			bullets: ["Meliput budaya, pendidikan dan balai kota untuk harian lokal; menulis empat berita setiap pekan."],
		},
	],
	publications: [
		{
			title: "Kota yang Tenggelam Pelan-pelan",
			publisher: "Majalah Lembayung",
			date: "Sep 2024",
			description: "Penurunan muka tanah di pesisir utara Jawa.",
		},
		{
			title: "Dapur Terakhir di Gang Sayidan",
			publisher: "Majalah Lembayung",
			date: "Mar 2023",
			description: "Setahun di dalam warung keluarga berusia 70 tahun.",
		},
	],
	education: [
		{
			school: "Universitas Gadjah Mada",
			degree: "Sarjana Ilmu Komunikasi",
			area: "Jurnalistik",
			grade: "IPK 3,64",
			location: "Yogyakarta",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Redaksi",
			keywords: ["Penyuntingan", "Penugasan", "Cek fakta"],
		},
		{
			name: "Strategi",
			keywords: ["Kalender konten", "SEO", "Google Analytics"],
		},
		{ name: "Audio", keywords: ["Naskah audio", "Hindenburg", "Audition"] },
	],
	awards: [
		{
			title: "Feature Panjang Terbaik",
			awarder: "Anugerah Pena Nusantara",
			date: "2024",
		},
		{
			title: "Finalis Liputan Layanan Publik",
			awarder: "Forum Pewarta Kota",
			date: "2020",
		},
	],
	titles: { publications: "Tulisan Pilihan" },
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
	columns: { publications: 2, skills: 3, awards: 2 },
};
