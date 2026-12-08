import type { Persona } from "../persona";

/** Mozaik, the bento cards: a brand and visual designer at an independent studio in Bandung. */
export const mozaik: Persona = {
	name: "Kevin Tanujaya",
	headline: "Brand & Visual Designer · Identitas, Kemasan, Motion",
	email: "kevin.tanujaya@email.com",
	phone: "+62 822 5553 1907",
	location: "Bandung, Jawa Barat",
	website: { url: "https://kevintanujaya.design", label: "kevintanujaya.design" },
	details: [
		{ icon: "behance-02", text: "behance.net/kevintanujaya", link: "https://behance.net/kevintanujaya" },
		{ icon: "instagram", text: "@kevin.tanujaya.design", link: "https://instagram.com/kevin.tanujaya.design" },
	],
	summary:
		"**Brand & visual designer dengan tujuh tahun pengalaman membangun sistem identitas** untuk merek kuliner, ritel dan teknologi di Jawa Barat. Saya membawa merek dari lokakarya strategi hingga logo, tipografi, kemasan dan motion singkat, lalu menyerahkan panduan merek yang mudah diikuti tim internal.",
	experience: [
		{
			company: "Kalam Rupa",
			position: "Senior Brand Designer",
			location: "Bandung",
			period: "Apr 2022 – Sekarang",
			bullets: [
				"Memimpin proyek identitas untuk 18 klien, dari roastery kopi lokal hingga aplikasi logistik dengan 2 juta pengguna.",
				"Mendesain ulang kemasan 22 produk merek camilan; penjualan di rak naik 35% dalam enam bulan.",
			],
		},
		{
			company: "PT Priangan Rasa Sentosa",
			position: "Desainer Grafis Internal",
			location: "Bandung",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Merancang kemasan dan materi promosi toko untuk 40 SKU yang dijual di 1.500 minimarket.",
				"Membuat 120 iklan motion pendek per tahun untuk Instagram dan TikTok, menghemat biaya agensi Rp 420 juta.",
			],
		},
		{
			company: "Lajur Kreatif",
			position: "Desainer Junior",
			location: "Bandung",
			period: "Agu 2018 – Des 2019",
			bullets: [
				"Membuat logo, menu dan signage untuk lebih dari 30 kafe dan toko; empat di antaranya menjadi studi kasus agensi.",
			],
		},
	],
	projects: [
		{
			name: "Rebranding Kopi Lereng Malabar",
			period: "2024",
			description:
				"Identitas, sistem kemasan dan logo animasi untuk roastery dengan 9 gerai; penjualan daring naik dua kali lipat.",
		},
		{
			name: "Sistem visual Pekan Kriya Bandung",
			period: "2023",
			description: "Poster, 60 papan penunjuk arah dan motion pendek untuk pameran tiga hari dengan 25.000 pengunjung.",
		},
	],
	education: [
		{
			school: "Universitas Kristen Maranatha",
			degree: "Sarjana Desain (S.Ds.)",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,66",
			location: "Bandung",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Identitas",
			keywords: ["Desain logo", "Sistem tipografi", "Panduan merek"],
		},
		{
			name: "Kemasan",
			keywords: ["Dielines", "Produksi cetak", "Mockups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Animasi logo", "Lottie"],
		},
		{ name: "Perangkat", keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"] },
	],
	awards: [
		{
			title: "Sistem Identitas Terbaik",
			awarder: "Pekan Rupa Bandung",
			date: "2024",
		},
		{
			title: "Emas, Kemasan Pangan",
			awarder: "Anugerah Kemasan Priangan",
			date: "2023",
		},
	],
	columns: { projects: 2, skills: 2, awards: 2 },
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
