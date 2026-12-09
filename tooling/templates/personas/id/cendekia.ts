import type { Persona } from "../persona";

/** Cendekia, the academic CV: a marine ecologist who lectures and runs a coral reef lab. */
export const cendekia: Persona = {
	name: "Dr. Sekar Ayu Pratiwi",
	headline: "Lektor Kepala · Ekologi Laut",
	email: "sekar.pratiwi@email.com",
	phone: "+62 813 5550 4271",
	location: "Makassar, Indonesia",
	details: [{ icon: "id-card", text: "ORCID 0000-0002-5550-1847", link: "https://orcid.org/0000-0002-5550-1847" }],
	summary:
		"**Ekolog laut yang meneliti ketahanan terumbu karang pesisir terhadap panas dan sedimen.** Dua belas tahun kerja lapangan di Kepulauan Spermonde, 40+ mahasiswa bimbingan dan pemantauan terumbu bersama nelayan.",
	experience: [
		{
			company: "Universitas Hasanuddin",
			position: "Lektor Kepala, Departemen Ilmu Kelautan",
			location: "Makassar",
			period: "2023 – Sekarang",
			bullets: [
				"Mengepalai Lab Ekologi Terumbu Karang: 14 mahasiswa S2/S3 di 22 stasiun survei.",
				"Mengampu Ekologi Terumbu bagi 160 mahasiswa/tahun; membimbing 40 skripsi.",
			],
		},
		{
			company: "Universitas Hasanuddin",
			position: "Lektor",
			location: "Makassar",
			period: "2014 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "James Cook University",
			degree: "Doktor (Ph.D.)",
			area: "Biologi Kelautan",
			location: "Townsville, Australia",
			period: "2016 – 2020",
			description: "Disertasi: Toleransi termal karang pesisir di bawah sedimentasi kronis.",
		},
		{
			school: "IPB University",
			degree: "Magister Sains (M.Si.)",
			area: "Ilmu Kelautan",
			grade: "IPK 3,86",
			location: "Bogor",
			period: "2011 – 2013",
			description: "Tesis: Rekrutmen karang keras pada terumbu buatan di Kepulauan Seribu.",
		},
		{
			school: "Universitas Hasanuddin",
			degree: "Sarjana Kelautan (S.Kel.)",
			area: "Ilmu Kelautan",
			grade: "IPK 3,71",
			location: "Makassar",
			period: "2006 – 2010",
			description: "Skripsi: Komunitas ikan karang di sekitar Pulau Barrang Lompo.",
		},
	],
	publications: [
		{
			title: "Sediment load predicts bleaching severity on inshore Spermonde reefs",
			publisher: "Journal of Tropical Reef Science 14(2)",
			date: "2025",
			description: "Bersama R. Hakim, D. Lestari dan J. Morgan",
		},
		{
			title: "Community-run photo transects for low-cost reef monitoring",
			publisher: "Coastal Ecosystems Review 9",
			date: "2024",
		},
		{
			title: "Thermal tolerance of Porites lutea across a turbidity gradient",
			publisher: "Indo-Pacific Marine Ecology 31(4)",
			date: "2022",
		},
		{
			title: "Reef fish recovery after the 2020 heatwave in Southeast Sulawesi",
			publisher: "Jurnal Ilmu Kelautan Wallacea 7(1)",
			date: "2022",
			description: "Bersama R. Hakim (penulis utama) dan B. Siregar",
		},
		{
			title: "Turbid refuges: inshore corals under chronic sedimentation",
			publisher: "Journal of Tropical Reef Science 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Ketahanan Terumbu di Sulawesi yang Menghangat (PI)",
			awarder: "Dana Riset Kelautan Nusantara · Rp 1,2 miliar",
			date: "2023 – 2026",
		},
		{
			title: "Nelayan sebagai Pemantau Terumbu (PI)",
			awarder: "Yayasan Sains Pesisir · Rp 450 juta",
			date: "2021 – 2023",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{ language: "Bahasa Inggris", fluency: "Fasih (IELTS 8,0)", level: 0 },
	],
	titles: { awards: "Hibah Penelitian" },
	columns: { languages: 2 },
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
