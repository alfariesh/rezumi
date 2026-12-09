import type { Persona } from "../persona";

/** Graphite: an engineering manager for payments in Kuala Lumpur. */
export const graphite: Persona = {
	name: "Arjun Pillai",
	headline: "Pengurus Kejuruteraan · Infrastruktur Pembayaran",
	email: "arjun.pillai@example.com",
	phone: "+60 12-555 3116",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "arjunpillai.example",
	},
	profiles: [
		{
			network: "GitHub",
			username: "arjun-pillai-pay",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "arjun-pillai-pay",
			url: "https://example.com",
		},
	],
	summary:
		"**Pengurus kejuruteraan dan bekas jurutera backend dengan sebelas tahun pengalaman fintech**, kini bertanggungjawab ke atas gerbang pembayaran dengan nilai RM5.5 bilion sebulan. Wang mesti sampai dengan betul pada kali pertama: API idempoten, giliran tugas yang adil dan audit tanpa drama.",
	experience: [
		{
			company: "Talian Sen",
			position: "Pengurus Kejuruteraan, Teras Pembayaran",
			location: "Kuala Lumpur",
			period: "02/2023 – Kini",
			bullets: [
				"18 jurutera dalam tiga pasukan untuk bayaran kad, DuitNow dan pembayaran peniaga; lapan diambil, tiga dinaikkan pangkat.",
				"Ketersediaan API naik daripada 99.90% kepada 99.98% dan minit gangguan turun 70%.",
				"Membawa 40 servis melalui PCI DSS 4.0 tanpa penemuan besar.",
			],
		},
		{
			company: "Talian Sen",
			position: "Jurutera Backend Kanan",
			location: "Kuala Lumpur",
			period: "03/2020 – 01/2023",
			bullets: [
				"Lejar catatan bergu dalam Go dan PostgreSQL untuk 2 juta transaksi sehari; penyelarasan dalam empat jam, bukan tiga hari.",
				"Memindahkan penyelesaian ke Kafka; peniaga menerima wang pada hari yang sama.",
			],
		},
		{
			company: "Pinjaman Batu Kapur",
			position: "Jurutera Backend",
			location: "Ipoh",
			period: "08/2015 – 02/2020",
			bullets: [
				"API pengeluaran dan pembayaran balik dalam Java untuk 600,000 peminjam.",
				"Menambah peraturan antipenipuan; menghalang permohonan mencurigakan bernilai RM9.6 juta pada tahun pertama.",
			],
		},
	],
	education: [
		{
			school: "Universiti Teknologi PETRONAS",
			degree: "Ijazah Sarjana Muda",
			area: "Kejuruteraan Komputer",
			grade: "PNGK 3.62",
			location: "Seri Iskandar",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Backend",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"],
		},
		{
			name: "Pembayaran",
			keywords: ["Lejar & Penyelarasan", "ISO 20022", "DuitNow", "PCI DSS"],
		},
		{
			name: "Platform",
			keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"],
		},
		{
			name: "Kepimpinan",
			keywords: ["Pengambilan", "Pengurusan Insiden", "Bimbingan", "OKR"],
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "PCI Professional (PCIP)",
			issuer: "PCI Security Standards Council",
			date: "2023",
		},
		{
			title: "Kepimpinan Kejuruteraan Perisian",
			issuer: "Kolej Teknologi Bukit Jalil",
			date: "2024",
		},
	],
	languages: [
		{
			language: "Bahasa Tamil",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
