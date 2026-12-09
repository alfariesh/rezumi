import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Kuala Lumpur. */
export const summit: Persona = {
	name: "Dr. Ramesh Nair",
	headline: "Ketua Pegawai Kewangan · Tenaga & Barangan Pengguna",
	email: "ramesh.nair@example.com",
	phone: "+60 12-555 7012",
	location: "Kuala Lumpur",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/ramesh-nair-cfo",
			link: "https://example.com",
		},
	],
	summary:
		"**Ketua pegawai kewangan dengan 25 tahun pengalaman dalam syarikat tenaga dan barangan pengguna tersenarai.** Mengetuai penyenaraian pengeluar elektrik, membiayai semula hutang RM3.5 bilion dan menjimatkan kos lebih RM280 juta.",
	experience: [
		{
			company: "Janakuasa Selat Berhad",
			position: "Ketua Pegawai Kewangan (CFO)",
			location: "Kuala Lumpur",
			period: "01/2019 – Kini",
			bullets: [
				"Mengetuai IPO 2021 di Bursa Malaysia, RM1.1 bilion pada hujung atas julat harga.",
				"Membiayai semula hutang projek RM3.5 bilion: tempoh dilanjutkan ke 12 tahun, kos faedah turun 180 mata asas.",
				"Memperoleh pembiayaan saluran projek 1.4 GW (40% boleh baharu) melalui pinjaman hijau dan usaha sama.",
				"Bertanggungjawab ke atas kewangan, cukai, perbendaharaan dan perhubungan pelabur dengan 140 kakitangan.",
			],
		},
		{
			company: "Makanan Bendang Emas Berhad",
			position: "Ketua Bahagian Kewangan",
			location: "Shah Alam",
			period: "03/2013 – 12/2018",
			bullets: [
				"Program kos di sembilan kilang menjimatkan RM200 juta; margin EBITDA naik daripada 11% kepada 15%.",
				"Mengurangkan modal kerja RM280 juta dan menerbitkan sukuk korporat pertama bernilai RM500 juta.",
			],
		},
		{
			company: "Agro Dagang Pantai Barat",
			position: "Ketua Perbendaharaan Kumpulan",
			location: "Pulau Pinang",
			period: "07/2007 – 02/2013",
			bullets: [
				"Menubuhkan perbendaharaan pusat untuk 22 syarikat; melindung nilai RM1.2 bilion hasil eksport setahun.",
			],
		},
		{
			company: "Tetuan Hassan, Lee & Rakan",
			position: "Juruaudit hingga Penyelia Audit",
			location: "Kuala Lumpur",
			period: "09/2000 – 06/2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universiti Malaya",
			degree: "Doktor Falsafah (PhD)",
			area: "Kewangan",
			location: "Kuala Lumpur",
			period: "2005 – 2007",
		},
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Perakaunan",
			location: "Bangi",
			period: "1996 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Yayasan Jambatan Ilmu",
			location: "",
			period: "2016 – Kini",
			description: "Bendahari; 380 biasiswa diberikan.",
		},
		{
			organization: "Majlis CFO Peralihan Tenaga",
			location: "",
			period: "2020 – Kini",
			description: "Ahli lembaga penasihat.",
		},
	],
	certifications: [
		{
			title: "Akauntan Bertauliah, CA(M)",
			issuer: "Institut Akauntan Malaysia",
			date: "2004",
		},
		{
			title: "Certified Treasury Professional",
			issuer: "Institut Perbendaharaan Selat",
			date: "2009",
		},
	],
	languages: [
		{
			language: "Bahasa Malayalam",
			fluency: "Bahasa ibunda",
			level: 0,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Sangat fasih",
			level: 0,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 0,
		},
	],
	titles: {
		volunteer: "Lembaga & Kerja Amal",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
