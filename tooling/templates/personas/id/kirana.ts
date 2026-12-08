import type { Persona } from "../persona";

/** Kirana, the soft left sidebar: a brand and visual designer at a studio in Bali. */
export const kirana: Persona = {
	photo: "kirana.jpg",
	name: "Citra Maharani",
	headline: "Brand & Visual Designer",
	email: "citra.maharani@email.com",
	phone: "+62 817 5550 6125",
	location: "Denpasar, Bali",
	website: { url: "https://citramaharani.design", label: "citramaharani.design" },
	details: [
		{ icon: "behance-02", text: "behance.net/citramaharani", link: "https://behance.net/citramaharani" },
		{ icon: "dribbble", text: "dribbble.com/citramaharani", link: "https://dribbble.com/citramaharani" },
	],
	summary:
		"**Brand designer dengan sembilan tahun pengalaman membangun identitas untuk merek hospitality, kuliner dan gaya hidup.** Saya mengubah brief menjadi sistem visual yang jelas, dari logo dan tipografi hingga kemasan dan signage, serta menjaganya tetap konsisten saat merek berkembang. Karya saya untuk perajin Bali meraih dua penghargaan desain nasional.",
	experience: [
		{
			company: "Studio Lontar Kreatif",
			position: "Senior Brand Designer",
			location: "Denpasar",
			period: "Mar 2022 – Sekarang",
			bullets: [
				"Memimpin proyek identitas untuk lebih dari 25 klien, dari vila butik hingga jaringan kedai kopi dengan 40 gerai.",
				"Rebranding skincare lokal Bali; toko penjualnya naik dari 12 ke 85 dalam setahun.",
				"Menyusun templat panduan merek studio; serah terima dari 3 minggu jadi 1 minggu.",
			],
		},
		{
			company: "Ombak Digital",
			position: "Visual Designer",
			location: "Jakarta",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Merancang kampanye dan konten media sosial untuk 10 merek ritel dan F&B; salah satu kampanye menjangkau 6 juta orang.",
				"Membuat pustaka ilustrasi bersama; waktu produksi konten bulanan turun separuh.",
			],
		},
		{
			company: "Rumah Kopi Senja",
			position: "Graphic Designer",
			location: "Bandung",
			period: "Agu 2017 – Jun 2019",
			bullets: ["Merancang kemasan 18 produk kopi dan menu 6 kafe sebagai desainer in-house."],
		},
	],
	projects: [
		{
			name: "Identitas Tenun Lestari",
			period: "2024",
			description:
				"Identitas, kemasan dan toko pop-up untuk koperasi tenun beranggotakan 120 perajin; penjualan naik dua kali lipat di pameran pertamanya di Jakarta.",
		},
		{
			name: "Penunjuk arah Ubud Food Walk",
			period: "2023",
			description:
				"Peta, signage dan set ikon untuk jalur kuliner sepanjang 3 km yang dilalui sekitar 9.000 pengunjung per bulan.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Sarjana Desain (S.Ds.)",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,68",
			location: "Bandung",
			period: "2013 – 2017",
		},
	],
	awards: [
		{
			title: "Emas, Desain Kemasan",
			awarder: "Penghargaan Desain Nusantara",
			date: "2024",
		},
		{
			title: "Identitas Merek Terbaik, kategori UMKM",
			awarder: "Festival Grafis Indonesia",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Merek",
			keywords: ["Sistem identitas", "Panduan merek", "Art direction"],
		},
		{
			name: "Desain",
			keywords: ["Kemasan", "Tipografi", "Ilustrasi", "Signage"],
		},
		{
			name: "Produksi",
			keywords: ["Produksi cetak", "Manajemen warna", "Mockup"],
		},
		{
			name: "Perangkat",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{ title: "Adobe Certified Professional: Illustrator", issuer: "Adobe", date: "2021" },
		{
			title: "Dasar-Dasar Strategi Merek",
			issuer: "Sekolah Merek Nusantara",
			date: "2023",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
		{ language: "Bahasa Bali", fluency: "Percakapan", level: 3 },
	],
	interests: [{ name: "Hand lettering" }, { name: "Kain tradisional" }, { name: "Keramik" }],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
