import type { Persona } from "../persona";

/** Cobalt, the executive formal page: the head of tax compliance at a state-owned energy company. */
export const cobalt: Persona = {
	name: "Yohana Latuheru",
	headline: "Kepala Kepatuhan Pajak · Audit & Tata Kelola Pajak",
	email: "yohana.latuheru@email.com",
	phone: "+62 812 5558 2741",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/yohanalatuheru", link: "https://linkedin.com/in/yohanalatuheru" },
	],
	summary:
		"**Profesional perpajakan dengan 14 tahun pengalaman di audit dan kepatuhan pajak** untuk grup energi dan sumber daya alam, kini memimpin kepatuhan pajak di BUMN energi dengan pendapatan Rp 96 triliun per tahun. Saya menjaga kepatuhan 23 anak perusahaan, menghadapi pemeriksaan dengan data yang kuat, dan memberi direksi gambaran risiko pajak yang jelas.",
	experience: [
		{
			company: "PT Arkana Energi (Persero)",
			position: "Kepala Divisi Kepatuhan Pajak",
			location: "Jakarta",
			period: "Jan 2021 – Sekarang",
			bullets: [
				"Memimpin tim 16 orang untuk PPh Badan, PPN dan PPh potong pungut di induk dan 23 anak perusahaan; tanpa keterlambatan pelaporan selama empat tahun.",
				"Menangani 9 pemeriksaan dan 4 keberatan pajak; nilai koreksi berhasil ditekan Rp 1,4 triliun atau 71% dari koreksi awal.",
			],
		},
		{
			company: "PT Arkana Energi (Persero)",
			position: "Auditor Pajak Senior, Satuan Pengawasan Intern",
			location: "Jakarta",
			period: "Mar 2017 – Des 2020",
			bullets: [
				"Mengaudit posisi pajak 15 anak perusahaan setiap tahun; memulihkan kelebihan bayar PPN Rp 230 miliar lewat permohonan restitusi.",
				"Menyusun pedoman audit pajak grup yang menjadi standar Satuan Pengawasan Intern sejak 2019.",
			],
		},
		{
			company: "Wangsa Prasaja Tax Consulting",
			position: "Konsultan Pajak, lalu Konsultan Senior",
			location: "Jakarta",
			period: "Agu 2012 – Feb 2017",
			bullets: [
				"Menangani kepatuhan dan pendampingan pemeriksaan untuk 25 klien pertambangan, jasa migas dan perkebunan.",
			],
		},
	],
	education: [
		{
			school: "Universitas Trisakti",
			degree: "Magister Akuntansi (M.Ak.)",
			area: "Perpajakan",
			grade: "IPK 3,86",
			location: "Jakarta",
			period: "2015 – 2017",
		},
		{
			school: "Universitas Pattimura",
			degree: "Sarjana Ekonomi (S.E.)",
			area: "Akuntansi",
			grade: "IPK 3,71",
			location: "Ambon",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Sertifikat Konsultan Pajak Tingkat C",
			issuer: "PPSKP",
			date: "2016",
		},
		{ title: "Chartered Accountant (CA)", issuer: "Ikatan Akuntan Indonesia", date: "2018" },
		{ title: "Certified Internal Auditor (CIA)", issuer: "The Institute of Internal Auditors", date: "2019" },
		{
			title: "Advanced Diploma in International Taxation (ADIT)",
			issuer: "Chartered Institute of Taxation",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Perpajakan",
			keywords: ["PPh Badan", "PPN", "Transfer pricing", "Pemeriksaan & keberatan"],
		},
		{
			name: "Tata kelola",
			keywords: ["Manajemen risiko pajak", "COSO", "Pelaporan direksi"],
		},
		{ name: "Sistem", keywords: ["SAP S/4HANA", "Coretax", "IDEA", "Power BI"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
		{ language: "Bahasa Melayu Ambon", fluency: "Bahasa ibu", level: 5 },
	],
	columns: { certifications: 2, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
