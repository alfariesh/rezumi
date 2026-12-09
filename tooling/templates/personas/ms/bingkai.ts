import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local government finance in Putrajaya. */
export const bingkai: Persona = {
	name: "Dr. Halimah Sa'adiah Osman",
	headline: "Felo Penyelidik · Kewangan Kerajaan Tempatan",
	email: "halimah.osman@example.com",
	phone: "+60 19-555 8027",
	location: "Putrajaya",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/halimah-osman-policy",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5552-7461",
			link: "https://example.com",
		},
	],
	summary:
		"**Saintis politik dengan sebelas tahun penyelidikan tentang kewangan kerajaan tempatan, program geran dan perkhidmatan awam di luar bandar.** Saya mereka kajian lapangan, menyampaikan dapatan kepada kementerian dan pihak berkuasa tempatan, serta mengajar analisis dasar.",
	experience: [
		{
			company: "Institut Kajian Dasar Setempat",
			position: "Felo Penyelidik",
			location: "Putrajaya",
			period: "03/2021 – Kini",
			bullets: [
				"Mengetuai program kewangan tempatan: 6 penyelidik, RM5 juta dana luar, 11 kajian sejak 2021.",
				"Meninjau 1,200 kampung tentang penggunaan geran pembangunan; dapatan dirujuk dalam formula geran negeri pada 2024.",
			],
		},
		{
			company: "Kolej Tadbir Urus Seri Kenari",
			position: "Pensyarah Sambilan, Pentadbiran Awam",
			location: "Bangi",
			period: "02/2022 – Kini",
			bullets: ["Analisis dasar dan kaedah penyelidikan untuk 90 pelajar setiap semester; menyelia 14 tesis."],
		},
		{
			company: "Projek Suara Kampung",
			position: "Penolong Penyelidik",
			location: "Kota Bharu",
			period: "07/2015 – 07/2019",
			bullets: ["Tinjauan isi rumah di 60 kampung di Kelantan dan Terengganu; melatih 40 enumerator."],
		},
	],
	education: [
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Doktor Falsafah (PhD)",
			area: "Sains Politik dan Pentadbiran Awam",
			location: "Bangi",
			period: "2017 – 2021",
		},
		{
			school: "Universiti Malaya",
			degree: "Sarjana Sastera",
			area: "Sains Politik",
			grade: "PNGK 3.88",
			location: "Kuala Lumpur",
			period: "2012 – 2015",
		},
	],
	publications: [
		{
			title: "Siapa yang mendapat geran kampung? Dapatan daripada 1,200 kampung",
			publisher: "Jurnal Kewangan Tempatan 8(2)",
			date: "2025",
			description: "Bersama M. Ismail dan P. Ramasamy",
		},
		{
			title: "Peruntukan berasaskan prestasi dan kualiti perkhidmatan awam",
			publisher: "Kajian Dasar Negeri 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Geran Penyelidikan, RM750,000",
			awarder: "Dana Penyelidikan Komuniti Sejahtera",
			date: "2023",
		},
		{
			title: "Kertas Terbaik, Dasar Tempatan",
			awarder: "Kongres Bandar dan Desa",
			date: "2024",
		},
	],
	languages: [
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Sangat fasih",
			level: 5,
		},
		{
			language: "Bahasa Arab",
			fluency: "Baik",
			level: 4,
		},
	],
	titles: {
		awards: "Anugerah & Geran",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
