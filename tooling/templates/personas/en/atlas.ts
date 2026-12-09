import type { Persona } from "../persona";

/** Atlas, the Swiss grid: a senior UX researcher and product designer at a farm-to-market company in Vancouver. */
export const atlas: Persona = {
	name: "Tessa Marlowe",
	headline: "Senior UX Researcher · Product Design",
	email: "tessa.marlowe@example.com",
	phone: "+1 604 555 0118",
	location: "Vancouver, Canada",
	website: { url: "https://example.com", label: "tessamarlowe.example" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/tessa-marlowe-ux", link: "https://example.com" },
		{ icon: "dribbble", text: "dribbble.com/tessa-marlowe-ux", link: "https://example.com" },
	],
	summary:
		"**UX researcher and product designer with eight years in consumer and agricultural apps.** I plan research that answers product questions, run it in the field with growers, buyers and drivers, and turn what we learn into flows the team can ship the same quarter.",
	experience: [
		{
			company: "Orchard Loop",
			position: "Senior UX Researcher",
			location: "Vancouver",
			period: "May 2022 – Present",
			bullets: [
				"Lead research for the grower and buyer apps (450,000 monthly users); run 60+ field interviews and usability sessions a year.",
				"Redesigned crop listing for growers in the field with voice and photo input; completed listings rose by 38%.",
				"Built a research repository of 300 tagged insights, now the first stop for every product brief.",
			],
		},
		{
			company: "Northline Studio",
			position: "Product Designer",
			location: "Vancouver",
			period: "Feb 2019 – Apr 2022",
			bullets: [
				"Designed web and mobile products for 14 clients in retail, health and education, from discovery to handoff.",
				"Created the studio’s design system in Figma, cutting the time to a first prototype from three weeks to eight days.",
			],
		},
		{
			company: "Driftlog Coffee",
			position: "UI/UX Designer",
			location: "Victoria",
			period: "Aug 2017 – Jan 2019",
			bullets: [
				"Designed the ordering app for a chain of 40 coffee shops; app orders grew to 30% of sales.",
				"Ran the company’s first usability tests with 20 baristas and regular customers.",
			],
		},
	],
	projects: [
		{
			name: "Driver safety study",
			period: "2023",
			description: "Diary study with 24 delivery drivers over four weeks; led to a fatigue alert now on by default.",
		},
		{
			name: "Market price checker",
			period: "2021",
			description:
				"Self-initiated case study: a price tool for farmers’ market sellers, tested at three Vancouver markets.",
		},
	],
	education: [
		{
			school: "Emily Carr University of Art + Design",
			degree: "Bachelor of Design",
			area: "Interaction Design",
			grade: "GPA 3.58",
			location: "Vancouver",
			period: "2013 – 2017",
		},
	],
	skills: [
		{ name: "Research", keywords: ["Field interviews", "Usability testing", "Diary studies", "Surveys"] },
		{ name: "Design", keywords: ["Interaction design", "Prototyping", "Design systems"] },
		{ name: "Tools", keywords: ["Figma", "Maze", "Dovetail", "Notion"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "French", fluency: "Professional", level: 4 },
		{ language: "Punjabi", fluency: "Conversational", level: 3 },
	],
	layout: { main: ["summary", "experience", "projects", "education"], sidebar: ["skills", "languages"] },
	columns: { projects: 2, skills: 3, languages: 3 },
};
