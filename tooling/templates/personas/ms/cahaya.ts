import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in Kuala Lumpur. */
export const cahaya: Persona = {
	name: "Raymond Chin",
	headline: "Arkitek Awan · Platform Data & BI",
	email: "raymond.chin@example.com",
	phone: "+60 12-555 3143",
	location: "Kuala Lumpur",
	profiles: [
		{
			network: "LinkedIn",
			username: "raymond-chin-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "raymond-chin-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Arkitek awan dan data yang membawa sistem kewangan terkawal ke awan dengan selamat untuk audit.** Tiga belas tahun pengalaman dalam perbankan dan insurans, empat tahun terakhir sebagai ketua platform data dan BI untuk empat syarikat insurans. Saya merancang kos, keselamatan dan pematuhan dahulu, kemudian data yang dipercayai 2,000 pengguna.",
	experience: [
		{
			company: "Kumpulan Insurans Rimbun Damai",
			position: "Ketua Platform Data & BI",
			location: "Kuala Lumpur",
			period: "03/2022 – Kini",
			bullets: [
				"Mengetuai 16 jurutera data dan pembangun BI untuk empat syarikat insurans dengan 3.2 juta pemegang polisi.",
				"Memindahkan 140 TB daripada Oracle dan Teradata ke lakehouse di Azure; kos infrastruktur turun 38%.",
				"Menggantikan 900 laporan Excel dengan 60 papan pemuka Power BI yang disahkan; penutupan bulanan dalam empat hari, bukan sembilan.",
			],
		},
		{
			company: "Kumpulan Insurans Rimbun Damai",
			position: "Arkitek Awan",
			location: "Kuala Lumpur",
			period: "01/2019 – 02/2022",
			bullets: [
				"Mereka landing zone di Azure dan AWS; lulus audit RMiT dan ISO 27001 tanpa penemuan besar.",
				"Memindahkan 41 aplikasi tuntutan dan polisi, 99.95% ketersediaan sejak itu.",
				"Memperkenalkan FinOps dan menjimatkan RM7.8 juta kos awan dalam dua tahun.",
			],
		},
		{
			company: "Bank Teras Kemboja",
			position: "Pembangun BI Kanan",
			location: "Petaling Jaya",
			period: "07/2013 – 12/2018",
			bullets: [
				"Membina gudang data pertama bank untuk 1.8 juta pelanggan runcit dan 120 laporan.",
				"Mengautomasikan pelaporan kawal selia bulanan; persediaan sehari, bukan enam.",
			],
		},
	],
	education: [
		{
			school: "Open University Malaysia",
			degree: "Sarjana Sains",
			area: "Teknologi Maklumat",
			grade: "PNGK 3.74",
			location: "Kuala Lumpur",
			period: "2015 – 2018",
		},
		{
			school: "Universiti Tunku Abdul Rahman",
			degree: "Ijazah Sarjana Muda",
			area: "Sains Komputer",
			grade: "PNGK 3.55",
			location: "Kampar",
			period: "2009 – 2013",
		},
	],
	skills: [
		{
			name: "Awan",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Platform Data",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Model Data"],
		},
		{
			name: "Tadbir Urus",
			keywords: ["Tadbir Urus Data", "ISO 27001", "BNM RMiT", "FinOps"],
		},
	],
	certifications: [
		{
			title: "Azure Solutions Architect Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "AWS Certified Solutions Architect – Professional",
			issuer: "Amazon Web Services",
			date: "2022",
		},
		{
			title: "Databricks Certified Data Engineer Professional",
			issuer: "Databricks",
			date: "2024",
		},
		{
			title: "TOGAF Enterprise Architecture Foundation",
			issuer: "The Open Group",
			date: "2020",
		},
	],
	languages: [
		{
			language: "Bahasa Hakka",
			fluency: "Bahasa ibunda",
			level: 5,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 4,
		},
		{
			language: "Bahasa Melayu",
			fluency: "Fasih",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
