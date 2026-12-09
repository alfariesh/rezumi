import type { Persona } from "../persona";

/** Jejak: an engineering manager in Minneapolis whose career reads as a path, from intern to manager. */
export const jejak: Persona = {
	name: "Rachel Lindqvist",
	headline: "Engineering Manager · Agritech Platform",
	email: "rachel.lindqvist@example.com",
	phone: "+1 612 555 0107",
	location: "Minneapolis, Minnesota",
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/rachel-lindqvist-eng", link: "https://example.com" },
		{ icon: "github", text: "github.com/rachel-lindqvist-eng", link: "https://example.com" },
	],
	summary:
		"**Engineering manager who started as an intern writing SQL reports** and grew through backend, platform and team leadership. I lead two squads building the ordering and payout systems behind 48,000 farmers, and I care about calm releases, clear ownership and engineers who keep growing.",
	experience: [
		{
			company: "Furrow & Main",
			position: "Engineering Manager",
			location: "Minneapolis",
			period: "Jan 2023 – Present",
			bullets: [
				"Lead 14 engineers in two squads owning farmer ordering and payouts.",
				"Raised deploys from once a week to 30 a week while cutting the change failure rate from 14% to 4%.",
				"Hired nine engineers and promoted four; one-year retention at 93%.",
			],
		},
		{
			company: "Furrow & Main",
			position: "Senior Software Engineer",
			location: "Minneapolis",
			period: "Mar 2021 – Dec 2022",
			bullets: [
				"Rebuilt farmer payouts in Go with idempotent jobs; failed transfers dropped from 2.1% to 0.2%.",
				"Moved 22 services from a single VM to Kubernetes with zero downtime.",
			],
		},
		{
			company: "Openshelf Digital",
			position: "Senior Software Engineer",
			location: "Minneapolis",
			period: "Jul 2018 – Feb 2021",
			bullets: [
				"Owned e-book search over 2 million titles; p95 latency from 900 to 120 ms.",
				"Split a monolith into five services; three teams now release independently.",
				"Mentored six junior engineers and started the team’s written design reviews.",
			],
		},
		{
			company: "Larkfield Data Systems",
			position: "Software Engineer",
			location: "Saint Paul",
			period: "Aug 2015 – Jun 2018",
			bullets: [
				"Built Java and PostgreSQL APIs for school-enrollment systems in 11 cities.",
				"Wrote the team’s first automated tests, with 70% coverage on core modules.",
			],
		},
		{
			company: "Larkfield Data Systems",
			position: "Software Engineering Intern",
			location: "Saint Paul",
			period: "Jan 2015 – Jul 2015",
			bullets: ["Automated 12 monthly SQL reports, saving analysts two days a month."],
		},
	],
	education: [
		{
			school: "University of Minnesota",
			degree: "Master of Science",
			area: "Software Engineering (part-time)",
			grade: "GPA 3.81",
			location: "Minneapolis",
			period: "2019 – 2021",
		},
		{
			school: "Iowa State University",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "GPA 3.58",
			location: "Ames, Iowa",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Engineering", keywords: ["Go", "Java", "PostgreSQL", "Kafka", "Kubernetes", "AWS"] },
		{ name: "Leadership", keywords: ["Hiring", "Career ladders", "Incident reviews", "OKRs"] },
		{ name: "Delivery", keywords: ["Scrum", "DORA metrics", "Roadmapping"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Swedish", fluency: "Professional", level: 4 },
		{ language: "Spanish", fluency: "Conversational", level: 3 },
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2020" },
		{ title: "Certified Kubernetes Application Developer", issuer: "The Linux Foundation", date: "2022" },
		{ title: "Professional Scrum Master I", issuer: "Scrum.org", date: "2023" },
	],
	volunteer: [
		{
			organization: "Twin Cities Women Who Build",
			location: "Minneapolis",
			period: "2019 – Present",
			description: "Volunteer mentor; helped 40 career-switching women land first engineering jobs.",
		},
	],
	interests: [{ name: "Bouldering" }, { name: "Teaching kids to code" }, { name: "Cross-country skiing" }],
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["skills", "languages", "certifications", "interests"],
	},
};
