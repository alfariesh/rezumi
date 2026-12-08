import type { Persona } from "../persona";

/** Fajar: a communication graduate in Wisconsin looking for a first role in public relations or content. */
export const fajar: Persona = {
	name: "Lily Andersen",
	headline: "Communication Graduate · PR & Content",
	email: "lily.andersen@example.com",
	phone: "+1 608 555 0113",
	location: "Madison, Wisconsin",
	website: { url: "https://example.com", label: "lilyandersen.example" },
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/lily-andersen-pr", link: "https://example.com" }],
	summary:
		"**Communication graduate ready for a first role in public relations or content.** Two internships taught me to write press releases that editors actually run, plan social media calendars and read the numbers behind a post. Four years in campus media made me quick with deadlines, interviews and short video.",
	education: [
		{
			school: "University of Wisconsin–Madison",
			degree: "Bachelor of Arts",
			area: "Journalism and Strategic Communication",
			grade: "GPA 3.72 / 4.00",
			location: "Madison",
			period: "Sep 2022 – May 2026",
			description: "Thesis: how city governments answer complaints on Instagram, a content analysis of 2,400 comments.",
		},
	],
	experience: [
		{
			company: "Bluestem Communications",
			position: "PR & Content Intern",
			location: "Milwaukee (hybrid)",
			period: "Jan 2026 – May 2026",
			bullets: [
				"Drafted 18 press releases for four food and tourism clients; 12 were picked up by regional and national media.",
				"Built a weekly media-monitoring report covering 300+ articles, now used by the account team.",
				"Helped run a product launch for 120 guests and 35 journalists.",
			],
		},
		{
			company: "Northwoods Trips",
			position: "Social Media Intern",
			location: "Madison",
			period: "Jun 2025 – Aug 2025",
			bullets: [
				"Planned and wrote a three-month Instagram and TikTok calendar; followers grew from 8,000 to 21,000.",
				"Edited 30 short videos; a reel on a Wisconsin waterfall got 1.2 million views.",
			],
		},
	],
	volunteer: [
		{
			organization: "The Lakeside Dialogue, student paper",
			location: "Madison",
			period: "2023 – 2026",
			description:
				"Editor-in-chief (2025): led 24 reporters, published 140 stories and grew the website to 45,000 monthly readers.",
		},
		{
			organization: "Campus Wave Radio",
			location: "Madison",
			period: "2022 – 2024",
			description: "Host and producer of a weekly talk show on student life: 52 episodes and 9,000 podcast plays.",
		},
	],
	skills: [
		{ name: "Public relations", keywords: ["Press releases", "Media monitoring", "Event support"] },
		{ name: "Content", keywords: ["Copywriting", "Short video", "Social media planning"] },
		{ name: "Tools", keywords: ["Canva", "CapCut", "Meta Business Suite", "Google Analytics"] },
	],
	certifications: [
		{ title: "Google Digital Marketing & E-commerce Certificate", issuer: "Google", date: "2025" },
		{ title: "Content Marketing Certification", issuer: "HubSpot Academy", date: "2026" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Danish", fluency: "Conversational", level: 3 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
	],
	interests: [{ name: "Podcasting" }, { name: "Street photography" }, { name: "Baking" }],
	titles: { volunteer: "Campus Media" },
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
