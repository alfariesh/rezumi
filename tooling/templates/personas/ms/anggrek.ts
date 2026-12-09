import type { Persona } from "../persona";

/** Anggrek: a hospitality leader on Langkawi. */
export const anggrek: Persona = {
	name: "Farah Adlina Ismail",
	headline: "Pengarah Pengalaman Tetamu · Hotel Butik",
	email: "farah.adlina@example.com",
	phone: "+60 12-555 7024",
	location: "Langkawi, Kedah",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/farah-adlina-hotel",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus hotel dengan empat belas tahun pengalaman dalam hotel mewah dan butik di Langkawi, Pulau Pinang dan Cameron Highlands.** Saya bertanggungjawab ke atas pengalaman tetamu di lima hotel dan menjadikan layanan mesra sebagai standard perkhidmatan yang konsisten. Saya dinilai melalui ulasan, tetamu tetap dan kesetiaan pasukan.",
	experience: [
		{
			company: "Kumpulan Hotel Teluk Rembia",
			position: "Pengarah Pengalaman Tetamu",
			location: "Langkawi",
			period: "04/2021 – Kini",
			bullets: [
				"Bertanggungjawab ke atas pengalaman tetamu di lima hotel dengan 212 bilik dan suite; 9 pengurus, 140 kakitangan.",
				"Penilaian kumpulan naik daripada 9.1 kepada 9.6 dan tetamu tetap daripada 18% kepada 31%.",
			],
		},
		{
			company: "Penginapan Bukit Kabus",
			position: "Ketua Kaunter Hadapan & Layanan Tetamu",
			location: "Tanah Rata",
			period: "01/2016 – 03/2021",
			bullets: ["Membuka hotel 64 bilik; 82% kadar penghunian dan 4.8 daripada 5 bintang pada tahun penuh pertama."],
		},
		{
			company: "Hotel Rumah Kedai Lama",
			position: "Pengurus Perhubungan Tetamu",
			location: "George Town",
			period: "08/2012 – 12/2015",
			bullets: ["Mengurus lebih 300 kumpulan VIP dan perkahwinan setahun; melatih 25 kakitangan baharu."],
		},
	],
	education: [
		{
			school: "Taylor's University",
			degree: "Sarjana",
			area: "Pengurusan Hospitaliti (separuh masa)",
			grade: "PNGK 3.81",
			location: "Subang Jaya",
			period: "2018 – 2020",
		},
		{
			school: "Universiti Utara Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Pengurusan Pelancongan",
			grade: "PNGK 3.60",
			location: "Sintok",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Pengalaman Tetamu",
			keywords: ["Reka Bentuk Perkhidmatan", "Standard Mewah", "Pengurusan Aduan"],
		},
		{
			name: "Kepimpinan",
			keywords: ["Latihan", "Pelbagai Hotel", "Bajet"],
		},
		{
			name: "Sistem",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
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
			language: "Bahasa Perancis",
			fluency: "Baik",
			level: 3,
		},
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{
			title: "Jurulatih Bertauliah (TTT)",
			issuer: "HRD Corp",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Pengalaman Tetamu Terbaik, Hotel Butik",
			awarder: "Anugerah Hospitaliti Pantai Utara",
			date: "2025",
		},
	],
	columns: {
		skills: 3,
		languages: 3,
		certifications: 2,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
