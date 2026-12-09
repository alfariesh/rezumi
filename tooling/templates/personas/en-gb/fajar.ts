import type { Persona } from "../persona";

/** Fajar: a communications graduate in Bournemouth. */
export const fajar: Persona = {
	name: "Amber Whitehead",
	headline: "Communications Graduate · PR & Content",
	email: "amber.whitehead@example.com",
	phone: "07700 900442",
	location: "Bournemouth",
	website: {
		url: "https://example.com",
		label: "amberwhitehead.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/amber-whitehead-pr",
			link: "https://example.com",
		},
	],
	summary:
		"**Communications graduate looking for a first role in PR or content.** Through a placement and part-time work I have written press releases that actually ran, built content calendars and analysed the results. Four years in student media made me quick with deadlines, interviews and short-form video.",
	education: [
		{
			school: "Bournemouth University",
			degree: "BA (Hons)",
			area: "Public Relations",
			grade: "First-class honours",
			location: "Bournemouth",
			period: "2022 – 2026",
			description: "Dissertation: How councils answer complaints on Instagram, a content analysis of 2,400 comments.",
		},
	],
	experience: [
		{
			company: "Sea Holly Agency",
			position: "Part-time PR & Content Assistant",
			location: "Poole (hybrid)",
			period: "Oct 2025 – Mar 2026",
			bullets: [
				"Wrote 18 press releases for four food and travel clients; 12 picked up by local and national media.",
				"Built a weekly media cuttings report of over 300 articles.",
				"Helped run a product launch with 120 guests and 35 journalists.",
			],
		},
		{
			company: "Greenwood Trails",
			position: "Social Media Intern",
			location: "Wareham",
			period: "Jun 2025 – Aug 2025",
			bullets: [
				"Planned a three-month Instagram and TikTok calendar; from 8,000 to 21,000 followers.",
				"Edited 30 short videos; one waterfall clip reached 1.2 million views.",
			],
		},
	],
	volunteer: [
		{
			organization: "The Pier Post (student newspaper)",
			location: "Bournemouth",
			period: "2023 – 2026",
			description:
				"Editor-in-chief (2025): led 24 writers, published 140 articles and grew the site to 45,000 monthly readers.",
		},
		{
			organization: "Undercliff Student Radio",
			location: "Bournemouth",
			period: "2022 – 2024",
			description: "Hosted and produced a weekly talk show: 52 episodes, 9,000 podcast downloads.",
		},
	],
	skills: [
		{
			name: "PR",
			keywords: ["Press releases", "Media monitoring", "Events"],
		},
		{
			name: "Content",
			keywords: ["Copywriting", "Short-form video", "Content calendars"],
		},
		{
			name: "Tools",
			keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"],
		},
	],
	certifications: [
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2025",
		},
		{
			title: "Content Marketing Certification",
			issuer: "HubSpot Academy",
			date: "2026",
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
			fluency: "Fluent",
			level: 4,
		},
	],
	interests: [
		{
			name: "Podcasts",
		},
		{
			name: "Street photography",
		},
		{
			name: "Baking",
		},
	],
	titles: {
		volunteer: "Student Media",
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
