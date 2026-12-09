import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector: a backend engineer in Manchester. */
export const vector: Persona = {
	name: "Tomasz Wiśniewski",
	headline: "Senior Backend Engineer · Payments & Order Systems",
	email: "tomasz.wisniewski@example.com",
	phone: "0161 496 0151",
	location: "Manchester",
	website: {
		url: "https://example.com",
		label: "tomaszwisniewski.example",
	},
	details: [
		{
			icon: "github",
			text: "github.com/tomasz-wisniewski-dev",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/tomasz-wisniewski-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Backend engineer with seven years building order, payment and logistics systems** in TypeScript and Java. My APIs stay fast when traffic peaks.",
	skills: [
		{
			name: "Languages",
			keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"],
		},
		{
			name: "Data & Cloud",
			keywords: ["PostgreSQL", "MySQL", "AWS Lambda"],
		},
		{
			name: "Tools",
			keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"],
		},
		{
			name: "Frontend & Team",
			keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"],
		},
	],
	experience: [
		{
			company: "Basketwell Commerce",
			position: "Senior Backend Engineer",
			location: "Manchester",
			period: "Jan 2024 – Present",
			bullets: [
				"Tech lead for 5 engineers on checkout and payments, up to 1.8 million orders a day.",
				"Split the order monolith into 6 Node.js services on Kafka; p99 down from 1.2 s to 280 ms.",
				"Idempotency keys and reconciliation jobs; no more double charges.",
			],
		},
		{
			company: "Basketwell Commerce",
			position: "Backend Engineer",
			location: "Manchester",
			period: "Feb 2021 – Dec 2023",
			bullets: [
				"Built a promotions engine in Java: 12,000 campaigns a month, 300,000 concurrent users.",
				"Moved nightly reports to AWS Lambda; infrastructure costs down 62%.",
			],
		},
		{
			company: "Irwell Parcelpoint",
			position: "Software Engineer",
			location: "Salford",
			period: "Aug 2019 – Jan 2021",
			bullets: ["Parcel tracking API in TypeScript for 40 partner couriers, 99.95% uptime."],
		},
	],
	projects: [
		{
			name: "pg-workqueue",
			period: "2022 – Present",
			description: "A job queue for TypeScript built on PostgreSQL.",
			website: {
				url: "https://example.com",
				label: "github.com/tomasz-wisniewski-dev/pg-workqueue",
			},
		},
		{
			name: "exact-pence",
			period: "2020",
			description: "Exact money arithmetic and currency formatting; 9,000 npm downloads a week.",
		},
	],
	education: [
		{
			school: "University of Manchester",
			degree: "BSc (Hons)",
			area: "Software Engineering",
			grade: "First-class honours",
			location: "Manchester",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{
			title: "AWS Certified Solutions Architect – Associate",
			issuer: "Amazon Web Services",
			date: "2023",
		},
		{
			title: "AWS Certified Developer – Associate",
			issuer: "Amazon Web Services",
			date: "2022",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Fluent",
			level: 0,
		},
		{
			language: "Polish",
			fluency: "Native",
			level: 0,
		},
	],
	columns: {
		skills: 2,
		certifications: 2,
		languages: 2,
	},
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
