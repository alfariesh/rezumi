import type { Persona } from "../persona";

/** Pilar: a credit risk manager at a regional bank in Alor Setar. */
export const pilar: Persona = {
	name: "Mohd Khairul Anuar Saad",
	headline: "Ketua Risiko Kredit · Bank Serantau & Pertanian",
	email: "khairul.anuar@example.com",
	phone: "+60 13-555 4026",
	location: "Alor Setar, Kedah",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/khairul-anuar-risiko",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus risiko kredit dengan empat belas tahun pengalaman dalam bank serantau dan koperasi.** Saya bertanggungjawab ke atas risiko buku pinjaman RM11 bilion, daripada kad skor dan had hingga laporan kepada lembaga dan Bank Negara. Matlamat saya: mengembangkan pembiayaan PKS dan pesawah sambil mengekalkan kemungkiran rendah.",
	experience: [
		{
			company: "Bank Bendang Utara",
			position: "Ketua Risiko Kredit",
			location: "Alor Setar",
			period: "06/2021 – Kini",
			bullets: [
				"Mengetuai 8 penganalisis untuk portfolio RM11 bilion di 46 cawangan.",
				"Nisbah pinjaman terjejas turun daripada 2.4% kepada 1.1% dalam tiga tahun dengan senarai amaran awal dan had lebih ketat.",
				"Membangunkan kad skor permohonan pertama untuk pembiayaan peribadi; keputusan dalam sehari, bukan lima.",
			],
		},
		{
			company: "Bank Dagang Pesisir",
			position: "Penganalisis Kredit Kanan, Perbankan Perniagaan",
			location: "Pulau Pinang",
			period: "03/2016 – 05/2021",
			bullets: [
				"Menilai lebih 600 permohonan pembiayaan bernilai RM2.3 bilion; 94% syor saya diluluskan jawatankuasa kredit.",
				"Menstruktur semula 180 pinjaman semasa pandemik; 86% kembali membayar mengikut jadual selepas setahun.",
			],
		},
		{
			company: "Koperasi Kredit Sawah Seberang",
			position: "Pegawai Perhubungan Perniagaan",
			location: "Sungai Petani",
			period: "08/2012 – 02/2016",
			bullets: ["Mengurus 350 pembiayaan kepada pesawah dan perniagaan kecil; tunggakan bawah 2% selama tiga tahun."],
		},
	],
	education: [
		{
			school: "Universiti Utara Malaysia",
			degree: "Sarjana Pentadbiran Perniagaan",
			area: "Pengurusan Risiko (separuh masa)",
			grade: "PNGK 3.80",
			location: "Sintok",
			period: "2022 – 2024",
		},
		{
			school: "Universiti Sains Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Pengurusan",
			grade: "PNGK 3.45",
			location: "Pulau Pinang",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "Certified Credit Professional",
			issuer: "Asian Institute of Chartered Bankers",
			date: "2022",
		},
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2020",
		},
		{
			title: "Analisis Kredit PKS",
			issuer: "Akademi Kewangan Jitra",
			date: "2017",
		},
		{
			title: "Model Risiko Kredit Basel III",
			issuer: "Institut Risiko Perbankan Selat",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Risiko Kredit",
			keywords: ["Kad Skor", "Pengurusan Had", "Ujian Tekanan", "MFRS 9"],
		},
		{
			name: "Peraturan",
			keywords: ["Garis Panduan BNM", "Basel III", "Akta Perkhidmatan Kewangan"],
		},
		{
			name: "Alatan",
			keywords: ["SQL", "Python", "SAS", "Excel"],
		},
	],
	languages: [
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Thai",
			fluency: "Baik",
			level: 3,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
