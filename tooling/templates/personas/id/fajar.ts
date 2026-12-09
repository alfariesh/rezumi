import type { Persona } from "../persona";

/** Fajar: a communication science graduate looking for a first role in public relations or content. */
export const fajar: Persona = {
	name: "Salsabila Tanjung",
	headline: "Lulusan Ilmu Komunikasi · PR & Konten",
	email: "salsabila.tanjung@email.com",
	phone: "+62 821 5558 3047",
	location: "Bandung, Indonesia",
	website: { url: "https://salsabilatanjung.my.id", label: "salsabilatanjung.my.id" },
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/salsabilatanjung",
			link: "https://linkedin.com/in/salsabilatanjung",
		},
	],
	summary:
		"**Lulusan Ilmu Komunikasi yang siap mengisi posisi pertama di bidang humas atau konten.** Dua kali magang mengajarkan saya menulis siaran pers yang benar-benar dimuat redaksi, menyusun kalender media sosial, dan membaca angka di balik sebuah unggahan. Empat tahun di pers kampus membuat saya sigap menghadapi tenggat, wawancara, dan video pendek.",
	education: [
		{
			school: "Universitas Padjadjaran",
			degree: "Sarjana Ilmu Komunikasi (S.I.Kom.)",
			area: "Hubungan Masyarakat",
			grade: "IPK 3,72 / 4,00",
			location: "Jatinangor",
			period: "Agu 2022 – Sep 2026",
			description:
				"Skripsi: cara pemerintah kota menanggapi keluhan warga di Instagram, analisis isi atas 2.400 komentar.",
		},
	],
	experience: [
		{
			company: "Gema Komunika",
			position: "PR & Content Intern",
			location: "Jakarta (hybrid)",
			period: "Feb 2026 – Jun 2026",
			bullets: [
				"Menyusun 18 siaran pers untuk empat klien FMCG dan pariwisata; 12 di antaranya dimuat media daring nasional.",
				"Membuat laporan pemantauan media mingguan atas 300+ artikel yang kini dipakai tim akun.",
				"Membantu pelaksanaan peluncuran produk untuk 120 tamu dan 35 jurnalis.",
			],
		},
		{
			company: "Sabana Trip",
			position: "Social Media Intern",
			location: "Bandung",
			period: "Jul 2025 – Sep 2025",
			bullets: [
				"Merencanakan dan menulis kalender konten Instagram dan TikTok selama tiga bulan; pengikut naik dari 8.000 menjadi 21.000.",
				"Menyunting 30 video pendek; satu reel tentang air terjun di Jawa Barat ditonton 1,2 juta kali.",
			],
		},
	],
	volunteer: [
		{
			organization: "Pers Mahasiswa Dialektika",
			location: "Jatinangor",
			period: "2023 – 2026",
			description:
				"Pemimpin Redaksi (2025): memimpin 24 reporter, menerbitkan 140 liputan, dan menumbuhkan pembaca situs menjadi 45.000 per bulan.",
		},
		{
			organization: "Radio Kampus Gelombang 107",
			location: "Jatinangor",
			period: "2022 – 2024",
			description:
				"Penyiar dan produser gelar wicara mingguan tentang kehidupan mahasiswa: 52 episode dan 9.000 kali diputar sebagai podcast.",
		},
	],
	skills: [
		{
			name: "Kehumasan",
			keywords: ["Siaran pers", "Pemantauan media", "Dukungan acara"],
		},
		{
			name: "Konten",
			keywords: ["Copywriting", "Video pendek", "Perencanaan media sosial"],
		},
		{ name: "Perangkat", keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"] },
	],
	certifications: [
		{ title: "Google Digital Marketing & E-commerce Certificate", issuer: "Google", date: "2025" },
		{ title: "Content Marketing Certification", issuer: "HubSpot Academy", date: "2026" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Minang", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Baik (TOEFL ITP 590)", level: 4 },
	],
	interests: [{ name: "Podcast" }, { name: "Fotografi jalanan" }, { name: "Masakan Minang" }],
	titles: { volunteer: "Organisasi Kampus" },
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
