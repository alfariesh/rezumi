import type { Persona } from "../persona";

/** Graphite, the charcoal right sidebar: an engineering manager and former backend engineer at a payments company. */
export const graphite: Persona = {
	name: "Gilang Permana",
	headline: "Engineering Manager · Payments Infrastructure",
	email: "gilang.permana@email.com",
	phone: "+62 811 5558 6903",
	location: "Jakarta, Indonesia",
	website: { url: "https://gilangpermana.dev", label: "gilangpermana.dev" },
	profiles: [
		{ network: "GitHub", username: "gilangpermana", url: "https://github.com/gilangpermana" },
		{ network: "LinkedIn", username: "gilangpermana", url: "https://linkedin.com/in/gilangpermana" },
	],
	summary:
		"**Engineering manager dan mantan backend engineer dengan sebelas tahun pengalaman di fintech**, kini memimpin tim di balik payment gateway yang menyelesaikan transaksi Rp18 triliun per bulan. Fokus saya adalah uang yang berpindah dengan benar sejak percobaan pertama: API idempoten, on-call yang manusiawi, dan audit yang lolos tanpa drama. Saya masih meninjau desain dan menulis kode saat tim membutuhkan.",
	experience: [
		{
			company: "Bayarloka",
			position: "Engineering Manager, Payments Core",
			location: "Jakarta",
			period: "Feb 2023 – Sekarang",
			bullets: [
				"Memimpin 18 engineer di tiga squad card acquiring, QRIS, dan settlement merchant; merekrut 8 orang dan mempromosikan 3.",
				"Menaikkan ketersediaan API pembayaran dari 99,90% menjadi 99,98% dan memangkas menit insiden bulanan 70%.",
				"Membawa 40 layanan lolos sertifikasi PCI DSS 4.0 tanpa temuan mayor.",
			],
		},
		{
			company: "Bayarloka",
			position: "Senior Backend Engineer",
			location: "Jakarta",
			period: "Mar 2020 – Jan 2023",
			bullets: [
				"Merancang ledger double-entry dengan Go dan PostgreSQL untuk 2 juta transaksi per hari; rekonsiliasi turun dari tiga hari menjadi empat jam.",
				"Memindahkan job batch settlement ke Kafka streams; merchant kini menerima dana di hari yang sama, bukan T+2.",
			],
		},
		{
			company: "Sembada Finance",
			position: "Backend Engineer",
			location: "Jakarta",
			period: "Agu 2015 – Feb 2020",
			bullets: [
				"Membangun API pencairan dan pembayaran pinjaman dengan Java untuk 600.000 peminjam.",
				"Menambahkan mesin aturan fraud yang memblokir pengajuan mencurigakan senilai Rp12 miliar pada tahun pertamanya.",
			],
		},
	],
	education: [
		{
			school: "Telkom University",
			degree: "Sarjana Teknik (S.T.)",
			area: "Informatika",
			grade: "IPK 3,55",
			location: "Bandung",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Backend", keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Redis"] },
		{
			name: "Pembayaran",
			keywords: ["Ledger & rekonsiliasi", "ISO 8583", "QRIS", "PCI DSS"],
		},
		{ name: "Platform", keywords: ["Kubernetes", "AWS", "Terraform", "Grafana"] },
		{
			name: "Kepemimpinan",
			keywords: ["Rekrutmen", "Manajemen insiden", "Coaching 1:1", "OKR"],
		},
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", date: "2022" },
		{ title: "PCI Professional (PCIP)", issuer: "PCI Security Standards Council", date: "2023" },
		{
			title: "Program Kepemimpinan Engineering",
			issuer: "Akademi Engineering Pradipta",
			date: "2024",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Sunda", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["profiles", "skills", "certifications", "languages"],
	},
};
