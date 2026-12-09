import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Cyberjaya. */
export const jejak: Persona = {
	name: "Nurul Huda Baharom",
	headline: "Pengurus Kejuruteraan · Platform Pertanian",
	email: "nurulhuda.baharom@example.com",
	phone: "+60 19-555 7021",
	location: "Cyberjaya",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nurul-huda-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/nurul-huda-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Pengurus kejuruteraan yang bermula sebagai pelatih menulis laporan SQL** dan naik melalui backend dan platform. Saya mengetuai dua pasukan untuk pesanan dan bayaran kepada 48,000 pekebun, dengan keluaran yang tenang dan tanggungjawab yang jelas.",
	experience: [
		{
			company: "Benih Digital",
			position: "Pengurus Kejuruteraan",
			location: "Cyberjaya",
			period: "01/2023 – Kini",
			bullets: [
				"14 jurutera dalam dua pasukan untuk pesanan dan bayaran.",
				"Daripada satu kepada 30 deployment seminggu; kadar kegagalan perubahan turun daripada 14% kepada 4%.",
				"Mengambil sembilan orang, menaikkan pangkat empat; 93% kekal lebih setahun.",
			],
		},
		{
			company: "Benih Digital",
			position: "Jurutera Perisian Kanan",
			location: "Cyberjaya",
			period: "03/2021 – 12/2022",
			bullets: [
				"Membina semula sistem bayaran dalam Go; salah bayar turun daripada 2.1% kepada 0.2%.",
				"Memindahkan 22 servis ke Kubernetes tanpa gangguan.",
			],
		},
		{
			company: "Pustaka Awan Digital",
			position: "Jurutera Perisian Kanan",
			location: "Petaling Jaya",
			period: "07/2018 – 02/2021",
			bullets: [
				"Carian e-buku 2 juta judul; p95 turun daripada 900 kepada 120 ms.",
				"Monolit dipecah kepada lima servis; tiga pasukan kini membuat keluaran sendiri.",
				"Membimbing enam jurutera muda dan memulakan semakan reka bentuk.",
			],
		},
		{
			company: "Data Merpati Sistem",
			position: "Jurutera Perisian",
			location: "Putrajaya",
			period: "08/2015 – 06/2018",
			bullets: [
				"API Java dan PostgreSQL untuk pendaftaran sekolah di sebelas daerah.",
				"Ujian automatik pertama, liputan 70% modul teras.",
			],
		},
		{
			company: "Data Merpati Sistem",
			position: "Pelatih Kejuruteraan Perisian",
			location: "Putrajaya",
			period: "01/2015 – 07/2015",
			bullets: ["Mengautomasikan 12 laporan SQL bulanan."],
		},
	],
	education: [
		{
			school: "Universiti Teknologi Malaysia",
			degree: "Sarjana Sains",
			area: "Sains Komputer (separuh masa)",
			grade: "PNGK 3.82",
			location: "Kuala Lumpur",
			period: "2019 – 2021",
		},
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Sains Komputer",
			grade: "PNGK 3.58",
			location: "Bangi",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Bengkel Kod Komuniti",
			location: "Kuala Lumpur",
			period: "2019 – Kini",
			description: "Mentor; membimbing 40 wanita yang bertukar kerjaya ke pembangunan perisian.",
		},
	],
	skills: [
		{
			name: "Teknikal",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Kepimpinan",
			keywords: ["Pengambilan", "Laluan Kerjaya", "Semakan Insiden", "OKR"],
		},
		{
			name: "Pelaksanaan",
			keywords: ["Scrum", "Metrik DORA", "Pelan Hala Tuju"],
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
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Arab",
			fluency: "Baik",
			level: 3,
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Mendaki bukit",
		},
		{
			name: "Kelas kod untuk kanak-kanak",
		},
		{
			name: "Berbasikal",
		},
	],
	titles: {
		volunteer: "Kerja Sukarela",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
