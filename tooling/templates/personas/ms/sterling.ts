import type { Persona } from "../persona";

/** Sterling: a corporate finance director in Kuala Lumpur. */
export const sterling: Persona = {
	name: "Faris Hakimi Rosli",
	headline: "Pengarah · Kewangan Korporat",
	email: "faris.hakimirosli@example.com",
	phone: "+60 12-555 9143",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/faris-hakimi-cf",
			link: "https://example.com",
		},
	],
	summary:
		"**Penasihat kewangan korporat dengan 12 tahun pengalaman dalam M&A dan pasaran modal** untuk syarikat infrastruktur, tenaga dan barangan pengguna di ASEAN. Menyelesaikan 19 urus niaga bernilai RM12.6 bilion.",
	experience: [
		{
			company: "Bukit Seraya Capital",
			position: "Pengarah, Kewangan Korporat",
			location: "Kuala Lumpur",
			period: "04/2021 – Kini",
			bullets: [
				"Mengetuai pengambilalihan pengeluar simen bernilai RM1.6 bilion oleh kumpulan pembinaan Thailand, tujuh bulan hingga perjanjian ditandatangani.",
				"Menguruskan terbitan hak RM560 juta bagi syarikat utiliti tersenarai, dilanggan 1.6 kali.",
				"Menstruktur sukuk hijau pertama firma: RM900 juta untuk pemaju solar berskala besar.",
				"Mengetuai empat associate dan penganalisis; membina templat model untuk seluruh pasukan.",
			],
		},
		{
			company: "Bukit Seraya Capital",
			position: "Associate, Penggabungan & Pengambilalihan",
			location: "Kuala Lumpur",
			period: "01/2018 – 03/2021",
			bullets: [
				"Melaksanakan sembilan mandat jual beli bernilai RM5 bilion, terutamanya kesihatan, logistik dan makanan.",
				"Mengurus bilik data dan proses bidaan dengan sehingga 30 pihak berminat.",
				"Membina model penilaian untuk lebih 40 pitch; enam menjadi mandat.",
			],
		},
		{
			company: "Rantau Teguh Advisory",
			position: "Penganalisis, Khidmat Transaksi",
			location: "Kuala Lumpur",
			period: "08/2012 – 07/2016",
			bullets: ["Menyediakan usaha wajar kewangan dan laporan penilaian untuk 25 urus niaga."],
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Sarjana",
			area: "Kewangan",
			grade: "PNGK 3.85",
			location: "Kuala Lumpur",
			period: "2016 – 2017",
		},
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Pentadbiran Perniagaan",
			grade: "PNGK 3.62",
			location: "Bangi",
			period: "2009 – 2012",
		},
	],
	certifications: [
		{
			title: "CFA Charterholder",
			issuer: "CFA Institute",
			date: "2019",
		},
		{
			title: "Certified Valuation Analyst",
			issuer: "Institut Penilaian Perniagaan Lestari",
			date: "2018",
		},
	],
	skills: [
		{
			name: "Transaksi",
			keywords: ["M&A", "Ekuiti", "Pembiayaan Hutang", "Sukuk"],
		},
		{
			name: "Analisis",
			keywords: ["Model Kewangan", "DCF & LBO", "Penilaian"],
		},
		{
			name: "Alatan",
			keywords: ["Excel", "PowerPoint", "Bloomberg", "Capital IQ"],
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
			fluency: "Sangat fasih",
			level: 0,
		},
		{
			language: "Bahasa Arab",
			fluency: "Baik",
			level: 0,
		},
	],
	interests: [
		{
			name: "Maraton",
		},
		{
			name: "Catur",
		},
		{
			name: "Bimbingan pelajar",
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
		interests: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages", "interests"],
	},
};
