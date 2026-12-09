import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Leeds. */
export const meridian: Persona = {
	name: "Priya Chauhan",
	headline: "Senior Product Manager · Digital Payments",
	email: "priya.chauhan@example.com",
	phone: "0113 496 0142",
	location: "Leeds",
	website: {
		url: "https://example.com",
		label: "priyachauhan.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/priya-chauhan-pm",
			link: "https://example.com",
		},
	],
	summary:
		"**Product manager with eight years in digital payments**, from merchant onboarding to a checkout used by 4 million people a month. I build roadmaps from user research and data, bring engineering teams with me, and ship in small, measurable steps.",
	experience: [
		{
			company: "Tallyburn Pay",
			position: "Senior Product Manager",
			location: "Leeds",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead an 11-person checkout team; payment success rate up from 91% to 97.5% in a year.",
				"Introduced split bills and saved cards, now 18% of monthly transaction value.",
				"Set up a weekly experiment review with data science: over 40 A/B tests a year.",
			],
		},
		{
			company: "Tallyburn Pay",
			position: "Product Manager, Merchant Platform",
			location: "Leeds",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Cut merchant onboarding from five days to under an hour with automated document checks.",
				"Grew active small merchants from 60,000 to 310,000 through a self-serve dashboard.",
			],
		},
		{
			company: "Kestrelgate Couriers",
			position: "Associate Product Manager",
			location: "Bradford",
			period: "Jul 2016 – Dec 2018",
			bullets: ["Launched live tracking for 1,200 drivers; delivery status enquiries fell by a third."],
		},
	],
	education: [
		{
			school: "University of Sheffield",
			degree: "BEng (Hons)",
			area: "Mechanical Engineering",
			grade: "First-class honours",
			location: "Sheffield",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Product",
			keywords: ["Discovery", "Roadmapping", "Pricing", "OKRs"],
		},
		{
			name: "Data",
			keywords: ["SQL", "A/B testing", "Amplitude", "Looker"],
		},
		{
			name: "Delivery",
			keywords: ["Scrum", "Specifications", "Figma"],
		},
	],
	certifications: [
		{
			title: "Certified Scrum Product Owner",
			issuer: "Scrum Alliance",
			date: "2021",
		},
		{
			title: "Payments Risk Management",
			issuer: "Northgate Payments Academy",
			date: "2023",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Gujarati",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "Hindi",
			fluency: "Conversational",
			level: 3,
		},
	],
	columns: {
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
