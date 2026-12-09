import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Kuala Lumpur. */
export const cobalt: Persona = {
	name: "Shanti Krishnan",
	headline: "Ketua Cukai · Audit Cukai & Pematuhan",
	email: "shanti.krishnan@example.com",
	phone: "+60 12-555 7033",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/shanti-krishnan-tax",
			link: "https://example.com",
		},
	],
	summary:
		"**Penasihat cukai dengan 14 tahun pengalaman dalam audit cukai dan pematuhan** untuk kumpulan tenaga dan sumber, kini ketua cukai kumpulan tenaga dengan hasil RM31 bilion. Saya memastikan penyata yang bersih untuk 23 syarikat dan pandangan jelas lembaga pengarah terhadap risiko cukai.",
	experience: [
		{
			company: "Kumpulan Tenaga Lembayung Berhad",
			position: "Ketua Cukai",
			location: "Kuala Lumpur",
			period: "01/2021 – Kini",
			bullets: [
				"Mengetuai 16 kakitangan untuk cukai pendapatan, SST dan cukai pegangan; empat tahun tanpa penyata lewat.",
				"Mengendalikan 9 audit cukai dan 4 rayuan; tuntutan tambahan berkurang RM450 juta (71%).",
			],
		},
		{
			company: "Kumpulan Tenaga Lembayung Berhad",
			position: "Juruaudit Cukai Kanan, Audit Dalaman",
			location: "Kuala Lumpur",
			period: "03/2017 – 12/2020",
			bullets: [
				"Menyemak kedudukan cukai 15 syarikat setahun; menuntut semula RM72 juta cukai input.",
				"Menulis manual audit cukai kumpulan, standard audit dalaman sejak 2019.",
			],
		},
		{
			company: "Perunding Cukai Sentosa Jaya",
			position: "Pembantu Cukai, kemudian Perunding Cukai",
			location: "Ipoh",
			period: "08/2012 – 02/2017",
			bullets: ["Mengurus 25 pelanggan dalam perlombongan, kejuruteraan dan perhutanan untuk penyata dan audit."],
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Sarjana",
			area: "Percukaian",
			grade: "PNGK 3.80",
			location: "Kuala Lumpur",
			period: "2015 – 2017",
		},
		{
			school: "Universiti Utara Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Perakaunan (Kepujian)",
			grade: "PNGK 3.66",
			location: "Sintok",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Ejen Cukai Berlesen",
			issuer: "Kementerian Kewangan Malaysia",
			date: "2016",
		},
		{
			title: "Ahli Bersekutu",
			issuer: "Chartered Tax Institute of Malaysia",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Pegawai Pematuhan Cukai",
			issuer: "Institut Risiko Cukai Selat",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Cukai",
			keywords: ["Cukai Pendapatan", "SST", "Harga Pindahan", "Rayuan"],
		},
		{
			name: "Tadbir Urus",
			keywords: ["Kerangka Risiko Cukai", "COSO", "Laporan Lembaga"],
		},
		{
			name: "Sistem",
			keywords: ["SAP S/4HANA", "IDEA", "Power BI", "MyTax"],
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
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
