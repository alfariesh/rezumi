import type { Persona } from "../persona";

/** Meridian, the default: a product manager at a payments company in Toronto. */
export const meridian: Persona = {
	name: "Maya Thompson",
	headline: "Senior Product Manager · Payments",
	email: "maya.thompson@example.com",
	phone: "+1 416 555 0142",
	location: "Toronto, Canada",
	website: { url: "https://example.com", label: "mayathompson.example" },
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/maya-thompson-pm", link: "https://example.com" }],
	summary:
		"**Product manager with eight years in digital payments**, from merchant onboarding to a checkout used by 4 million people a month. I turn research and data into roadmaps engineers trust, and I ship in small, measured steps.",
	experience: [
		{
			company: "Coppertill",
			position: "Senior Product Manager",
			location: "Toronto",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead the checkout squad of 11 engineers and designers; raised payment success from 91% to 97.5% in a year.",
				"Launched split bills and saved cards, now 18% of monthly transaction volume.",
				"Set up a weekly experiment review with data science; 40+ A/B tests a year with written decisions.",
			],
		},
		{
			company: "Coppertill",
			position: "Product Manager, Merchant Platform",
			location: "Toronto",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Cut merchant onboarding from five days to under one hour with automated document checks.",
				"Grew active small merchants from 60,000 to 310,000 with a self-serve dashboard in English and French.",
			],
		},
		{
			company: "Mapleline Freight",
			position: "Associate Product Manager",
			location: "Waterloo",
			period: "Jul 2016 – Dec 2018",
			bullets: ["Shipped live delivery tracking for 1,200 drivers, reducing “where is my parcel” calls by a third."],
		},
	],
	education: [
		{
			school: "University of Waterloo",
			degree: "Bachelor of Applied Science",
			area: "Systems Design Engineering",
			grade: "GPA 3.7",
			location: "Waterloo",
			period: "2012 – 2016",
		},
	],
	skills: [
		{ name: "Product", keywords: ["Discovery", "Roadmapping", "Pricing", "OKRs"] },
		{ name: "Data", keywords: ["SQL", "A/B testing", "Amplitude", "Looker"] },
		{ name: "Delivery", keywords: ["Scrum", "Writing specs", "Figma"] },
	],
	certifications: [
		{ title: "Certified Scrum Product Owner", issuer: "Scrum Alliance", date: "2021" },
		{ title: "Payments Risk Management", issuer: "Northern Payments Academy", date: "2023" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "French", fluency: "Professional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
	columns: { skills: 3, certifications: 2, languages: 2 },
};
