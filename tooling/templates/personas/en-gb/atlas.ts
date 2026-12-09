import type { Persona } from "../persona";

/** Atlas: a UX researcher at a farm marketplace in Bristol. */
export const atlas: Persona = {
	name: "Megan Pritchard",
	headline: "Senior UX Researcher · Product Design",
	email: "megan.pritchard@example.com",
	phone: "0117 496 0118",
	location: "Bristol",
	website: {
		url: "https://example.com",
		label: "meganpritchard.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/megan-pritchard-ux",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/megan-pritchard-ux",
			link: "https://example.com",
		},
	],
	summary:
		"**UX researcher and product designer with eight years in consumer and farming apps.** I plan studies that answer real product questions, run them in the field with growers, buyers and drivers, and turn them into flows the team builds in the same quarter.",
	experience: [
		{
			company: "Harrowfield Market",
			position: "Senior UX Researcher",
			location: "Bristol",
			period: "May 2022 – Present",
			bullets: [
				"Research for the grower and buyer apps (450,000 monthly users); over 60 interviews and usability tests a year.",
				"Redesigned on-farm quotes with voice and photo input; 38% more quotes completed.",
				"Built a library of 300 findings, now the starting point for every product brief.",
			],
		},
		{
			company: "Studio Ashgrove",
			position: "Product Designer",
			location: "Bristol",
			period: "Feb 2019 – Apr 2022",
			bullets: [
				"Designed web and app products for 14 clients in retail, health and education.",
				"Built a design system in Figma; first prototypes in eight days rather than three weeks.",
			],
		},
		{
			company: "Kilnyard Roasters",
			position: "UI/UX Designer",
			location: "Bath",
			period: "Aug 2017 – Jan 2019",
			bullets: [
				"Designed an ordering app for 40 cafés; app orders reached 30% of sales.",
				"Ran the company's first usability tests with 20 baristas and regulars.",
			],
		},
	],
	projects: [
		{
			name: "Delivery Driver Safety Study",
			period: "2023",
			description: "Four-week diary study with 24 drivers; the basis of the rest-break alerts in use today.",
		},
		{
			name: "Farmers' Market Price Check",
			period: "2021",
			description: "Personal case study: price comparison for stallholders, tested at three Bristol markets.",
		},
	],
	education: [
		{
			school: "University of the West of England",
			degree: "BA (Hons)",
			area: "Interaction Design",
			grade: "First-class honours",
			location: "Bristol",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Research",
			keywords: ["Interviews", "Usability testing", "Diary studies", "Surveys"],
		},
		{
			name: "Design",
			keywords: ["Interaction design", "Prototyping", "Design systems"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Maze", "Dovetail", "Notion"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Welsh",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Spanish",
			fluency: "Intermediate",
			level: 3,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "languages"],
	},
};
