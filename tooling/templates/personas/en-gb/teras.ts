import type { Persona } from "../persona";

/** Teras: an accounting graduate applying to a graduate scheme in Exeter. */
export const teras: Persona = {
	name: "Lucy Trelawny",
	headline: "Accounting Graduate · Graduate Scheme Application",
	email: "lucy.trelawny@example.com",
	phone: "07700 900432",
	location: "Exeter, Devon",
	details: [
		{
			icon: "",
			label: "Available from",
			text: "January 2027",
		},
		{
			icon: "",
			label: "Location",
			text: "Anywhere in the UK",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/lucy-trelawny-acc",
			link: "https://example.com",
		},
	],
	summary:
		"**Accounting graduate (First-class honours) applying to a public sector finance graduate scheme.** On a six-month audit placement I checked records, read financial statements and kept working papers up to date. I am careful and like taking on responsibility, such as serving as society treasurer.",
	education: [
		{
			school: "University of Exeter",
			degree: "BSc (Hons)",
			area: "Accounting and Finance",
			grade: "First-class honours",
			location: "Exeter",
			period: "Sep 2022 – Jun 2026",
		},
	],
	experience: [
		{
			company: "Haldon Pryce & Co.",
			position: "Audit Placement Student",
			location: "Plymouth",
			period: "Feb 2025 – Jul 2025",
			bullets: [
				"Checked over 600 sales and purchase records for five clients in hospitality, retail and farming.",
				"Prepared fixed asset and debtor schedules; found £14,000 of missed depreciation.",
			],
		},
		{
			company: "University of Exeter",
			position: "Peer Tutor, Introductory Accounting",
			location: "Exeter",
			period: "Oct 2024 – Feb 2025",
			bullets: ["Ran weekly tutorials for 90 first-year students and marked 350 exercises."],
		},
	],
	volunteer: [
		{
			organization: "Accounting and Finance Society",
			location: "Exeter",
			period: "2024 – 2025",
			description: "Treasurer: managed a £16,000 budget for 14 events, clean audit.",
		},
		{
			organization: "Exe Valley Tax Help",
			location: "Exeter",
			period: "2024 – 2025",
			description: "Volunteer helping 140 sole traders with Self Assessment returns over two years.",
		},
	],
	skills: [
		{
			name: "Accounting",
			keywords: ["IFRS", "FRS 102", "Financial statements"],
		},
		{
			name: "Tax",
			keywords: ["VAT", "PAYE", "Self Assessment"],
		},
		{
			name: "Tools",
			keywords: ["Excel", "Xero", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Introduction to Income Tax and VAT",
			issuer: "Haldon Business College",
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
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "French",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Spanish",
			fluency: "Good",
			level: 3,
		},
	],
	awards: [
		{
			title: "Winner, Financial Reporting Case Competition",
			awarder: "Young Accountants' Forum",
			date: "2025",
		},
		{
			title: "Academic Excellence Bursary",
			awarder: "Tamar Education Foundation",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Involvement & Volunteering",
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
