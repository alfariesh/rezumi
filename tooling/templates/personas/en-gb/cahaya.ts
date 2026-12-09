import type { Persona } from "../persona";

/** Cahaya: a cloud and data architect at an insurer in Norwich. */
export const cahaya: Persona = {
	name: "Kenneth Yeung",
	headline: "Cloud Architect · Data & BI Platform",
	email: "kenneth.yeung@example.com",
	phone: "07700 900143",
	location: "Norwich",
	profiles: [
		{
			network: "LinkedIn",
			username: "kenneth-yeung-cloud",
			url: "https://example.com",
		},
		{
			network: "GitHub",
			username: "kenneth-yeung-cloud",
			url: "https://example.com",
		},
	],
	summary:
		"**Cloud and data architect who moves regulated financial systems to the cloud in a way auditors accept.** Thirteen years in banking and insurance, the last four leading the data and BI platform for four insurers. I plan for cost, security and compliance first, then data that 2,000 users trust.",
	experience: [
		{
			company: "Wensum Mutual Insurance Group",
			position: "Head of Data & BI Platform",
			location: "Norwich",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead 16 data engineers and BI developers for four insurers with 3.2 million policyholders.",
				"Moved 140 TB from Oracle and Teradata to a lakehouse on Azure; infrastructure costs down 38%.",
				"Replaced 900 Excel reports with 60 certified Power BI dashboards; month-end in four days, not nine.",
			],
		},
		{
			company: "Wensum Mutual Insurance Group",
			position: "Cloud Architect",
			location: "Norwich",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Designed landing zones on Azure and AWS; passed PRA outsourcing and ISO 27001 audits with no major findings.",
				"Migrated 41 claims and policy applications, 99.95% availability since.",
				"Introduced FinOps and saved £1.8m in cloud costs over two years.",
			],
		},
		{
			company: "Broadland Building Society",
			position: "Senior BI Developer",
			location: "Ipswich",
			period: "Jul 2013 – Dec 2018",
			bullets: [
				"Built the society's first data warehouse for 1.8 million members and 120 reports.",
				"Automated monthly regulatory returns; one day to prepare, not six.",
			],
		},
	],
	education: [
		{
			school: "The Open University",
			degree: "MSc",
			area: "Computing",
			grade: "Distinction",
			location: "Milton Keynes (distance learning)",
			period: "2015 – 2018",
		},
		{
			school: "University of Essex",
			degree: "BSc (Hons)",
			area: "Computer Science",
			grade: "2:1",
			location: "Colchester",
			period: "2010 – 2013",
		},
	],
	skills: [
		{
			name: "Cloud",
			keywords: ["Azure", "AWS", "Terraform", "Kubernetes"],
		},
		{
			name: "Data Platform",
			keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"],
		},
		{
			name: "BI",
			keywords: ["Power BI", "SQL", "DAX", "Data modelling"],
		},
		{
			name: "Governance",
			keywords: ["Data governance", "ISO 27001", "PRA SS2/21", "FinOps"],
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
			language: "Cantonese",
			fluency: "Native",
			level: 5,
		},
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Mandarin",
			fluency: "Good",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
