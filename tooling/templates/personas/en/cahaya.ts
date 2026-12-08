import type { Persona } from "../persona";

/** Cahaya: a cloud solutions architect who leads the data platform and BI at an insurance group in Hartford. */
export const cahaya: Persona = {
	name: "Michael Osei",
	headline: "Cloud Solutions Architect · Data Platform & BI",
	email: "michael.osei@example.com",
	phone: "+1 860 555 0136",
	location: "Hartford, Connecticut",
	profiles: [
		{ network: "LinkedIn", username: "michael-osei-cloud", url: "https://example.com" },
		{ network: "GitHub", username: "michael-osei-cloud", url: "https://example.com" },
	],
	summary:
		"**Cloud and data architect who moves regulated financial workloads to the cloud without failing an audit.** Thirteen years in banking and insurance, the last four leading the data platform and BI for a group of four insurers. I design for cost, security and compliance first, then make data that 2,000 business users trust.",
	experience: [
		{
			company: "Charter Elm Insurance Group",
			position: "Head of Data Platform & BI",
			location: "Hartford",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead 16 data engineers and BI developers serving four life and general insurers with 3.2 million policyholders.",
				"Moved 140 TB from on-premise Oracle and Teradata to a lakehouse on Azure; infrastructure costs fell by 38%.",
				"Replaced 900 spreadsheet reports with 60 governed Power BI dashboards; month-end close went from nine days to four.",
			],
		},
		{
			company: "Charter Elm Insurance Group",
			position: "Cloud Solutions Architect",
			location: "Hartford",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Designed the group’s landing zone on Azure and AWS; passed SOC 2 and ISO 27001 audits with no major findings.",
				"Led the migration of 41 claims and policy applications, with 99.95% uptime since.",
				"Introduced FinOps tagging and budgets that saved $2.6 million in cloud spend in two years.",
			],
		},
		{
			company: "Quillwood Savings Bank",
			position: "Senior BI Developer",
			location: "New Haven",
			period: "Jul 2013 – Dec 2018",
			bullets: [
				"Built the bank’s first enterprise data warehouse for 1.8 million retail customers, feeding 120 regulatory and management reports.",
				"Automated monthly regulatory reporting; prep time fell from six days to one.",
			],
		},
	],
	education: [
		{
			school: "University of Connecticut",
			degree: "Master of Science",
			area: "Business Analytics",
			location: "Hartford",
			period: "2016 – 2018",
		},
		{
			school: "Worcester Polytechnic Institute",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "With distinction",
			location: "Worcester",
			period: "2009 – 2013",
		},
	],
	skills: [
		{ name: "Cloud", keywords: ["Azure", "AWS", "Terraform", "Kubernetes"] },
		{ name: "Data platform", keywords: ["Databricks", "Spark", "Delta Lake", "Data Factory"] },
		{ name: "BI", keywords: ["Power BI", "SQL", "DAX", "Data modeling"] },
		{ name: "Governance", keywords: ["Data governance", "ISO 27001", "SOC 2", "FinOps"] },
	],
	certifications: [
		{ title: "Azure Solutions Architect Expert", issuer: "Microsoft", date: "2021" },
		{ title: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", date: "2022" },
		{ title: "Databricks Certified Data Engineer Professional", issuer: "Databricks", date: "2024" },
		{ title: "TOGAF Enterprise Architecture Foundation", issuer: "The Open Group", date: "2020" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Twi", fluency: "Fluent", level: 5 },
		{ language: "French", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages", "profiles"],
	},
};
