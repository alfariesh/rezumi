import type { Persona } from "../persona";

/** Selaras: a product strategist at an SME lender in Kuala Lumpur. */
export const selaras: Persona = {
	name: "Vincent Goh",
	headline: "Ketua Strategi Produk · Fintech & Pembiayaan PKS",
	email: "vincent.goh@example.com",
	phone: "+60 12-555 3130",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/vincent-goh-strategi",
			link: "https://example.com",
		},
	],
	summary:
		"**Strategis produk dengan dua belas tahun pengalaman dalam perundingan pengurusan dan fintech.** Saya menilai pasaran, mengira kes perniagaan dan menjadikannya pelan hala tuju dengan pertaruhan yang jelas. Kini saya membentuk produk pembiayaan yang menyalurkan RM1 bilion setahun kepada perniagaan kecil.",
	experience: [
		{
			company: "Jambatan Kredit",
			position: "Ketua Strategi Produk",
			location: "Kuala Lumpur",
			period: "06/2023 – Kini",
			bullets: [
				"Strategi pemfaktoran invois dan pembiayaan modal kerja; volum tahunan naik daripada RM280 juta kepada RM1 bilion.",
				"Memperkenalkan harga berasaskan risiko; kemungkiran 90 hari turun daripada 4.1% kepada 2.6%, 18% lebih banyak kelulusan.",
			],
		},
		{
			company: "Perunding Strategi Tiga Muara",
			position: "Pengurus Projek",
			location: "Kuala Lumpur & Singapura",
			period: "09/2019 – 05/2023",
			bullets: [
				"Mengetuai sebelas projek untuk bank, syarikat insurans dan penyedia pembayaran dengan sehingga 8 perunding.",
				"Membangunkan konsep pembiayaan digital untuk bank serantau; pembiayaan PKS tumbuh 27% pada tahun pertama.",
			],
		},
		{
			company: "Perunding Strategi Tiga Muara",
			position: "Penganalisis, kemudian Perunding",
			location: "Kuala Lumpur",
			period: "08/2013 – 06/2018",
			bullets: ["Model pasaran dan program kos untuk 15 syarikat; satu menjimatkan RM65 juta setahun."],
		},
	],
	education: [
		{
			school: "INSEAD",
			degree: "Sarjana Pentadbiran Perniagaan",
			area: "Pengurusan Am",
			location: "Fontainebleau & Singapura",
			period: "2018 – 2019",
		},
		{
			school: "Universiti Malaya",
			degree: "Ijazah Sarjana Muda",
			area: "Ekonomi",
			grade: "PNGK 3.78",
			location: "Kuala Lumpur",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Strategi",
			keywords: ["Analisis Pasaran", "Kes Perniagaan", "Penetapan Harga", "OKR"],
		},
		{
			name: "Fintech & Risiko",
			keywords: ["Risiko Kredit", "Ekonomi Unit", "Peraturan BNM"],
		},
		{
			name: "Alatan",
			keywords: ["SQL", "Excel", "Tableau", "Jira"],
		},
	],
	certifications: [
		{
			title: "Financial Risk Manager (FRM)",
			issuer: "GARP",
			date: "2021",
		},
		{
			title: "Professional Scrum Product Owner I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	languages: [
		{
			language: "Bahasa Mandarin",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Sangat fasih",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
