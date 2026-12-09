import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Shah Alam. */
export const wibawa: Persona = {
	photo: "ms-wibawa.webp",
	name: "Hafiz Roslan",
	headline: "Akauntan Kanan · Kewangan & Cukai",
	email: "hafiz.roslan@example.com",
	phone: "+60 19-555 3015",
	location: "Shah Alam",
	details: [
		{
			icon: "",
			label: "Tarikh lahir",
			text: "14 Mei 1993",
		},
		{
			icon: "",
			label: "Warganegara",
			text: "Malaysia",
		},
		{
			icon: "",
			label: "Tempoh notis",
			text: "1 bulan",
		},
		{
			icon: "",
			label: "Lesen memandu",
			text: "D",
		},
	],
	summary:
		"**Akauntan, sembilan tahun dalam audit dan kewangan syarikat**; mahir SAP dan AutoCount, kini menyasarkan perkhidmatan awam.",
	experience: [
		{
			company: "Keluli Anggerik Sdn. Bhd.",
			position: "Akauntan Kanan",
			location: "Shah Alam",
			period: "01/2023 – Kini",
			bullets: [
				"Penutupan bulanan tiga bahagian; tempoh dipendekkan daripada 12 kepada 6 hari bekerja.",
				"Menyediakan penyata SST dan potongan cukai bulanan tepat masa, dua tahun tanpa lewat.",
			],
		},
		{
			company: "Keluli Anggerik Sdn. Bhd.",
			position: "Eksekutif Akaun",
			location: "Shah Alam",
			period: "08/2020 – 12/2022",
			bullets: ["Menyelaraskan 14 akaun bank dan pemiutang setiap bulan; menyelesaikan baki lama RM720,000."],
		},
		{
			company: "Tetuan Rahim, Wong & Rakan",
			position: "Juruaudit",
			location: "Klang",
			period: "09/2017 – 07/2020",
			bullets: ["Audit penyata kewangan tahunan untuk lebih 20 pelanggan dalam pembuatan, pemborongan dan koperasi."],
		},
	],
	education: [
		{
			school: "Universiti Teknologi MARA",
			degree: "Ijazah Sarjana Muda",
			area: "Perakaunan (Kepujian)",
			grade: "PNGK 3.52",
			location: "Shah Alam",
			period: "2013 – 2017",
		},
	],
	volunteer: [
		{
			organization: "Persatuan Celik Wang Komuniti",
			location: "",
			period: "2019 – Kini",
			description: "Jurulatih sukarela bajet isi rumah dan simpan kira; lebih 300 peserta dalam 25 kursus.",
		},
	],
	certifications: [
		{
			title: "Akauntan Bertauliah, CA(M)",
			issuer: "Institut Akauntan Malaysia",
			date: "2022",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Kewangan",
			issuer: "Kolej Latihan Kewangan Meru",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Perakaunan",
			keywords: ["Penutupan Bulanan", "MFRS", "Penyesuaian"],
		},
		{
			name: "Cukai",
			keywords: ["SST", "PCB", "Cukai Pendapatan Syarikat"],
		},
		{
			name: "Alatan",
			keywords: ["SAP S/4HANA", "AutoCount", "Excel", "Power BI"],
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
			fluency: "Baik",
			level: 0,
		},
		{
			language: "Bahasa Arab",
			fluency: "Asas",
			level: 0,
		},
	],
	titles: {
		volunteer: "Kerja Sukarela",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
