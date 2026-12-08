import type { Persona } from "../persona";

/** Teras, the friendly formal page: a fresh accounting graduate in Cork applying for a semi-state company's graduate program. */
export const teras: Persona = {
	name: "Hannah Doyle",
	headline: "Accounting Graduate · Graduate Program Candidate",
	email: "hannah.doyle@example.com",
	phone: "+353 20 915 3862",
	location: "Cork, Ireland",
	details: [
		{ icon: "", label: "Available from", text: "January 2027" },
		{ icon: "", label: "Work rights", text: "Ireland and EU" },
		{ icon: "linkedin-02", text: "linkedin.com/in/hannah-doyle-accounts", link: "https://example.com" },
	],
	summary:
		"**Accounting graduate (first-class honors) ready to start a career in a semi-state company.** A six-month audit placement taught me to test transactions, read financial statements and keep working papers tidy on deadline. Careful, honest and used to leading teams, from a student society’s treasury to tax-filing help for small businesses.",
	education: [
		{
			school: "University College Cork",
			degree: "Bachelor of Science",
			area: "Accounting",
			grade: "First-class honors",
			location: "Cork",
			period: "Sep 2022 – Jun 2026",
		},
	],
	experience: [
		{
			company: "Kinsella, Roche & Partners",
			position: "Audit Intern (university placement)",
			location: "Cork",
			period: "Feb 2025 – Jul 2025",
			bullets: [
				"Tested 600+ sales and purchase transactions for 5 clients in hospitality, retail and farming cooperatives.",
				"Prepared fixed-asset and receivables working papers; found €18,000 in unrecorded depreciation at a hotel client.",
			],
		},
		{
			company: "University College Cork",
			position: "Peer Tutor, Introduction to Accounting",
			location: "Cork",
			period: "Sep 2024 – Jan 2025",
			bullets: ["Ran weekly tutorials for 90 first-year students and marked 350 assignments in one semester."],
		},
	],
	volunteer: [
		{
			organization: "Student Accounting Society",
			location: "Cork",
			period: "2024 – 2025",
			description:
				"Treasurer: managed a €21,000 budget for 14 events and closed the term with no internal audit findings.",
		},
		{
			organization: "Lee Valley Tax Help Desk",
			location: "Cork",
			period: "2024 – 2025",
			description:
				"Volunteer: helped 140 small-business owners file their annual tax returns online during two filing seasons.",
		},
	],
	skills: [
		{ name: "Accounting", keywords: ["IFRS", "Financial statements", "Reconciliation"] },
		{ name: "Tax", keywords: ["PAYE", "VAT", "Income tax", "ROS"] },
		{ name: "Tools", keywords: ["Excel", "Sage", "Google Sheets"] },
	],
	certifications: [
		{ title: "Payroll and VAT Essentials", issuer: "Munster Business Institute", date: "2025" },
		{ title: "Microsoft Office Specialist: Excel Associate", issuer: "Microsoft", date: "2024" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Irish", fluency: "Fluent", level: 5 },
		{ language: "Spanish", fluency: "Conversational", level: 3 },
	],
	awards: [
		{ title: "1st place, National Student Accounting Challenge", awarder: "Young Accountants Forum", date: "2025" },
		{ title: "Academic Excellence Scholarship", awarder: "Blackwater Education Trust", date: "2023 – 2026" },
	],
	titles: { volunteer: "Societies & Volunteering" },
	columns: { volunteer: 2, skills: 3, certifications: 2, languages: 3, awards: 2 },
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
