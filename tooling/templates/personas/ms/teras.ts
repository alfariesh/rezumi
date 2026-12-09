import type { Persona } from "../persona";

/** Teras: an accounting graduate applying to a graduate programme in Bangi. */
export const teras: Persona = {
	name: "Nurin Batrisya Azman",
	headline: "Graduan Perakaunan · Permohonan Program Graduan",
	email: "nurin.batrisya@example.com",
	phone: "+60 13-555 4032",
	location: "Bangi, Selangor",
	details: [
		{
			icon: "",
			label: "Boleh mula",
			text: "Januari 2027",
		},
		{
			icon: "",
			label: "Lokasi kerja",
			text: "Seluruh Malaysia",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/nurin-batrisya-acc",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduan perakaunan (PNGK 3.82) yang ingin menyertai program graduan syarikat milik kerajaan.** Dalam latihan industri enam bulan di firma audit, saya menyemak dokumen, membaca penyata kewangan dan menyimpan rekod tepat pada masanya. Saya teliti dan suka memikul tanggungjawab, seperti menjadi bendahari persatuan.",
	education: [
		{
			school: "Universiti Kebangsaan Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Perakaunan (Kepujian)",
			grade: "PNGK 3.82",
			location: "Bangi",
			period: "10/2022 – 09/2026",
		},
	],
	experience: [
		{
			company: "Tetuan Hamzah, Tan & Rakan",
			position: "Pelatih Audit",
			location: "Kuala Lumpur",
			period: "02/2025 – 07/2025",
			bullets: [
				"Menyemak lebih 600 dokumen jualan dan belian bagi lima pelanggan dalam hospitaliti, runcit dan pertanian.",
				"Menyediakan jadual aset tetap dan penghutang; menemui susut nilai tertinggal bernilai RM62,000.",
			],
		},
		{
			company: "Universiti Kebangsaan Malaysia",
			position: "Tutor Perakaunan Asas",
			location: "Bangi",
			period: "10/2024 – 02/2025",
			bullets: ["Mengendalikan tutorial mingguan untuk 90 pelajar tahun pertama dan menyemak 350 latihan."],
		},
	],
	volunteer: [
		{
			organization: "Persatuan Mahasiswa Perakaunan",
			location: "Bangi",
			period: "2024 – 2025",
			description: "Bendahari: mengurus bajet RM70,000 untuk 14 program, audit tanpa teguran.",
		},
		{
			organization: "Klinik Cukai Komuniti",
			location: "Kajang",
			period: "2024 – 2025",
			description: "Secara sukarela membantu 140 peniaga kecil dengan e-Filing dalam dua tahun.",
		},
	],
	skills: [
		{
			name: "Perakaunan",
			keywords: ["MFRS", "MPERS", "Penyata Kewangan"],
		},
		{
			name: "Cukai",
			keywords: ["SST", "PCB", "e-Filing"],
		},
		{
			name: "Alatan",
			keywords: ["Excel", "AutoCount", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Asas Cukai Pendapatan dan SST",
			issuer: "Kolej Perniagaan Semenyih",
			date: "2025",
		},
		{
			title: "Microsoft Office Specialist: Excel Associate",
			issuer: "Microsoft",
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
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Arab",
			fluency: "Baik",
			level: 3,
		},
	],
	awards: [
		{
			title: "Johan, Pertandingan Kes Pelaporan Kewangan",
			awarder: "Forum Akauntan Muda",
			date: "2025",
		},
		{
			title: "Biasiswa Prestasi",
			awarder: "Yayasan Pendidikan Langat",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Penglibatan & Kerja Sukarela",
	},
	columns: {
		volunteer: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
