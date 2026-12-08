import type { Persona } from "../persona";

/** Sterling, the classic finance page: a vice president in corporate finance at an investment bank. */
export const sterling: Persona = {
	name: "Arief Wicaksono",
	headline: "Vice President · Corporate Finance",
	email: "arief.wicaksono@email.com",
	phone: "+62 811 5553 2709",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/ariefwicaksono", link: "https://linkedin.com/in/ariefwicaksono" },
	],
	summary:
		"**Bankir corporate finance dengan dua belas tahun pengalaman di M&A dan pasar modal** untuk klien infrastruktur, energi dan konsumer. Telah mengeksekusi 19 transaksi senilai USD 4,1 miliar, dari akuisisi hingga rights issue dan obligasi hijau.",
	experience: [
		{
			company: "Selaras Capital Indonesia",
			position: "Vice President, Corporate Finance",
			location: "Jakarta",
			period: "Apr 2021 – Sekarang",
			bullets: [
				"Memimpin eksekusi akuisisi lintas negara senilai USD 520 juta atas produsen semen untuk sebuah konglomerasi regional, dari valuasi hingga penandatanganan dalam tujuh bulan.",
				"Turut memimpin rights issue senilai Rp2,8 triliun untuk operator jalan tol tercatat, dengan kelebihan permintaan 1,6 kali.",
				"Menstrukturkan obligasi hijau pertama bank senilai USD 300 juta untuk pengembang panas bumi, dengan harga 35 bps di bawah panduan awal dan permintaan 2,3 kali.",
				"Membina tim berisi empat associate dan analis; menyusun templat model transaksi yang kini dipakai seluruh tim coverage.",
			],
		},
		{
			company: "Selaras Capital Indonesia",
			position: "Associate, Mergers & Acquisitions",
			location: "Jakarta",
			period: "Jan 2018 – Mar 2021",
			bullets: [
				"Mengeksekusi sembilan mandat jual dan beli senilai USD 1,6 miliar, terutama di sektor kesehatan, logistik dan pangan.",
				"Mengelola data room due diligence dan proses lelang dengan hingga 30 calon pembeli.",
				"Menyusun model valuasi dan merger untuk lebih dari 40 pitch; enam di antaranya menjadi mandat.",
			],
		},
		{
			company: "Wiratama Advisory",
			position: "Analyst, Transaction Services",
			location: "Jakarta",
			period: "Agu 2012 – Jul 2016",
			bullets: [
				"Menyusun laporan due diligence keuangan dan valuasi untuk 25 transaksi; naik menjadi senior analyst dalam dua tahun.",
			],
		},
	],
	education: [
		{
			school: "National University of Singapore",
			degree: "Master of Business Administration",
			area: "Keuangan",
			grade: "Dean's List",
			location: "Singapore",
			period: "2016 – 2017",
		},
		{
			school: "Universitas Indonesia",
			degree: "Sarjana Ekonomi",
			area: "Akuntansi",
			grade: "IPK 3,68, cum laude",
			location: "Depok",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{ title: "CFA Charterholder", issuer: "CFA Institute", date: "2019" },
		{
			title: "Izin Wakil Penjamin Emisi Efek (WPEE)",
			issuer: "Otoritas Jasa Keuangan",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transaksi",
			keywords: ["M&A", "Pasar modal ekuitas", "Pembiayaan utang"],
		},
		{
			name: "Analisis",
			keywords: ["Pemodelan keuangan", "DCF & LBO", "Valuasi"],
		},
		{ name: "Perangkat", keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"] },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 0 },
	],
	interests: [{ name: "Lari maraton" }, { name: "Catur" }, { name: "Mentor mahasiswa keuangan" }],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
	columns: { certifications: 2, skills: 3, languages: 3, interests: 3 },
};
