import type { Persona } from "../persona";

/** Selaras, the split header: a former management consultant leading product strategy at an SME lending fintech. */
export const selaras: Persona = {
	name: "Teuku Rizal Fahmi",
	headline: "Product Strategy Lead · Fintech & Pembiayaan UMKM",
	email: "teuku.fahmi@email.com",
	phone: "+62 811 5556 3018",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/teukurizalfahmi", link: "https://linkedin.com/in/teukurizalfahmi" },
	],
	summary:
		"**Product strategist dengan dua belas tahun pengalaman di konsultan manajemen dan fintech.** Saya mengukur pasar, menyusun business case dan menerjemahkannya menjadi roadmap dengan taruhan yang jelas, lalu mengawal eksekusinya hingga angka bergerak. Kini saya membentuk produk pembiayaan UMKM yang menyalurkan Rp 3,2 triliun per tahun.",
	experience: [
		{
			company: "Pundi Niaga",
			position: "Product Strategy Lead",
			location: "Jakarta",
			period: "Jun 2023 – Sekarang",
			bullets: [
				"Bertanggung jawab atas strategi pembiayaan invoice dan modal kerja; penyaluran tahunan naik dari Rp 900 miliar menjadi Rp 3,2 triliun.",
				"Membangun penetapan harga berbasis risiko bersama tim kredit; gagal bayar 90 hari turun dari 4,1% ke 2,6%, persetujuan naik 18%.",
			],
		},
		{
			company: "Sarana Strategy Group",
			position: "Engagement Manager",
			location: "Jakarta & Singapura",
			period: "Sep 2019 – May 2023",
			bullets: [
				"Memimpin 11 proyek untuk bank, asuransi dan dompet digital di Indonesia dan Malaysia dengan tim hingga 8 konsultan.",
				"Merancang cetak biru kredit digital untuk sebuah bank daerah; portofolio kredit UMKM-nya tumbuh 27% pada tahun pertama.",
			],
		},
		{
			company: "Sarana Strategy Group",
			position: "Business Analyst, lalu Consultant",
			location: "Jakarta",
			period: "Agu 2013 – Jun 2018",
			bullets: [
				"Menyusun model pasar dan program efisiensi untuk 15 klien perbankan, telekomunikasi dan ritel; salah satunya menghemat Rp 210 miliar per tahun.",
			],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "Master of Business Administration (MBA)",
			area: "Administrasi Bisnis",
			location: "Fontainebleau & Singapura",
			period: "2018 – 2019",
		},
		{
			school: "Universitas Syiah Kuala",
			degree: "Sarjana Ekonomi (S.E.)",
			area: "Manajemen",
			grade: "IPK 3,74",
			location: "Banda Aceh",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Strategi",
			keywords: ["Estimasi pasar", "Business case", "Penetapan harga", "OKR"],
		},
		{
			name: "Fintech & risiko",
			keywords: ["Risiko kredit", "Unit economics", "Regulasi OJK"],
		},
		{ name: "Perangkat", keywords: ["SQL", "Excel", "Tableau", "Jira"] },
	],
	certifications: [
		{ title: "Financial Risk Manager (FRM)", issuer: "GARP", date: "2021" },
		{ title: "Professional Scrum Product Owner I", issuer: "Scrum.org", date: "2023" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 5 },
		{ language: "Bahasa Aceh", fluency: "Bahasa ibu", level: 5 },
	],
	columns: { skills: 3, certifications: 2, languages: 3 },
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
