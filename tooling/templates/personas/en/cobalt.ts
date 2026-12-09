import type { Persona } from "../persona";

/** Cobalt, the executive formal page: the head of tax compliance at a Crown energy corporation in Calgary. */
export const cobalt: Persona = {
	name: "Angela Morrison",
	headline: "Head of Tax Compliance · Tax Audit & Governance",
	email: "angela.morrison@example.com",
	phone: "+1 403 555 0187",
	location: "Calgary, Canada",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/angela-morrison-tax", link: "https://example.com" }],
	summary:
		"**Tax professional with 14 years in tax audit and compliance** for energy and resources groups, now heading tax compliance at a Crown energy corporation with C$9.6 billion in annual revenue. I keep filings clean across 23 subsidiaries, defend audits on the facts and give the board a clear view of tax risk.",
	experience: [
		{
			company: "Prairie Larch Energy Corporation",
			position: "Head of Tax Compliance",
			location: "Calgary",
			period: "Jan 2021 – Present",
			bullets: [
				"Lead a team of 16 on corporate income tax, GST and withholding for the parent and 23 subsidiaries; no late filings in four years.",
				"Handled 9 tax audits and 4 objections; cut proposed assessments by C$140 million, 71% of the original adjustments.",
			],
		},
		{
			company: "Prairie Larch Energy Corporation",
			position: "Senior Tax Auditor, Internal Audit",
			location: "Calgary",
			period: "Mar 2017 – Dec 2020",
			bullets: [
				"Audited the tax positions of 15 subsidiaries a year; recovered C$23 million in overpaid GST through refund claims.",
				"Wrote the group tax audit manual, adopted as internal audit’s standard from 2019.",
			],
		},
		{
			company: "Bowness Tax Advisors",
			position: "Tax Consultant, then Senior Consultant",
			location: "Edmonton",
			period: "Aug 2012 – Feb 2017",
			bullets: ["Handled compliance and audit assistance for 25 clients in mining, oilfield services and forestry."],
		},
	],
	education: [
		{
			school: "University of Waterloo",
			degree: "Master of Taxation",
			area: "Taxation",
			grade: "GPA 3.86",
			location: "Waterloo",
			period: "2015 – 2017",
		},
		{
			school: "University of Alberta",
			degree: "Bachelor of Commerce",
			area: "Accounting",
			grade: "GPA 3.71",
			location: "Edmonton",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{ title: "Chartered Professional Accountant", issuer: "CPA Alberta", date: "2015" },
		{ title: "In-Depth Tax Program", issuer: "CPA Canada", date: "2018" },
		{ title: "Certified Internal Auditor (CIA)", issuer: "The Institute of Internal Auditors", date: "2019" },
		{
			title: "Advanced Diploma in International Taxation (ADIT)",
			issuer: "Chartered Institute of Taxation",
			date: "2022",
		},
	],
	skills: [
		{ name: "Tax", keywords: ["Corporate income tax", "GST/HST", "Transfer pricing", "Audits & objections"] },
		{ name: "Governance", keywords: ["Tax risk management", "COSO", "Board reporting"] },
		{ name: "Systems", keywords: ["SAP S/4HANA", "Taxprep", "IDEA", "Power BI"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "French", fluency: "Professional", level: 4 },
		{ language: "Ukrainian", fluency: "Conversational", level: 3 },
	],
	columns: { certifications: 2, skills: 3, languages: 3 },
	layout: { main: ["summary", "experience", "education"], sidebar: ["certifications", "skills", "languages"] },
};
