import type { Persona } from "../persona";

/** Summit, the executive page: the chief financial officer of a listed energy group. */
export const summit: Persona = {
	name: "Hendra Siregar",
	headline: "Chief Financial Officer · Energi & Barang Konsumen",
	email: "hendra.siregar@email.com",
	phone: "+62 811 5557 4062",
	location: "Jakarta, Indonesia",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/hendrasiregar", link: "https://linkedin.com/in/hendrasiregar" },
	],
	summary:
		"**Chief financial officer dengan 25 tahun pengalaman di perusahaan energi dan konsumer tercatat.** Membawa produsen listrik melantai di bursa, merefinansiasi utang USD 1,1 miliar dan memimpin efisiensi yang menghemat lebih dari Rp1 triliun. Membangun tim keuangan yang dipercaya dewan.",
	experience: [
		{
			company: "PT Rimba Daya Energi Tbk",
			position: "Chief Financial Officer & Direktur",
			location: "Jakarta",
			period: "Jan 2019 – Sekarang",
			bullets: [
				"Memimpin IPO di Bursa Efek Indonesia pada 2021 yang menghimpun Rp3,4 triliun di batas atas rentang harga.",
				"Merefinansiasi utang proyek USD 1,1 miliar; tenor diperpanjang ke 12 tahun dan biaya bunga turun 180 bps.",
				"Menyusun rencana pendanaan pembangkit 1,4 GW (40% terbarukan) lewat pinjaman hijau dan usaha patungan.",
				"Memimpin fungsi keuangan, pajak, treasury dan hubungan investor, berisi 140 orang di lima anak perusahaan.",
			],
		},
		{
			company: "PT Sinar Pangan Lestari Tbk",
			position: "Direktur Keuangan",
			location: "Jakarta",
			period: "Mar 2013 – Des 2018",
			bullets: [
				"Memimpin efisiensi di sembilan pabrik yang menghemat Rp640 miliar; margin EBITDA naik dari 11% ke 15%.",
				"Melepas modal kerja Rp850 miliar dan menerbitkan obligasi pertama grup senilai Rp1,5 triliun.",
			],
		},
		{
			company: "Mahoni Agro Group",
			position: "Group Treasurer",
			location: "Jakarta & Singapura",
			period: "Jul 2007 – Feb 2013",
			bullets: ["Membangun treasury terpusat untuk 22 entitas; melakukan hedging atas ekspor USD 400 juta per tahun."],
		},
		{
			company: "KAP Wibowo, Hartanto & Rekan",
			position: "Auditor hingga Audit Manager",
			location: "Jakarta",
			period: "Sep 2000 – Jun 2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Melbourne Business School, University of Melbourne",
			degree: "Master of Business Administration",
			area: "Keuangan & Strategi",
			location: "Melbourne, Australia",
			period: "2005 – 2007",
		},
		{
			school: "Universitas Sumatera Utara",
			degree: "Sarjana Ekonomi",
			area: "Akuntansi",
			location: "Medan",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Yayasan Beasiswa Toba Cerdas",
			location: "",
			period: "2016 – Sekarang",
			description: "Bendahara pengurus; 380 beasiswa tersalurkan.",
		},
		{
			organization: "Forum CFO Nusantara",
			location: "",
			period: "2020 – Sekarang",
			description: "Dewan penasihat bidang transisi energi.",
		},
	],
	certifications: [
		{ title: "Certified Practising Accountant (CPA)", issuer: "CPA Australia", date: "2008" },
		{
			title: "Chartered Accountant (CA)",
			issuer: "Ikatan Akuntan Indonesia",
			date: "2014",
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 0 },
		{ language: "Bahasa Batak Toba", fluency: "Bahasa ibu", level: 0 },
	],
	titles: { volunteer: "Peran Dewan & Penasihat" },
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
	columns: { volunteer: 2, certifications: 2, languages: 3 },
};
