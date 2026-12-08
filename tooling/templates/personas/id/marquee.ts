import type { Persona } from "../persona";

/** Marquee: a creative producer of music videos, short films and brand campaigns in Jakarta. */
export const marquee: Persona = {
	name: "Rendra Sitompul",
	headline: "Produser Kreatif · Film & Konten Merek",
	email: "rendra.sitompul@email.com",
	phone: "+62 878 5552 6094",
	location: "Jakarta, Indonesia",
	website: { url: "https://rendrasitompul.film", label: "rendrasitompul.film" },
	profiles: [
		{ network: "Instagram", username: "rendra.sitompul", url: "https://instagram.com/rendra.sitompul" },
		{ network: "YouTube", username: "@rendrasitompul", url: "https://youtube.com/@rendrasitompul" },
		{ network: "LinkedIn", username: "rendrasitompul", url: "https://linkedin.com/in/rendrasitompul" },
	],
	summary:
		"**Produser kreatif yang membawa ide dari treatment ke layar tepat waktu dan sesuai anggaran.** Sebelas tahun memproduksi video musik, film pendek, dan kampanye merek: lebih dari 90 produksi dengan anggaran hingga Rp4,5 miliar. Saya menyusun kru, mencari lokasi, dan menjaga sutradara, klien, serta label rekaman tetap sejalan.",
	experience: [
		{
			company: "Kelana Rupa Pictures",
			position: "Senior Creative Producer",
			location: "Jakarta",
			period: "Feb 2022 – Sekarang",
			bullets: [
				"Memproduksi 25 kampanye merek dan video musik per tahun untuk klien telekomunikasi, FMCG, dan label rekaman, dengan anggaran Rp300 juta hingga Rp4,5 miliar.",
				"96% proyek selesai sesuai atau di bawah anggaran; margin rata-rata naik dari 18% menjadi 27%.",
				"Membangun daftar 140 kru lepas di enam kota; praproduksi menjadi seminggu lebih cepat.",
			],
		},
		{
			company: "Ruang Gerak Films",
			position: "Produser",
			location: "Jakarta",
			period: "Mar 2018 – Jan 2022",
			bullets: [
				"Memproduksi 38 video musik untuk musisi indie dan label besar; 11 di antaranya tembus 10 juta tayangan.",
				"Menjalankan slate film pendek pertama perusahaan: tiga film, dua terpilih di festival internasional.",
			],
		},
		{
			company: "Rangkai Komunika",
			position: "Koordinator Produksi",
			location: "Jakarta",
			period: "Jul 2015 – Feb 2018",
			bullets: [
				"Mengoordinasi lebih dari 60 syuting iklan TV, dari perizinan dan casting hingga jadwal pascaproduksi.",
			],
		},
	],
	projects: [
		{
			name: "Film pendek “Pulang ke Danau”",
			period: "2025",
			description:
				"Produser drama berdurasi 19 menit yang diambil di Danau Toba; diputar di 14 festival dan meraih dua penghargaan.",
		},
		{
			name: "Kampanye “Suara Kampung”",
			period: "2024",
			description:
				"Kampanye bergaya dokumenter di enam kota untuk operator seluler; 28 juta tayangan dan brand recall naik 19 poin.",
		},
	],
	education: [
		{
			school: "Institut Kesenian Jakarta",
			degree: "Sarjana Seni (S.Sn.)",
			area: "Film dan Televisi (Peminatan Produksi)",
			grade: "IPK 3,48",
			location: "Jakarta",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Produksi",
			keywords: ["Penganggaran", "Penjadwalan", "Rekrutmen kru", "Survei lokasi"],
		},
		{
			name: "Kreatif",
			keywords: ["Penulisan treatment", "Casting", "Pitching"],
		},
		{ name: "Perangkat", keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"] },
	],
	awards: [
		{ title: "Film Pendek Terbaik", awarder: "Festival Sinema Danau", date: "2025" },
		{ title: "Perak, Film Craft", awarder: "Pekan Iklan Indonesia", date: "2024" },
		{ title: "Video Musik Terbaik", awarder: "Anugerah Musik Layar", date: "2021" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
		{ language: "Bahasa Batak Toba", fluency: "Percakapan", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
