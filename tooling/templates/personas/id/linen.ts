import type { Persona } from "../persona";

/** Linen: an architect and part-time lecturer at a small studio in Yogyakarta. */
export const linen: Persona = {
	name: "Galih Pramudya",
	headline: "Arsitek & Dosen · Desain Berkelanjutan",
	email: "galih.pramudya@email.com",
	phone: "+62 813 5552 4071",
	location: "Yogyakarta, Indonesia",
	website: { url: "https://galihpramudya.studio", label: "galihpramudya.studio" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/galihpramudya", link: "https://linkedin.com/in/galihpramudya" },
	],
	summary:
		"**Arsitek berlisensi dengan pengalaman sepuluh tahun** di bidang hunian, sekolah, dan bangunan publik kecil di Pulau Jawa. Saya merancang untuk iklim tropis lebih dulu: bayangan dalam, ventilasi silang, dan material lokal, diuji dengan simulasi cahaya dan energi sebelum gambar dibawa ke lapangan. Saya juga mengajar studio perancangan.",
	experience: [
		{
			company: "Studio Ruang Nalar",
			position: "Senior Architect & Associate",
			location: "Yogyakarta",
			period: "Sep 2020 – Sekarang",
			bullets: [
				"Memimpin tim enam orang di 14 proyek (21.500 m²), dari brief hingga serah terima.",
				"Menurunkan energi pendinginan rata-rata 32% lewat peneduh dan ventilasi silang.",
				"Memindahkan studio ke Revit; revisi gambar per proyek turun dari 9 menjadi 4.",
			],
		},
		{
			company: "Universitas Bentala Yogyakarta",
			position: "Dosen Tidak Tetap, Program Studi Arsitektur",
			location: "Yogyakarta",
			period: "Feb 2021 – Sekarang",
			bullets: [
				"Mengajar Studio Perancangan 5 dan Fisika Bangunan bagi 70 mahasiswa per semester; nilai evaluasi pengajaran 4,7 dari 5.",
				"Membimbing 18 tugas akhir, tiga di antaranya finalis kompetisi mahasiswa nasional.",
			],
		},
		{
			company: "Karsa Lima Arsitek",
			position: "Arsitek",
			location: "Jakarta",
			period: "Agu 2014 – Jul 2018",
			bullets: [
				"Merancang dan menyusun dokumen tiga menara hunian menengah seluas total 38.000 m² bersama tim berisi 12 orang.",
				"Mengawasi pembangunan hotel 64 kamar di Bogor; 210 pertanyaan lapangan dijawab masing-masing dalam 48 jam.",
			],
		},
	],
	projects: [
		{
			name: "SMK Tumbuh Vocational Campus, Bantul",
			period: "2024",
			description: "Sekolah 600 siswa seluas 3.800 m²; kelas tanpa AC, menargetkan GREENSHIP Gold.",
		},
		{
			name: "Rumah Baca Kali Code",
			period: "2022",
			description: "Perpustakaan warga 260 m² dari bambu dan bata bekas; biaya Rp1,1 miliar.",
		},
		{
			name: "Omah Lereng Residence, Sleman",
			period: "2021",
			description: "Rumah panggung 420 m² di lereng; listrik 40% lebih hemat dari rumah lama pemiliknya.",
		},
	],
	education: [
		{
			school: "Delft University of Technology",
			degree: "Master of Science",
			area: "Architecture, Urbanism and Building Sciences",
			grade: "Cum laude",
			location: "Delft, Belanda",
			period: "2018 – 2020",
		},
		{
			school: "Universitas Gadjah Mada",
			degree: "Sarjana Arsitektur",
			area: "Arsitektur",
			grade: "IPK 3,68",
			location: "Yogyakarta",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Perangkat lunak",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Metode",
			keywords: ["Desain pasif", "Simulasi pencahayaan", "Koordinasi BIM", "Pengawasan lapangan"],
		},
	],
	certifications: [
		{ title: "Lisensi Arsitek IAI", issuer: "Ikatan Arsitek Indonesia", date: "2017" },
		{ title: "GREENSHIP Associate", issuer: "Green Building Council Indonesia", date: "2021" },
		{ title: "Autodesk Certified Professional: Revit", issuer: "Autodesk", date: "2022" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Jawa", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	awards: [
		{
			title: "Pemenang, Kategori Bangunan Publik",
			awarder: "Penghargaan Arsitektur Hijau Jogja",
			date: "2023",
		},
		{
			title: "Nominasi, Young Architect Prize",
			awarder: "Forum Arsitek Muda Nusantara",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
