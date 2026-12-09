import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Kuala Lumpur. */
export const vector: Persona = {
	name: "Muhammad Aiman Zulkefli",
	headline: "Jurutera Backend Kanan · Pembayaran & Sistem Pesanan",
	email: "aiman.zulkefli@example.com",
	phone: "+60 17-555 0151",
	location: "Kuala Lumpur",
	website: {
		url: "https://example.com",
		label: "muhammadaimanzulkefli.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/aiman-zulkefli-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/aiman-zulkefli-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Jurutera backend dengan tujuh tahun pengalaman dalam sistem pesanan, pembayaran dan logistik** menggunakan TypeScript dan Java. API saya kekal pantas walaupun ketika trafik memuncak.",
	skills: [
		{
			name: "Bahasa",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Data & Awan",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Alatan",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Frontend & Pasukan",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Bakulmas Commerce",
			position: "Jurutera Backend Kanan",
			location: "Kuala Lumpur",
			period: "01/2024 – Kini",
			bullets: [
				"Pemimpin teknikal 5 jurutera untuk checkout dan pembayaran, sehingga 1.8 juta pesanan sehari.",
				"Monolit pesanan dipecah kepada 6 servis Node.js atas Kafka; p99 turun daripada 1.2 s kepada 280 ms.",
				"Kunci idempoten dan kerja penyelarasan; tiada lagi caj berganda.",
			],
		},
		{
			company: "Bakulmas Commerce",
			position: "Jurutera Backend",
			location: "Kuala Lumpur",
			period: "02/2021 – 12/2023",
			bullets: [
				"Membina enjin promosi dalam Java: 12,000 kempen sebulan, 300,000 pengguna serentak.",
				"Memindahkan laporan malam ke AWS Lambda; kos infrastruktur turun 62%.",
			],
		},
		{
			company: "Kurier Rentak Pantas",
			position: "Jurutera Perisian",
			location: "Petaling Jaya",
			period: "08/2019 – 01/2021",
			bullets: ["API penjejakan bungkusan dalam TypeScript untuk 40 kurier rakan kongsi, 99.95% masa operasi."],
		},
	],
	projects: [
		{
			name: "baris-gilir-pg",
			period: "2022 – Kini",
			description: "Barisan kerja untuk TypeScript atas PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/aiman-zulkefli-dev/baris-gilir-pg",
			},
		},
		{
			name: "sen-tepat",
			period: "2020",
			description: "Aritmetik wang tepat dan format mata wang; 9,000 muat turun npm seminggu.",
		},
	],
	education: [
		{
			school: "Universiti Teknologi Malaysia",
			degree: "Ijazah Sarjana Muda",
			area: "Kejuruteraan Perisian",
			grade: "PNGK 3.72",
			location: "Johor Bahru",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2023",
		},
		{
			title: "AWS Certified Developer – Associate",
			issuer: "Amazon Web Services",
			date: "2022",
		},
	],
	languages: [
		{
			language: "Bahasa Melayu",
			fluency: "Bahasa ibunda",
			level: 0,
		},
		{
			language: "Bahasa Inggeris",
			fluency: "Fasih",
			level: 0,
		},
	],
	columns: {
		skills: 2,
		certifications: 2,
		languages: 2,
	},
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
