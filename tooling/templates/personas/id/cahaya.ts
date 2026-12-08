import type { Persona } from "../persona";

/** Cahaya: a cloud solutions architect who leads the data platform and BI at an insurance group in Jakarta. */
export const cahaya: Persona = {
	name: "Michael Rumengan",
	headline: "Cloud Solutions Architect · Platform Data & BI",
	email: "michael.rumengan@email.com",
	phone: "+62 811 5559 3174",
	location: "Jakarta, Indonesia",
	profiles: [
		{ network: "LinkedIn", username: "michaelrumengan", url: "https://linkedin.com/in/michaelrumengan" },
		{ network: "GitHub", username: "mrumengan", url: "https://github.com/mrumengan" },
	],
	summary:
		"**Arsitek cloud dan data yang memindahkan beban kerja keuangan teregulasi ke cloud tanpa gagal audit.** Tiga belas tahun di perbankan dan asuransi, empat tahun terakhir memimpin platform data dan BI untuk grup berisi empat perusahaan asuransi. Saya merancang dengan mengutamakan biaya, keamanan, dan kepatuhan OJK, lalu membuat data mudah dipercaya oleh 2.000 pengguna bisnis.",
	experience: [
		{
			company: "Lindung Sejahtera Financial Group",
			position: "Head of Data Platform & BI",
			location: "Jakarta",
			period: "Mar 2022 – Sekarang",
			bullets: [
				"Memimpin 16 data engineer dan BI developer untuk empat perusahaan asuransi jiwa dan umum dengan 3,2 juta pemegang polis.",
				"Memindahkan 140 TB data dari Oracle dan Teradata on-premise ke lakehouse di Azure; biaya infrastruktur turun 38%.",
				"Mengganti 900 laporan spreadsheet dengan 60 dasbor Power BI yang terkelola; tutup buku bulanan dari sembilan hari menjadi empat.",
			],
		},
		{
			company: "Lindung Sejahtera Financial Group",
			position: "Cloud Solutions Architect",
			location: "Jakarta",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Merancang landing zone grup di Azure dan AWS; lolos audit OJK dan ISO 27001 tanpa temuan mayor.",
				"Memimpin migrasi 41 aplikasi klaim dan polis dengan uptime 99,95% setelah peralihan.",
				"Menerapkan tagging dan anggaran FinOps yang menghemat biaya cloud Rp7,2 miliar dalam dua tahun.",
			],
		},
		{
			company: "Bank Tirta Harapan",
			position: "Senior BI Developer",
			location: "Jakarta",
			period: "Jul 2013 – Des 2018",
			bullets: [
				"Membangun data warehouse perusahaan pertama bank untuk 1,8 juta nasabah ritel, sumber 120 laporan regulator dan manajemen.",
				"Mengotomatiskan pelaporan bulanan ke OJK; waktu penyusunan turun dari enam hari menjadi satu.",
			],
		},
	],
	education: [
		{
			school: "Universitas Indonesia",
			degree: "Magister Teknologi Informasi (M.T.I.)",
			area: "Teknologi Informasi",
			location: "Jakarta",
			period: "2016 – 2018",
		},
		{
			school: "Universitas Sam Ratulangi",
			degree: "Sarjana Teknik (S.T.)",
			area: "Teknik Informatika",
			grade: "IPK 3,61",
			location: "Manado",
			period: "2009 – 2013",
		},
	],
	skills: [
		{ name: "Cloud", keywords: ["Azure", "AWS", "Terraform", "Kubernetes"] },
		{ name: "Platform data", keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"] },
		{ name: "BI", keywords: ["Power BI", "SQL", "DAX", "Pemodelan data"] },
		{
			name: "Tata kelola",
			keywords: ["Tata kelola data", "ISO 27001", "Pelaporan OJK", "FinOps"],
		},
	],
	certifications: [
		{ title: "Azure Solutions Architect Expert", issuer: "Microsoft", date: "2021" },
		{ title: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", date: "2022" },
		{ title: "Databricks Certified Data Engineer Professional", issuer: "Databricks", date: "2024" },
		{ title: "TOGAF Enterprise Architecture Foundation", issuer: "The Open Group", date: "2020" },
	],
	languages: [
		{ language: "Bahasa Indonesia", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Manado", fluency: "Bahasa ibu", level: 5 },
		{ language: "Bahasa Inggris", fluency: "Fasih", level: 5 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
