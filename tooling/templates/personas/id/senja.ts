import type { Persona } from "../persona";

/** Senja: a creative director and photographer at an independent agency in Bandung. */
export const senja: Persona = {
	photo: "senja.jpg",
	name: "Bayu Saputra",
	headline: "Creative Director & Fotografer",
	email: "bayu.saputra@email.com",
	phone: "+62 857 5557 1462",
	location: "Bandung, Indonesia",
	website: { url: "https://bayusaputra.photo", label: "bayusaputra.photo" },
	details: [
		{ icon: "instagram", text: "@bayu.saputra.studio", link: "https://instagram.com/bayu.saputra.studio" },
		{ icon: "behance-02", text: "behance.net/bayusaputra", link: "https://behance.net/bayusaputra" },
	],
	summary:
		"**Creative director dan fotografer yang masih memotret sendiri kampanyenya.** Selama delapan tahun saya membangun merek untuk roastery kopi, rumah batik, dan label outdoor di Jawa Barat, dari moodboard pertama hingga retouch terakhir. Saya menyukai tim kecil, cahaya yang jujur, dan ide yang sama kuatnya di baliho maupun layar ponsel.",
	experience: [
		{
			company: "Rimbun Kreatif",
			position: "Creative Director",
			location: "Bandung",
			period: "Mar 2023 – Sekarang",
			bullets: [
				"Memimpin 12 desainer, copywriter, dan fotografer untuk 20 klien retainer.",
				"Memenangkan 21 dari 36 pitch dalam dua tahun; pendapatan agensi tumbuh 64%.",
				"Membangun studio foto dan video internal; biaya produksi turun 35%.",
			],
		},
		{
			company: "Rimbun Kreatif",
			position: "Art Director",
			location: "Bandung",
			period: "Jan 2020 – Feb 2023",
			bullets: [
				"Mengarahkan visual 45 kampanye untuk merek kuliner, fesyen, dan pariwisata di media cetak, sosial, dan video, dari konsep hingga suntingan akhir.",
				"Me-rebrand sembilan usaha lokal; rata-rata engagement naik 2,4 kali.",
			],
		},
		{
			company: "Studio Garis Tepi",
			position: "Junior Graphic Designer",
			location: "Bandung",
			period: "Jul 2018 – Des 2019",
			bullets: ["Mendesain kemasan 30 produk; satu lini kini dijual di 1.400 minimarket."],
		},
		{
			company: "Bayu Saputra Photo",
			position: "Fotografer Komersial & Editorial",
			location: "Bandung",
			period: "2017 – Sekarang",
			bullets: [
				"Memotret produk, kuliner, dan potret untuk 60+ klien; 14 sampul majalah.",
				"Melisensikan 900 foto stok; mengajar kelas cahaya bulanan (15 peserta).",
			],
		},
	],
	projects: [
		{
			name: "Kopi Tanah Tinggi · “Dari Lereng”",
			period: "2025",
			description:
				"Kampanye yang dipotret di tiga kebun di Pangalengan; 12 juta tayangan video dan penjualan daring naik 40% dalam satu kuartal.",
		},
		{
			name: "Rebranding Batik Lembayung",
			period: "2024",
			description:
				"Identitas baru, lookbook, dan grafis toko untuk rumah batik berusia 40 tahun; koleksi pertama habis dalam sembilan hari.",
		},
		{
			name: "Pameran tunggal “Kota Setelah Hujan”",
			period: "2022",
			description: "28 foto malam Bandung, dipamerkan sebulan di Ruang Seni Dago; 3.100 pengunjung.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Sarjana Desain (S.Ds.)",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,52",
			location: "Bandung",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Kreatif",
			keywords: ["Creative direction", "Identitas merek", "Art direction", "Storyboard"],
		},
		{
			name: "Fotografi",
			keywords: ["Produk", "Editorial", "Potret", "Tata cahaya"],
		},
		{
			name: "Tools",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Emas, Identitas Merek",
			awarder: "Anugerah Desain Kreatif Nusantara",
			date: "2024",
		},
		{ title: "Juara, Kategori Street", awarder: "Lensa Muda Photo Award", date: "2021" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Sunda", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	interests: [{ name: "Fotografi film" }, { name: "Mendaki gunung" }, { name: "Piringan hitam" }],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
