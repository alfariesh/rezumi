import type { Persona } from "../persona";

/** Jejak: an engineering manager at an agritech company in Reading. */
export const jejak: Persona = {
	name: "Charlotte Pemberton",
	headline: "Engineering Manager · Farming Platform",
	email: "charlotte.pemberton@example.com",
	phone: "0118 496 0721",
	location: "Reading",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/charlotte-pemberton-eng",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/charlotte-pemberton-eng",
			link: "https://example.com",
		},
	],
	summary:
		"**Engineering manager who started as an intern writing SQL reports** and came up through backend and platform work. I lead two teams handling orders and payments for 48,000 growers, with calm releases and clear ownership.",
	experience: [
		{
			company: "Seedbank Digital",
			position: "Engineering Manager",
			location: "Reading",
			period: "Jan 2023 – Present",
			bullets: [
				"14 engineers across two teams for orders and payments.",
				"From one to 30 deployments a week; change failure rate down from 14% to 4%.",
				"Hired nine people and promoted four; 93% stayed beyond a year.",
			],
		},
		{
			company: "Seedbank Digital",
			position: "Senior Software Engineer",
			location: "Reading",
			period: "Mar 2021 – Dec 2022",
			bullets: [
				"Rebuilt the payments system in Go; incorrect payments down from 2.1% to 0.2%.",
				"Moved 22 services to Kubernetes with zero downtime.",
			],
		},
		{
			company: "Shelfcloud Books",
			position: "Senior Software Engineer",
			location: "Oxford",
			period: "Jul 2018 – Feb 2021",
			bullets: [
				"Search across 2 million e-book titles; p95 down from 900 to 120 ms.",
				"Split the monolith into five services; three teams now release on their own.",
				"Mentored six junior engineers and started design reviews.",
			],
		},
		{
			company: "Pigeonhole Data Systems",
			position: "Software Engineer",
			location: "Swindon",
			period: "Aug 2015 – Jun 2018",
			bullets: [
				"Java and PostgreSQL APIs for school admissions in eleven local authorities.",
				"First automated tests, 70% coverage of core modules.",
			],
		},
		{
			company: "Pigeonhole Data Systems",
			position: "Software Engineering Intern",
			location: "Swindon",
			period: "Jan 2015 – Jul 2015",
			bullets: ["Automated 12 monthly SQL reports."],
		},
	],
	education: [
		{
			school: "University of Oxford",
			degree: "MSc",
			area: "Software Engineering (part-time)",
			grade: "Distinction",
			location: "Oxford",
			period: "2019 – 2021",
		},
		{
			school: "University of Bath",
			degree: "BSc (Hons)",
			area: "Computer Science",
			grade: "2:1",
			location: "Bath",
			period: "2011 – 2015",
		},
	],
	volunteer: [
		{
			organization: "Community Code Workshop",
			location: "Reading",
			period: "2019 – Present",
			description: "Mentor; supported 40 women changing careers into software development.",
		},
	],
	skills: [
		{
			name: "Technical",
			keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
		},
		{
			name: "Leadership",
			keywords: ["Hiring", "Career frameworks", "Incident reviews", "OKRs"],
		},
		{
			name: "Delivery",
			keywords: ["Scrum", "DORA metrics", "Roadmapping"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "German",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Spanish",
			fluency: "Good",
			level: 3,
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2020",
		},
		{
			title: "Certified Kubernetes Application Developer",
			issuer: "The Linux Foundation",
			date: "2022",
		},
		{
			title: "Professional Scrum Master I",
			issuer: "Scrum.org",
			date: "2023",
		},
	],
	interests: [
		{
			name: "Fell walking",
		},
		{
			name: "Coding clubs for children",
		},
		{
			name: "Cycling",
		},
	],
	titles: {
		volunteer: "Volunteering",
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
