import type { Persona } from "../../templates/personas/persona";

/** Meridian, the default: a product manager at a payments company. */
export const nadia: Persona = {
	photo: "meridian.jpg",
	name: "Nadia Rahmawati",
	headline: "Senior Product Manager · Payments",
	email: "nadia.rahmawati@email.com",
	phone: "+62 812 5550 1824",
	location: "Jakarta, Indonesia",
	website: { url: "https://nadiarahmawati.id", label: "nadiarahmawati.id" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/nadiarahmawati", link: "https://linkedin.com/in/nadiarahmawati" },
	],
	summary:
		"**Product manager with eight years in digital payments**, from merchant onboarding to QR checkout used by 4 million people a month. I turn research and data into roadmaps engineers trust, and I ship in small, measured steps.",
	experience: [
		{
			company: "Kilau Pay",
			position: "Senior Product Manager",
			location: "Jakarta",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead the QR checkout squad of 11 engineers and designers; raised payment success from 91% to 97.5% in four quarters.",
				"Launched split bills and saved cards, now 18% of monthly transaction volume.",
				"Set up a weekly experiment review with data science; 40+ A/B tests a year with written decisions.",
			],
		},
		{
			company: "Kilau Pay",
			position: "Product Manager, Merchant Platform",
			location: "Jakarta",
			period: "Jan 2019 – Feb 2022",
			bullets: [
				"Cut merchant onboarding from five days to under one hour with automated document checks.",
				"Grew active small merchants from 60,000 to 310,000 with a self-serve dashboard in Indonesian and English.",
			],
		},
		{
			company: "Rantai Logistik",
			position: "Associate Product Manager",
			location: "Bandung",
			period: "Jul 2016 – Dec 2018",
			bullets: ["Shipped live courier tracking for 1,200 drivers, reducing “where is my parcel” calls by a third."],
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Bachelor of Engineering",
			area: "Industrial Engineering",
			grade: "GPA 3.71",
			location: "Bandung",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Product",
			keywords: ["Discovery", "Roadmapping", "Pricing", "OKR"],
		},
		{ name: "Data", keywords: ["SQL", "A/B testing", "Amplitude", "Looker"] },
		{ name: "Delivery", keywords: ["Scrum", "Writing specs", "Figma"] },
	],
	certifications: [
		{ title: "Certified Scrum Product Owner", issuer: "Scrum Alliance", date: "2021" },
		{
			title: "Payments Risk Management",
			issuer: "Akademi Pembayaran Nusantara",
			date: "2023",
		},
	],
	languages: [
		{ language: "Indonesian", fluency: "Native", level: 5 },
		{ language: "English", fluency: "Professional", level: 4 },
	],
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "certifications", "languages"],
	},
	columns: { skills: 3, certifications: 2, languages: 2 },
};
