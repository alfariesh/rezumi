import type { Persona } from "../persona";

/** Cobalt: the head of tax at an energy group in Aberdeen. */
export const cobalt: Persona = {
	name: "Moira Cruickshank",
	headline: "Head of Tax · Tax Audit & Compliance",
	email: "moira.cruickshank@example.com",
	phone: "07700 900733",
	location: "Aberdeen",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/moira-cruickshank-tax",
			link: "https://example.com",
		},
	],
	summary:
		"**Tax adviser with 14 years in tax audit and compliance** for energy and resources groups, now head of tax at an energy group with £6.8bn revenue. I deliver clean returns for 23 companies and give the board a clear view of tax risk.",
	experience: [
		{
			company: "Quernmoor Energy Group plc",
			position: "Head of Tax",
			location: "Aberdeen",
			period: "Jan 2021 – Present",
			bullets: [
				"Lead 16 staff covering corporation tax, VAT and the Energy Profits Levy; four years without a late return.",
				"Handled 9 HMRC enquiries and 4 tribunal appeals; additional assessments cut by £95m (71%).",
			],
		},
		{
			company: "Quernmoor Energy Group plc",
			position: "Senior Tax Auditor, Internal Audit",
			location: "Aberdeen",
			period: "Mar 2017 – Dec 2020",
			bullets: [
				"Reviewed the tax position of 15 companies a year; recovered £16m of input VAT.",
				"Wrote the group tax audit manual, the internal audit standard since 2019.",
			],
		},
		{
			company: "Dee Street Tax Partners",
			position: "Tax Assistant, then Tax Consultant",
			location: "Inverness",
			period: "Aug 2012 – Feb 2017",
			bullets: ["Looked after 25 clients in mining, engineering and forestry for returns and enquiries."],
		},
	],
	education: [
		{
			school: "University of Aberdeen",
			degree: "MSc",
			area: "Taxation",
			grade: "Distinction",
			location: "Aberdeen",
			period: "2015 – 2017",
		},
		{
			school: "Robert Gordon University",
			degree: "BA (Hons)",
			area: "Accounting and Finance",
			grade: "2:1",
			location: "Aberdeen",
			period: "2008 – 2012",
		},
	],
	certifications: [
		{
			title: "Chartered Tax Adviser (CTA)",
			issuer: "Chartered Institute of Taxation",
			date: "2016",
		},
		{
			title: "Chartered Accountant, CA",
			issuer: "ICAS",
			date: "2018",
		},
		{
			title: "Certified Internal Auditor (CIA)",
			issuer: "The Institute of Internal Auditors",
			date: "2019",
		},
		{
			title: "Senior Accounting Officer Compliance",
			issuer: "Institute of Tax Risk Practice",
			date: "2022",
		},
	],
	skills: [
		{
			name: "Tax",
			keywords: ["Corporation tax", "VAT", "Transfer pricing", "Appeals"],
		},
		{
			name: "Governance",
			keywords: ["Tax risk framework", "COSO", "Board reporting"],
		},
		{
			name: "Systems",
			keywords: ["SAP S/4HANA", "IDEA", "Power BI", "HMRC Online"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Norwegian",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "German",
			fluency: "Good",
			level: 4,
		},
	],
	columns: {
		certifications: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["certifications", "skills", "languages"],
	},
};
