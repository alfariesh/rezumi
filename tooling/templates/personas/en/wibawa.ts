import type { Persona } from "../persona";

/** Wibawa, the formal page with a facts table: an accountant in Virginia applying to a state agency. */
export const wibawa: Persona = {
	name: "Marcus Bell",
	headline: "Senior Accountant · Finance & Tax",
	email: "marcus.bell@example.com",
	phone: "+1 804 555 0139",
	location: "Richmond, Virginia",
	details: [
		{ icon: "", label: "Citizenship", text: "United States" },
		{ icon: "", label: "CPA license", text: "Virginia, active" },
		{ icon: "", label: "Notice period", text: "30 days" },
		{ icon: "", label: "Work preference", text: "On-site or hybrid" },
	],
	summary:
		"**Accountant with nine years in audit and corporate finance**, now running month-end close and tax for a steel maker with $64 million in annual revenue. Careful, fluent in SAP and Excel, and ready to serve a state agency.",
	experience: [
		{
			company: "Rockfish Bend Steel",
			position: "Senior Accountant",
			location: "Richmond",
			period: "Jan 2023 – Present",
			bullets: [
				"Lead month-end close for three business units; cut closing time from 12 to 6 working days.",
				"Prepare monthly sales and use tax and quarterly payroll tax returns in four states, with zero late filings in two years.",
			],
		},
		{
			company: "Rockfish Bend Steel",
			position: "Staff Accountant",
			location: "Richmond",
			period: "Aug 2020 – Dec 2022",
			bullets: [
				"Reconciled 14 bank accounts and supplier ledgers each month; cleared $230,000 in long-unmatched items.",
			],
		},
		{
			company: "Garrett, Lowe & Associates, CPAs",
			position: "Junior Auditor",
			location: "Norfolk",
			period: "Sep 2017 – Jul 2020",
			bullets: [
				"Audited 20+ clients in manufacturing, wholesale and credit unions; drafted workpapers and management letters.",
			],
		},
	],
	education: [
		{
			school: "Virginia Commonwealth University",
			degree: "Bachelor of Science",
			area: "Accounting",
			grade: "GPA 3.58",
			location: "Richmond",
			period: "2013 – 2017",
			description:
				"Senior thesis: The effect of tax planning on earnings management in listed manufacturing companies.",
		},
	],
	volunteer: [
		{
			organization: "Richmond Money Basics",
			location: "",
			period: "2019 – Present",
			description:
				"Volunteer trainer: teach household budgeting and bookkeeping to small traders; 300+ participants in 25 sessions.",
		},
	],
	certifications: [
		{ title: "Certified Public Accountant", issuer: "Virginia Board of Accountancy", date: "2019" },
		{ title: "MOS Excel Expert", issuer: "Microsoft", date: "2021" },
		{ title: "SAP Finance for End Users", issuer: "Old Dominion Business Institute", date: "2022" },
	],
	skills: [
		{ name: "Accounting", keywords: ["Month-end close", "US GAAP", "Reconciliation"] },
		{ name: "Tax", keywords: ["Sales & use tax", "Payroll tax", "Form 1120"] },
		{ name: "Tools", keywords: ["SAP S/4HANA", "QuickBooks", "Excel", "Power BI"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "Spanish", fluency: "Intermediate", level: 0 },
		{ language: "American Sign Language", fluency: "Basic", level: 0 },
	],
	titles: { volunteer: "Community Service" },
	columns: { certifications: 3, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
