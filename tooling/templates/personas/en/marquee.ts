import type { Persona } from "../persona";

/** Marquee: a creative producer of music videos, short films and brand campaigns in Nashville. */
export const marquee: Persona = {
	name: "Theo Blackwood",
	headline: "Creative Producer · Film & Brand Content",
	email: "theo.blackwood@example.com",
	phone: "+1 615 555 0149",
	location: "Nashville, Tennessee",
	website: { url: "https://example.com", label: "theoblackwood.example" },
	profiles: [
		{ network: "Instagram", username: "theo.blackwood.film", url: "https://example.com" },
		{ network: "YouTube", username: "@theo-blackwood-film", url: "https://example.com" },
		{ network: "LinkedIn", username: "theo-blackwood-film", url: "https://example.com" },
	],
	summary:
		"**Creative producer who takes ideas from treatment to screen on time and on budget.** Eleven years producing music videos, short films and brand campaigns: more than 90 productions, with budgets of up to $450,000. I build the crew, find the locations and keep directors, clients and labels pulling in the same direction.",
	experience: [
		{
			company: "Wandering Reel Pictures",
			position: "Senior Creative Producer",
			location: "Nashville",
			period: "Feb 2022 – Present",
			bullets: [
				"Produce 25 brand campaigns and music videos a year for telecom, food and record-label clients, with budgets from $30,000 to $450,000.",
				"Delivered 96% of projects on or under budget; margins rose from 18% to 27%.",
				"Built a roster of 140 freelance crew in six cities, saving a week per shoot.",
			],
		},
		{
			company: "Lantern Porch Films",
			position: "Producer",
			location: "Nashville",
			period: "Mar 2018 – Jan 2022",
			bullets: [
				"Produced 38 music videos for independent and major-label artists; 11 passed 10 million views.",
				"Ran the company’s first short-film slate: three films, two selected for international festivals.",
			],
		},
		{
			company: "Sixteen Mile Productions",
			position: "Production Coordinator",
			location: "Memphis",
			period: "Jul 2015 – Feb 2018",
			bullets: [
				"Coordinated more than 60 TV commercial shoots, from permits and casting to post-production schedules.",
			],
		},
	],
	projects: [
		{
			name: "“Back to the Lake”, short film",
			period: "2025",
			description: "Producer of a 19-minute drama shot on Reelfoot Lake; screened at 14 festivals and won two awards.",
		},
		{
			name: "“Small Town Voices” campaign",
			period: "2024",
			description:
				"Documentary-style campaign shot in six towns for a mobile network; 28 million views and brand recall up 19 points.",
		},
	],
	education: [
		{
			school: "Belmont University",
			degree: "Bachelor of Science",
			area: "Motion Pictures (Production)",
			grade: "GPA 3.48",
			location: "Nashville",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Production", keywords: ["Budgeting", "Scheduling", "Crew hiring", "Location scouting"] },
		{ name: "Creative", keywords: ["Treatment writing", "Casting", "Pitching"] },
		{ name: "Tools", keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"] },
	],
	awards: [
		{ title: "Best Short Film", awarder: "Lakeside Film Festival", date: "2025" },
		{ title: "Silver, Film Craft", awarder: "Southern Ad Week", date: "2024" },
		{ title: "Best Music Video", awarder: "Music on Screen Awards", date: "2021" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "French", fluency: "Conversational", level: 3 },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
