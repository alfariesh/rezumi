import type { Persona } from "../persona";

/** Jejak: an engineering manager in Bandung whose career reads as a path, from intern to manager. */
export const jejak: Persona = {
	name: "Intan Permatasari",
	headline: "Engineering Manager · Agritech Platform",
	email: "intan.permatasari@email.com",
	phone: "+62 822 5554 7318",
	location: "Bandung, Indonesia",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/intanpermatasari",
			link: "https://linkedin.com/in/intanpermatasari",
		},
		{ icon: "github", text: "github.com/intanpermata", link: "https://github.com/intanpermata" },
	],
	summary:
		"**Engineering manager yang memulai karier sebagai intern penulis laporan SQL**, lalu bertumbuh lewat backend, platform, hingga memimpin tim. Kini saya memimpin dua squad sistem pemesanan dan pembayaran bagi 48.000 petani, dengan fokus pada rilis yang tenang, kepemilikan yang jelas, dan engineer yang terus berkembang.",
	experience: [
		{
			company: "Tanibumi",
			position: "Engineering Manager",
			location: "Bandung",
			period: "Jan 2023 – Sekarang",
			bullets: [
				"Memimpin 14 engineer di dua squad pemesanan dan pembayaran petani.",
				"Menaikkan frekuensi deploy dari mingguan menjadi 30 kali per minggu sekaligus menekan tingkat kegagalan rilis dari 14% ke 4%.",
				"Merekrut 9 engineer, mempromosikan 4 orang; retensi satu tahun 93%.",
			],
		},
		{
			company: "Tanibumi",
			position: "Senior Software Engineer",
			location: "Bandung",
			period: "Mar 2021 – Des 2022",
			bullets: [
				"Membangun ulang sistem pembayaran petani dengan Go dan job idempoten; transfer gagal turun dari 2,1% menjadi 0,2%.",
				"Memindahkan 22 layanan dari satu VM ke Kubernetes tanpa downtime.",
			],
		},
		{
			company: "Pustaka Digital Nusantara",
			position: "Senior Software Engineer",
			location: "Bandung",
			period: "Jul 2018 – Feb 2021",
			bullets: [
				"Memegang layanan pencarian untuk katalog 2 juta judul e-book; latensi p95 turun dari 900 ms ke 120 ms.",
				"Memecah monolit menjadi lima layanan; tiga tim kini merilis secara mandiri.",
				"Membimbing enam engineer junior dan memulai design review tertulis.",
			],
		},
		{
			company: "Gerbang Data Indonesia",
			position: "Software Engineer",
			location: "Bandung",
			period: "Agu 2015 – Jun 2018",
			bullets: [
				"Membangun API Java dan PostgreSQL untuk penerimaan sekolah di 11 kota.",
				"Menyusun tes otomatis pertama tim, dengan cakupan 70% pada modul inti.",
			],
		},
		{
			company: "Gerbang Data Indonesia",
			position: "Software Engineering Intern",
			location: "Bandung",
			period: "Jan 2015 – Jul 2015",
			bullets: ["Mengotomatiskan 12 laporan SQL bulanan, menghemat dua hari kerja analis."],
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Magister Teknik (M.T.)",
			area: "Informatika (kelas paruh waktu)",
			grade: "IPK 3,81",
			location: "Bandung",
			period: "2019 – 2021",
		},
		{
			school: "Institut Teknologi Bandung",
			degree: "Sarjana Teknik (S.T.)",
			area: "Informatika",
			grade: "IPK 3,58",
			location: "Bandung",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Engineering", keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"] },
		{
			name: "Kepemimpinan",
			keywords: ["Rekrutmen", "Jenjang karier", "Tinjauan insiden", "OKR"],
		},
		{
			name: "Delivery",
			keywords: ["Scrum", "DORA metrics", "Penyusunan roadmap"],
		},
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Sunda", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 4 },
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2020" },
		{ title: "Certified Kubernetes Application Developer", issuer: "The Linux Foundation", date: "2022" },
		{ title: "Professional Scrum Master I", issuer: "Scrum.org", date: "2023" },
	],
	volunteer: [
		{
			organization: "Perempuan Koding Bandung",
			location: "Bandung",
			period: "2019 – Sekarang",
			description: "Mentor sukarela; membantu 40 perempuan alih karier ke pekerjaan engineering.",
		},
	],
	interests: [{ name: "Panjat tebing" }, { name: "Mengajar anak ngoding" }, { name: "Masakan Sunda" }],
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
