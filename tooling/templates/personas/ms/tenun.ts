import type { Persona } from "../persona";

/** Tenun: a town planner in an invented town in Sarawak. */
export const tenun: Persona = {
	photo: "ms-tenun.webp",
	name: "Noraini Zulkifli",
	headline: "Perancang Bandar · Infrastruktur & Guna Tanah",
	email: "noraini.zulkifli@example.com",
	phone: "+60 13-555 8016",
	location: "Seri Lebam, Sarawak",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/noraini-zulkifli-plan",
			link: "https://example.com",
		},
	],
	summary:
		"**Perancang bandar, lapan tahun dalam kerajaan tempatan**, menghubungkan data geospatial dengan bajet infrastruktur.",
	experience: [
		{
			company: "Majlis Perbandaran Seri Lebam",
			position: "Ketua Unit Infrastruktur",
			location: "Seri Lebam",
			period: "04/2022 – Kini",
			bullets: [
				"Menyelaras bab infrastruktur Rancangan Tempatan 2040 bersama sembilan jabatan.",
				"Papan pemuka GIS untuk 1,850 projek jalan, saliran dan air, digunakan dalam mesyuarat bajet sejak 2023.",
				"Bahagian projek keutamaan yang dibiayai naik daripada 54% kepada 81% dalam dua bajet.",
			],
		},
		{
			company: "Majlis Perbandaran Seri Lebam",
			position: "Perancang Bandar",
			location: "Seri Lebam",
			period: "03/2018 – 03/2022",
			bullets: ["Mengendalikan bengkel penduduk di 12 kawasan dengan kira-kira 3,000 peserta setahun."],
		},
		{
			company: "Perunding Rangka Selang",
			position: "Perancang Muda",
			location: "Kuching",
			period: "09/2013 – 02/2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universiti Teknologi Malaysia",
			degree: "Sarjana Sains",
			area: "Perancangan Bandar dan Wilayah (separuh masa)",
			grade: "PNGK 3.86",
			location: "Johor Bahru",
			period: "2019 – 2021",
		},
		{
			school: "Universiti Teknologi MARA",
			degree: "Ijazah Sarjana Muda",
			area: "Perancangan Bandar dan Wilayah",
			grade: "PNGK 3.61",
			location: "Shah Alam",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{
			title: "Perancang Bandar Berdaftar",
			issuer: "Lembaga Perancang Bandar Malaysia",
			date: "2022",
		},
		{
			title: "Fasilitasi Penglibatan Awam",
			issuer: "Kolej Kerajaan Tempatan Borneo",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Pekerja Cemerlang",
			awarder: "Majlis Perbandaran Seri Lebam",
			date: "2024",
		},
		{
			title: "Tempat ke-2, Inovasi Sektor Awam",
			awarder: "Rangkaian Bandar Borneo",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Perancangan",
			keywords: ["Rancangan Tempatan", "Permit", "EIA"],
		},
		{
			name: "Geospatial",
			keywords: ["QGIS", "ArcGIS", "Pemetaan Guna Tanah"],
		},
		{
			name: "Data & Bajet",
			keywords: ["Excel", "Perancangan Modal", "Petunjuk Prestasi"],
		},
	],
	languages: [
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 0,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 0,
		},
		{
			language: "Bahasa Iban",
			fluency: "Baik",
			level: 0,
		},
	],
	titles: {
		certifications: "Latihan & Sijil",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
