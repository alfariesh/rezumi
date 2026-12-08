import type { Persona } from "../persona";

/** Horizon: the head of data analytics at an e-commerce marketplace in Jakarta. */
export const horizon: Persona = {
	photo: "horizon.jpg",
	name: "Raka Mahendra",
	headline: "Head of Data Analytics · E-commerce",
	email: "raka.mahendra@email.com",
	phone: "+62 811 5553 2690",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/rakamahendra", link: "https://linkedin.com/in/rakamahendra" },
		{ icon: "github", text: "github.com/rakamahendra", link: "https://github.com/rakamahendra" },
	],
	summary:
		"**Pemimpin analitik berpengalaman dua belas tahun di perbankan, logistik, dan e-commerce.** Saya membangun tim yang menjawab pertanyaan di balik pendapatan: promo mana yang untung, ke mana arah permintaan, dan berapa nilai sebuah perubahan. Kini saya memimpin analitik marketplace berisi 9 juta pembeli bulanan.",
	experience: [
		{
			company: "Seranta",
			position: "Head of Data Analytics",
			location: "Jakarta",
			period: "Apr 2022 – Sekarang",
			bullets: [
				"Memimpin tim 24 analis dan analytics engineer, dari semula 9 orang.",
				"Membangun lapisan metrik bersama di dbt dan BigQuery yang dipakai 1.800 orang per minggu; menekan biaya kueri 46%.",
				"Meluncurkan platform eksperimen dengan 220 uji per tahun, yang menyumbang tambahan GMV Rp310 miliar pada 2025.",
			],
		},
		{
			company: "Seranta",
			position: "Analytics Lead, Marketplace",
			location: "Jakarta",
			period: "Jan 2020 – Mar 2022",
			bullets: [
				"Merilis prakiraan permintaan per seller; kasus stok habis turun 23%.",
				"Merancang model ROI promosi untuk alokasi voucher Rp90 miliar per kuartal.",
			],
		},
		{
			company: "Jalur Kirim",
			position: "Senior Data Analyst",
			location: "Jakarta",
			period: "Jun 2016 – Des 2019",
			bullets: [
				"Membangun model waktu kirim untuk 140 hub; paket terlambat turun 18%.",
				"Mengotomatiskan 35 laporan mingguan; tim wilayah hemat 60 jam per minggu.",
			],
		},
		{
			company: "Bank Cakrawala Nusantara",
			position: "Data Analyst, Credit Risk",
			location: "Jakarta",
			period: "Agu 2013 – Mei 2016",
			bullets: [
				"Membangun scorecard peringatan dini untuk 1,2 juta kartu kredit; tunggakan 30 hari turun 0,8 poin persentase.",
			],
		},
	],
	projects: [
		{
			name: "Alokasi voucher cerdas",
			period: "2024",
			description:
				"Model uplift yang mengarahkan voucher ke pembeli yang tidak akan berbelanja tanpa promo; GMV sama dengan biaya promo 28% lebih hemat.",
		},
		{
			name: "Analytics Academy",
			period: "2023 – 2025",
			description:
				"Kursus internal SQL dan dasbor; 420 staf produk, pemasaran, dan operasional lulus sertifikasi analisis mandiri.",
		},
	],
	education: [
		{
			school: "IPB University",
			degree: "Sarjana Statistika (S.Stat.)",
			area: "Statistika",
			grade: "IPK 3,64",
			location: "Bogor",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Analitik",
			keywords: ["Eksperimen", "Inferensi kausal", "Prakiraan", "Segmentasi"],
		},
		{
			name: "Data science",
			keywords: ["Model uplift", "Deret waktu", "Credit scoring"],
		},
		{
			name: "Kepemimpinan",
			keywords: ["Rekrutmen", "OKR", "Coaching", "Manajemen pemangku kepentingan"],
		},
		{ name: "Tools", keywords: ["SQL", "Python", "dbt", "BigQuery", "Airflow", "Looker", "Tableau"] },
	],
	certifications: [
		{ title: "Google Cloud Professional Data Engineer", issuer: "Google Cloud", date: "2021" },
		{ title: "dbt Analytics Engineering Certification", issuer: "dbt Labs", date: "2023" },
		{
			title: "Kepemimpinan Berbasis Data",
			issuer: "Akademi Manajemen Nusantara",
			date: "2024",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
