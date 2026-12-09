import type { Persona } from "../persona";

/** Horizon: the head of analytics at a marketplace in Kuala Lumpur. */
export const horizon: Persona = {
	photo: "ms-horizon.webp",
	name: "Tan Wei Jian",
	headline: "Ketua Analitik Data · E-Dagang",
	email: "weijian.tan@example.com",
	phone: "+60 12-555 3120",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/tan-wei-jian-data",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/tan-wei-jian-data",
			link: "https://example.com",
		},
	],
	summary:
		"**Ketua analitik dengan dua belas tahun pengalaman dalam perbankan, logistik dan e-dagang.** Saya membina pasukan yang menjawab soalan hasil: promosi mana yang berbaloi, ke mana permintaan bergerak dan apa kesan sebenar sesuatu perubahan. Kini untuk pasaran dalam talian dengan 9 juta pembeli sebulan.",
	experience: [
		{
			company: "Kedairaya",
			position: "Ketua Analitik Data",
			location: "Kuala Lumpur",
			period: "04/2022 – Kini",
			bullets: [
				"Mengetuai 24 penganalisis dan jurutera analitik; pasukan dibina daripada sembilan orang sejak 2022.",
				"Metrik seragam dengan dbt dan BigQuery untuk 1,800 pengguna seminggu; kos pertanyaan turun 46%.",
				"Melancarkan platform eksperimen dengan 220 ujian setahun; RM95 juta hasil tambahan pada 2025.",
			],
		},
		{
			company: "Kedairaya",
			position: "Ketua Pasukan Analitik, Pasaran",
			location: "Kuala Lumpur",
			period: "01/2020 – 03/2022",
			bullets: [
				"Memperkenalkan ramalan jualan bagi setiap peniaga; kehabisan stok berkurang 23%.",
				"Membina model ROI promosi yang mengawal RM27 juta setiap suku tahun.",
			],
		},
		{
			company: "Kotak Laju Logistik",
			position: "Penganalisis Data Kanan",
			location: "Shah Alam",
			period: "06/2016 – 12/2019",
			bullets: [
				"Model masa penghantaran untuk 140 hab; bungkusan lewat berkurang 18%.",
				"Mengautomasikan 35 laporan mingguan dan menjimatkan 60 jam kerja seminggu.",
			],
		},
		{
			company: "Bank Teratai Berhad",
			position: "Penganalisis Data, Risiko Kredit",
			location: "Kuala Lumpur",
			period: "08/2013 – 05/2016",
			bullets: ["Membina model amaran awal untuk 1.2 juta kad kredit; tunggakan bayaran turun 0.8 mata peratusan."],
		},
	],
	projects: [
		{
			name: "Baucar Bersasar",
			period: "2024",
			description:
				"Model uplift untuk pembeli yang tidak membeli tanpa baucar; hasil sama dengan 28% kurang bajet promosi.",
		},
		{
			name: "Akademi Analitik",
			period: "2023 – 2025",
			description: "Kursus dalaman SQL dan papan pemuka; 420 kakitangan dilatih.",
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Ijazah Sarjana Muda",
			area: "Ekonomi, pengkhususan Statistik",
			grade: "PNGK 3.66",
			location: "Kuala Lumpur",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analitik",
			keywords: ["Eksperimen", "Analisis Sebab Akibat", "Ramalan", "Segmentasi"],
		},
		{
			name: "Sains Data",
			keywords: ["Model Uplift", "Siri Masa", "Skor Kredit"],
		},
		{
			name: "Kepimpinan",
			keywords: ["Pengambilan", "OKR", "Bimbingan", "Pihak Berkepentingan"],
		},
		{
			name: "Alatan",
			keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"],
		},
	],
	certifications: [
		{
			title: "Google Cloud Professional Data Engineer",
			issuer: "Google Cloud",
			date: "2021",
		},
		{
			title: "dbt Analytics Engineering Certification",
			issuer: "dbt Labs",
			date: "2023",
		},
		{
			title: "Kepimpinan Berasaskan Data",
			issuer: "Akademi Pengurusan Tasik Biru",
			date: "2024",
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
			fluency: "Fasih",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
