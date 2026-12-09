import type { Persona } from "../persona";
import { iconDesignOf } from "@rezumi/schema/resume/data";

/** Vector, for developers: a backend engineer at a commerce company in Seattle, with tool logos on the stack chips. */
export const vector: Persona = {
	name: "Arjun Nair",
	headline: "Senior Backend Engineer · Payments & Order Systems",
	email: "arjun.nair@example.com",
	phone: "+1 206 555 0151",
	location: "Seattle, Washington",
	website: { url: "https://example.com", label: "arjunnair.example" },
	details: [
		{ icon: "github", text: "github.com/arjun-nair-backend", link: "https://example.com" },
		{ icon: "linkedin-02", text: "linkedin.com/in/arjun-nair-backend", link: "https://example.com" },
	],
	summary:
		"**Backend engineer with seven years building order, payment and logistics services** in TypeScript and Java. I design APIs that stay fast at peak traffic and keep money flows correct with idempotent, tested code.",
	skills: [
		{ name: "Languages", keywords: ["TypeScript", "Java", "Python", "SQL", "Bash"] },
		{ name: "Data & cloud", keywords: ["PostgreSQL", "MySQL", "AWS Lambda"] },
		{ name: "Tooling", keywords: ["Git", "GitHub", "GitLab", "npm", "Visual Studio Code"] },
		{ name: "Frontend & team", keywords: ["React", "Tailwind CSS", "Figma", "Notion", "Slack"] },
	],
	experience: [
		{
			company: "Harborline Commerce",
			position: "Senior Backend Engineer",
			location: "Seattle",
			period: "Jan 2024 – Present",
			bullets: [
				"Lead 5 engineers on the checkout and payment services, which handle 1.8 million orders a day at peak.",
				"Split the order monolith into 6 Node.js services on Kafka; p99 latency fell from 1.2 s to 280 ms.",
				"Introduced idempotency keys and a reconciliation job; duplicate charges dropped to zero and refunds by 37%.",
			],
		},
		{
			company: "Harborline Commerce",
			position: "Backend Engineer",
			location: "Seattle",
			period: "Feb 2021 – Dec 2023",
			bullets: [
				"Built the Java promotions engine: 12,000 campaigns a month and flash sales for 300,000 concurrent users.",
				"Moved nightly reports to AWS Lambda and cut their infrastructure cost by 62%.",
			],
		},
		{
			company: "Ferrypost Couriers",
			position: "Software Engineer",
			location: "Portland",
			period: "Aug 2019 – Jan 2021",
			bullets: ["Wrote the shipment-tracking API in TypeScript used by 40 partner couriers; kept uptime at 99.95%."],
		},
	],
	projects: [
		{
			name: "lineup-queue",
			period: "2022 – Present",
			website: { url: "https://example.com", label: "github.com/arjun-nair-backend/lineup-queue" },
			description:
				"PostgreSQL-backed job queue for TypeScript with retries and scheduling; 1,400 stars, 30 contributors.",
		},
		{
			name: "exact-cents",
			period: "2020",
			description: "Exact money arithmetic and currency formatting; 9,000 weekly downloads on npm.",
		},
	],
	education: [
		{
			school: "University of Illinois Urbana-Champaign",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "GPA 3.62",
			location: "Urbana",
			period: "2015 – 2019",
		},
	],
	certifications: [
		{ title: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2023" },
		{ title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", date: "2022" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "Malayalam", fluency: "Fluent", level: 0 },
	],
	columns: { skills: 2, certifications: 2, languages: 2 },
	layout: {
		main: ["summary", "skills", "experience", "projects", "education"],
		sidebar: ["certifications", "languages"],
	},
	finish: (data) => {
		data.metadata.design.icons = { ...iconDesignOf(data.metadata.design), logos: true };
	},
};
