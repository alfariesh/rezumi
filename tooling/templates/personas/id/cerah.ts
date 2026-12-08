import type { Persona } from "../persona";

/** Cerah, the fresh-graduate page: an Informatics graduate looking for a junior frontend role. */
export const cerah: Persona = {
	name: "Cut Nadhira Zahra",
	headline: "Lulusan Informatika · Frontend Developer",
	email: "nadhira.zahra@email.com",
	phone: "+62 852 5558 1407",
	location: "Banda Aceh, Indonesia",
	website: { url: "https://nadhirazahra.dev", label: "nadhirazahra.dev" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/nadhirazahra", link: "https://linkedin.com/in/nadhirazahra" },
		{ icon: "github", text: "github.com/nadhirazahra", link: "https://github.com/nadhirazahra" },
	],
	summary:
		"**Lulusan baru Informatika yang siap mengisi posisi pertama sebagai frontend developer.** Dua kali magang dan bootcamp 16 minggu mengajarkan saya membangun antarmuka React yang aksesibel, menulis pengujian sebelum menyerahkan pekerjaan, dan meminta review sejak awal. Terbiasa dengan TypeScript, Next.js, dan kerja jarak jauh.",
	education: [
		{
			school: "Universitas Syiah Kuala",
			degree: "Sarjana Komputer (S.Kom.)",
			area: "Informatika",
			grade: "IPK 3,74 / 4,00",
			location: "Banda Aceh",
			period: "Agu 2022 – Agu 2026",
		},
		{
			school: "Akademi Frontend Samudra",
			degree: "Bootcamp Frontend Engineering",
			area: "Program paruh waktu 16 minggu",
			grade: "Lulusan terbaik dari 40 peserta",
			location: "Daring",
			period: "Jan 2025 – Apr 2025",
		},
	],
	experience: [
		{
			company: "Kelas Lentera",
			position: "Frontend Developer Intern",
			location: "Jakarta (jarak jauh)",
			period: "Feb 2026 – Jul 2026",
			bullets: ["Membangun 14 komponen React dan TypeScript untuk dasbor guru yang dipakai 2.100 sekolah."],
		},
		{
			company: "PT Rencong Solusi Digital",
			position: "Web Developer Intern",
			location: "Banda Aceh",
			period: "Jul 2025 – Sep 2025",
			bullets: [
				"Membangun ulang formulir pendaftaran rawat jalan sebuah rumah sakit dengan Vue; pendaftaran yang tuntas lewat ponsel naik 30%.",
			],
		},
	],
	projects: [
		{
			name: "Catat Posyandu",
			period: "2026",
			description:
				"PWA offline-first untuk pencatatan tumbuh kembang anak; 18 kader mencatat 1.300 kunjungan dalam uji coba tiga bulan.",
		},
		{
			name: "Perencana jadwal kuliah",
			period: "2024",
			description:
				"Aplikasi Next.js yang menyusun jadwal kuliah tanpa bentrok; dipakai 2.300 mahasiswa pada semester pertamanya.",
		},
	],
	skills: [
		{ name: "Frontend", keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"] },
		{
			name: "Kualitas",
			keywords: ["Vitest", "Playwright", "Aksesibilitas (WCAG)"],
		},
		{ name: "Perangkat", keywords: ["Git", "Figma", "REST API", "Vite"] },
	],
	certifications: [
		{ title: "Meta Front-End Developer Professional Certificate", issuer: "Meta", date: "2025" },
		{ title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "2026" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Aceh", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Baik (TOEFL ITP 590)", level: 4 },
	],
	columns: { projects: 2, skills: 3, certifications: 2, languages: 3 },
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
