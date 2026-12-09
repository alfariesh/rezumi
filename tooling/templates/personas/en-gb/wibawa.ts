import type { Persona } from "../persona";

/** Wibawa: an accountant applying to a public employer in Nottingham. */
export const wibawa: Persona = {
	name: "Daniel Okafor",
	headline: "Senior Accountant · Finance & Tax",
	email: "daniel.okafor@example.com",
	phone: "0115 496 0315",
	location: "Nottingham",
	details: [
		{
			icon: "",
			label: "Right to work",
			text: "UK citizen",
		},
		{
			icon: "",
			label: "Notice period",
			text: "1 month",
		},
		{
			icon: "",
			label: "Driving licence",
			text: "Full UK",
		},
		{
			icon: "",
			label: "Professional body",
			text: "ICAEW",
		},
	],
	summary:
		"**Chartered accountant with nine years in audit and corporate finance**; strong on SAP and Sage, now looking to move into the NHS.",
	experience: [
		{
			company: "Trentvale Steel Ltd",
			position: "Senior Accountant",
			location: "Nottingham",
			period: "Jan 2023 – Present",
			bullets: [
				"Run month-end for three divisions; close cut from 12 to 6 working days.",
				"Prepare VAT returns and monthly PAYE on time, two years without a late filing.",
			],
		},
		{
			company: "Trentvale Steel Ltd",
			position: "Assistant Accountant",
			location: "Nottingham",
			period: "Aug 2020 – Dec 2022",
			bullets: ["Reconciled 14 bank and supplier accounts monthly; cleared £180,000 of old balances."],
		},
		{
			company: "Selby Marsh & Co.",
			position: "Audit Senior",
			location: "Derby",
			period: "Sep 2017 – Jul 2020",
			bullets: ["Annual statutory audits for over 20 clients in manufacturing, wholesale and charities."],
		},
	],
	education: [
		{
			school: "University of Nottingham",
			degree: "BA (Hons)",
			area: "Accounting and Finance",
			grade: "2:1",
			location: "Nottingham",
			period: "2013 – 2017",
		},
	],
	volunteer: [
		{
			organization: "Money Sense Community Network",
			location: "",
			period: "2019 – Present",
			description: "Volunteer trainer in household budgeting and bookkeeping; over 300 people across 25 courses.",
		},
	],
	certifications: [
		{
			title: "Chartered Accountant, ACA",
			issuer: "ICAEW",
			date: "2022",
		},
		{
			title: "MOS Excel Expert",
			issuer: "Microsoft",
			date: "2021",
		},
		{
			title: "SAP Financial Accounting",
			issuer: "Wollaton Finance College",
			date: "2020",
		},
	],
	skills: [
		{
			name: "Accounting",
			keywords: ["Month-end close", "FRS 102", "Reconciliations"],
		},
		{
			name: "Tax",
			keywords: ["VAT", "PAYE", "Corporation Tax"],
		},
		{
			name: "Tools",
			keywords: ["SAP S/4HANA", "Sage 200", "Excel", "Power BI"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 0,
		},
		{
			language: "Igbo",
			fluency: "Good",
			level: 0,
		},
		{
			language: "French",
			fluency: "Basic",
			level: 0,
		},
	],
	titles: {
		volunteer: "Volunteering",
	},
	columns: {
		certifications: 3,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer", "certifications"],
		sidebar: ["skills", "languages"],
	},
};
