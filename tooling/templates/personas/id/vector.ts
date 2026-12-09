import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector, for developers: a backend engineer at a commerce company, with tool logos on the stack chips. */
export const vector: Persona = {
	name: "Fajar Nugraha",
	headline: "Senior Backend Engineer · Payments & Order Systems",
	email: "fajar.nugraha@email.com",
	phone: "+62 811 5550 2468",
	location: "Jakarta, Indonesia",
	website: { url: "https://fajarnugraha.dev", label: "fajarnugraha.dev" },
	details: [
		{ icon: "github", text: "github.com/fajarnugraha", link: "https://github.com/fajarnugraha" },
		{ icon: "linkedin-02", text: "linkedin.com/in/fajarnugraha", link: "https://linkedin.com/in/fajarnugraha" },
	],
	summary:
		"**Backend engineer dengan tujuh tahun pengalaman membangun layanan pesanan, pembayaran dan logistik** dengan TypeScript dan Java. Fokus pada API yang tetap cepat saat trafik puncak dan alur uang yang akurat.",
	skills: [
		{ name: "Bahasa", keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"] },
		{ name: "Data & cloud", keywords: ["PostgreSQL", "MySQL", "AWS Lambda"] },
		{ name: "Perangkat", keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"] },
		{ name: "Frontend & tim", keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"] },
	],
	experience: [
		{
			company: "Sagara Commerce",
			position: "Senior Backend Engineer",
			location: "Jakarta",
			period: "Jan 2024 – Sekarang",
			bullets: [
				"Memimpin 5 engineer di layanan checkout dan pembayaran yang memproses 1,8 juta pesanan per hari.",
				"Memecah monolit pesanan jadi 6 layanan Node.js dan Kafka; latensi p99 turun dari 1,2 s ke 280 ms.",
				"Menerapkan idempotency key dan job rekonsiliasi; tagihan ganda menjadi nol dan refund turun 37%.",
			],
		},
		{
			company: "Sagara Commerce",
			position: "Backend Engineer",
			location: "Jakarta",
			period: "Feb 2021 – Des 2023",
			bullets: [
				"Membangun mesin promo Java untuk 12.000 kampanye/bulan dan flash sale 300.000 pengguna serentak.",
				"Memindahkan laporan malam ke AWS Lambda dan memangkas biaya infrastrukturnya hingga 62%.",
			],
		},
		{
			company: "Lintas Kargo",
			position: "Software Engineer",
			location: "Jakarta",
			period: "Agu 2019 – Jan 2021",
			bullets: [
				"Menulis API pelacakan pengiriman dengan TypeScript yang dipakai 40 kurir mitra; menjaga uptime 99,95%.",
			],
		},
	],
	projects: [
		{
			name: "antre",
			period: "2022 – Sekarang",
			website: { url: "https://github.com/fajarnugraha/antre", label: "github.com/fajarnugraha/antre" },
			description: "Job queue TypeScript berbasis PostgreSQL, lengkap dengan retry dan jadwal; 1.400 bintang GitHub.",
		},
		{
			name: "rupiah-ts",
			period: "2020",
			description: "Aritmetika uang yang presisi dan format Rupiah; 9.000 unduhan per minggu di npm.",
		},
	],
	education: [
		{
			school: "Universitas Indonesia",
			degree: "Sarjana Ilmu Komputer (S.Kom.)",
			area: "Ilmu Komputer",
			grade: "IPK 3,62",
			location: "Depok",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2023" },
		{ title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", date: "2022" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 0 },
		{ language: "Bahasa Inggris", fluency: "Profesional", level: 0 },
	],
	columns: { skills: 2, certifications: 2, languages: 2 },
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
