import type { Persona } from "../persona";

/** Awan, the soft rounded panel: a social media and community specialist at a lifestyle brand in Yogyakarta. */
export const awan: Persona = {
	name: "Putri Ayuningtyas",
	headline: "Social Media & Community Specialist",
	email: "putri.ayuningtyas@email.com",
	phone: "+62 878 5553 9152",
	location: "Yogyakarta, Indonesia",
	details: [
		{ icon: "instagram", text: "@putri.ayuning", link: "https://instagram.com/putri.ayuning" },
		{ icon: "linkedin-02", text: "linkedin.com/in/putriayuningtyas", link: "https://linkedin.com/in/putriayuningtyas" },
	],
	summary:
		"**Social media dan community specialist dengan tiga tahun pengalaman menumbuhkan merek gaya hidup di Yogyakarta.** Saya merencanakan konten yang disimpan dan dibagikan orang, mengelola komunitas di baliknya, dari grup WhatsApp hingga temu rutin bulanan, dan membaca angka untuk melihat apa yang berhasil. Di Laku Lampah, saya menumbuhkan komunitas berisi 38.000 anggota yang kini menyumbang seperempat penjualan daring.",
	experience: [
		{
			company: "Laku Lampah",
			position: "Social Media & Community Specialist",
			location: "Yogyakarta",
			period: "Feb 2025 – Sekarang",
			bullets: [
				"Mengelola Instagram, TikTok, dan komunitas merek sandal dan tas lokal; pengikut tumbuh dari 64.000 menjadi 210.000 dalam 18 bulan.",
				"Merintis Lampah Club, kini berisi 38.000 anggota yang membeli ulang 2,4 kali lebih sering dari pelanggan lain.",
				"Bekerja sama dengan 120 kreator mikro per tahun dengan anggaran tetap Rp300 juta; biaya per penjualan turun 41%.",
			],
		},
		{
			company: "Griya Tenang Hospitality",
			position: "Social Media Officer",
			location: "Yogyakarta",
			period: "Sep 2023 – Jan 2025",
			bullets: [
				"Mengelola konten empat hotel butik; pemesanan langsung dari Instagram naik dari 6% menjadi 15%.",
				"Memangkas rata-rata waktu balas pesan tamu dari tiga jam menjadi 20 menit.",
			],
		},
		{
			company: "Ronda Media",
			position: "Content Intern",
			location: "Yogyakarta",
			period: "Feb 2023 – Jul 2023",
			bullets: ["Menulis dan menyunting 90 video pendek tentang kuliner lokal; satu seri menembus 2 juta tayangan."],
		},
	],
	education: [
		{
			school: "Universitas Atma Jaya Yogyakarta",
			degree: "Sarjana Ilmu Komunikasi (S.I.Kom.)",
			area: "Ilmu Komunikasi, Hubungan Masyarakat",
			grade: "IPK 3,61",
			location: "Yogyakarta",
			period: "2019 – 2023",
		},
	],
	projects: [
		{
			name: "Jalan santai “Pelan-pelan, Jogja”",
			period: "2025 – Sekarang",
			description:
				"Jalan kaki keliling kota bersama pemandu lokal setiap bulan untuk anggota Lampah Club; diikuti 1.600 peserta dalam 14 kali jalan.",
		},
		{
			name: "Kampanye foto #LangkahLokal",
			period: "2025",
			description:
				"Tantangan foto pelanggan yang mengumpulkan 4.300 unggahan; karya terbaik menjadi katalog akhir tahun.",
		},
	],
	skills: [
		{
			name: "Media sosial",
			keywords: ["Perencanaan konten", "Video pendek", "Copywriting"],
		},
		{
			name: "Komunitas",
			keywords: ["Membangun komunitas", "Acara", "Kerja sama kreator"],
		},
		{
			name: "Analitik",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	interests: [{ name: "Fotografi analog" }, { name: "Membatik" }],
	certifications: [
		{ title: "Meta Certified Community Manager", issuer: "Meta", date: "2024" },
		{ title: "Google Digital Marketing & E-commerce Certificate", issuer: "Google", date: "2023" },
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
