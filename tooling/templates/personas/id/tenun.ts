import type { Persona } from "../persona";

/** Tenun, the ruled formal grid: a civil-service development planner at a city planning agency. */
export const tenun: Persona = {
	photo: "tenun.jpg",
	name: "Rahma Aulia Fitri, S.T., M.T.",
	headline: "Perencana Ahli Muda · Infrastruktur & Kewilayahan",
	email: "rahma.fitri@email.com",
	phone: "+62 812 5550 7730",
	location: "Kota Arunika, Jawa Barat",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/rahmafitri", link: "https://linkedin.com/in/rahmafitri" }],
	summary:
		"**Perencana ASN dengan delapan tahun pengalaman di pemerintah daerah**, menyusun RPJMD, RKPD dan anggaran infrastruktur untuk kota berpenduduk 1,4 juta jiwa. Terbiasa menautkan data spasial dengan keputusan anggaran.",
	experience: [
		{
			company: "Badan Perencanaan Kota Arunika",
			position: "Perencana Ahli Muda",
			location: "Kota Arunika",
			period: "Apr 2022 – Sekarang",
			bullets: [
				"Mengoordinasikan penyusunan bab infrastruktur RPJMD 2025–2029 bersama 9 perangkat daerah.",
				"Membangun dasbor GIS berisi 1.850 usulan jalan, drainase dan air bersih; dipakai dalam pembahasan anggaran.",
				"Menaikkan porsi usulan prioritas yang terdanai dalam RKPD dari 54% menjadi 81% dalam dua siklus.",
			],
		},
		{
			company: "Badan Perencanaan Kota Arunika",
			position: "Perencana Ahli Pertama",
			location: "Kota Arunika",
			period: "Mar 2018 – Mar 2022",
			bullets: ["Memfasilitasi musrenbang di 12 kecamatan dengan sekitar 3.000 peserta warga per tahun."],
		},
		{
			company: "PT Tata Ruang Mandala",
			position: "Junior Planner",
			location: "Bandung",
			period: "Sep 2013 – Feb 2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Magister Teknik (M.T.)",
			area: "Perencanaan Wilayah dan Kota",
			grade: "IPK 3,81",
			location: "Bandung",
			period: "2019 – 2021",
			description: "Tugas belajar. Tesis: Penentuan prioritas spasial investasi drainase di kawasan rawan banjir.",
		},
		{
			school: "Universitas Brawijaya",
			degree: "Sarjana Teknik (S.T.)",
			area: "Perencanaan Wilayah dan Kota",
			grade: "IPK 3,64",
			location: "Malang",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{
			title: "Diklat Fungsional Perencana Tingkat Muda",
			issuer: "Pusat Pembinaan Perencana Daerah",
			date: "2022",
		},
		{
			title: "Pelatihan Dasar CPNS",
			issuer: "Badan Pengembangan SDM Kota Arunika",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Perencana Teladan Kota Arunika",
			awarder: "Pemerintah Kota Arunika",
			date: "2024",
		},
		{
			title: "Juara II Inovasi Pelayanan Publik",
			awarder: "Provinsi Jawa Barat",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Perencanaan",
			keywords: ["RPJMD", "RKPD", "Renstra", "Indikator kinerja"],
		},
		{
			name: "Analisis spasial",
			keywords: ["QGIS", "ArcGIS", "Pemetaan guna lahan"],
		},
		{ name: "Data & anggaran", keywords: ["Excel", "SIPD", "Estimasi biaya"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{
			language: "Bahasa Inggris",
			fluency: "Profesional (TOEFL 560)",
			level: 0,
		},
		{ language: "Bahasa Sunda", fluency: "Percakapan", level: 0 },
	],
	titles: { certifications: "Diklat & Sertifikasi" },
	columns: { certifications: 2, awards: 2, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
