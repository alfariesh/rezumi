import type { Persona } from "../persona";

/** Linen: an architect and lecturer in George Town. */
export const linen: Persona = {
	name: "Ar. Teoh Wei Ming",
	headline: "Arkitek & Pensyarah · Bangunan Lestari",
	email: "weiming.teoh@example.com",
	phone: "+60 12-555 8019",
	location: "George Town, Pulau Pinang",
	website: {
		url: "https://example.com",
		label: "teohweiming.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/teoh-wei-ming-arkitek",
			link: "https://example.com",
		},
	],
	summary:
		"**Arkitek berdaftar dengan sepuluh tahun amalan** dalam perumahan, sekolah dan bangunan awam kecil. Saya mereka bentuk untuk iklim dahulu: pengudaraan silang, bumbung yang meneduh dan bahan tempatan, diuji dengan model cahaya siang dan tenaga. Saya juga mengajar studio reka bentuk di kolej.",
	experience: [
		{
			company: "Arkitek Bumbung Lima",
			position: "Ketua Projek dan Associate",
			location: "George Town",
			period: "09/2020 – Kini",
			bullets: [
				"Mengetuai pasukan enam orang dalam 14 projek seluas 21,500 m², daripada reka bentuk hingga serahan.",
				"Penggunaan tenaga penyejukan turun purata 32%.",
				"Memindahkan firma ke Revit; empat semakan lukisan setiap projek, bukan sembilan.",
			],
		},
		{
			company: "Kolej Seni Bina Seberang",
			position: "Pensyarah Sambilan, Seni Bina",
			location: "Pulau Pinang",
			period: "02/2021 – Kini",
			bullets: [
				"Studio reka bentuk dan sains bangunan untuk 70 pelajar setiap semester, penilaian pengajaran 4.7/5.",
				"Menyelia 18 projek tahun akhir; tiga ke peringkat akhir pertandingan kebangsaan.",
			],
		},
		{
			company: "Arkitek Lima Pintu",
			position: "Arkitek",
			location: "Kuala Lumpur",
			period: "08/2014 – 07/2018",
			bullets: [
				"Merancang tiga bangunan kediaman seluas 38,000 m² dalam pasukan 12 orang.",
				"Penyeliaan tapak hotel 64 bilik di Melaka.",
			],
		},
	],
	projects: [
		{
			name: "Kampus Vokasional Tanjung Kerisik",
			period: "2024",
			description: "3,800 m² untuk 600 pelajar; pengudaraan semula jadi, sasaran GBI Emas.",
		},
		{
			name: "Perpustakaan Tepi Parit",
			period: "2022",
			description: "Perpustakaan kejiranan 260 m² daripada kayu cengal dan bata kitar semula untuk RM2.4 juta.",
		},
		{
			name: "Rumah di Lereng, Cameron Highlands",
			period: "2021",
			description: "420 m² di atas tiang; 40% kurang elektrik grid berbanding rumah lama.",
		},
	],
	education: [
		{
			school: "Technische Universiteit Delft",
			degree: "Sarjana Sains",
			area: "Seni Bina dan Teknologi Bangunan",
			grade: "cum laude",
			location: "Delft, Belanda",
			period: "2018 – 2020",
		},
		{
			school: "Universiti Sains Malaysia",
			degree: "Ijazah Sarjana Muda Sains",
			area: "Seni Bina",
			grade: "PNGK 3.71",
			location: "Pulau Pinang",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Perisian",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Kaedah",
			keywords: ["Reka Bentuk Pasif Tropika", "Simulasi Cahaya Siang", "Koordinasi BIM", "Pentadbiran Kontrak"],
		},
	],
	certifications: [
		{
			title: "Arkitek Berdaftar",
			issuer: "Lembaga Arkitek Malaysia",
			date: "2017",
		},
		{
			title: "Certified Passive House Designer",
			issuer: "Passive House Institute",
			date: "2021",
		},
		{
			title: "Autodesk Certified Professional: Revit",
			issuer: "Autodesk",
			date: "2022",
		},
	],
	languages: [
		{
			language: "Bahasa Hokkien",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	awards: [
		{
			title: "Pemenang, Bangunan Awam",
			awarder: "Anugerah Bangunan Hijau Utara",
			date: "2023",
		},
		{
			title: "Senarai Pendek, Arkitek Muda",
			awarder: "Forum Seni Bina Selat",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
