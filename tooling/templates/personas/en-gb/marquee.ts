import type { Persona } from "../persona";

/** Marquee: a creative producer in Cardiff. */
export const marquee: Persona = {
	name: "Rhian Jenkins-Mbeki",
	headline: "Creative Producer · Film & Branded Content",
	email: "rhian.jenkinsmbeki@example.com",
	phone: "029 2018 0149",
	location: "Cardiff",
	website: {
		url: "https://example.com",
		label: "rhianjenkinsmbeki.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "rhian.jm.film",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@rhian-jm-film",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "rhian-jm-film",
			url: "https://example.com",
		},
	],
	summary:
		"**Creative producer who gets ideas on screen on time and on budget.** Eleven years across music videos, short films and brand campaigns: over 90 productions with budgets up to £300,000. I build crews, find locations and keep directors, clients and record labels pulling the same way.",
	experience: [
		{
			company: "Spindle Films",
			position: "Senior Creative Producer",
			location: "Cardiff",
			period: "Feb 2022 – Present",
			bullets: [
				"25 campaigns and music videos a year for telecoms, food and record labels, budgets from £20,000 to £300,000.",
				"96% of projects delivered on budget; margin up from 18% to 27%.",
				"Built a network of 140 freelancers in six cities; prep time per shoot down by a week.",
			],
		},
		{
			company: "Wickfold Productions",
			position: "Producer",
			location: "Cardiff",
			period: "Mar 2018 – Jan 2022",
			bullets: [
				"Produced 38 music videos; eleven passed 10 million views.",
				"Ran the company's first short film slate: three films, two at international festivals.",
			],
		},
		{
			company: "Tidefold Productions",
			position: "Production Coordinator",
			location: "Bristol",
			period: "Jul 2015 – Feb 2018",
			bullets: ["Coordinated over 60 commercial shoots, from permits and casting to post-production."],
		},
	],
	projects: [
		{
			name: "Back to the Lake, Short Film",
			period: "2025",
			description: "19-minute drama shot in Eryri; screened at 14 festivals, two awards.",
		},
		{
			name: "Voices from the Valleys Campaign",
			period: "2024",
			description:
				"Documentary campaign in six villages for a telecoms firm; 28 million views, brand recall up 19 points.",
		},
	],
	education: [
		{
			school: "University of South Wales",
			degree: "BA (Hons)",
			area: "Film",
			grade: "2:1",
			location: "Cardiff",
			period: "2012 – 2015",
		},
	],
	skills: [
		{
			name: "Production",
			keywords: ["Budgeting", "Shooting schedules", "Crewing", "Location scouting"],
		},
		{
			name: "Creative",
			keywords: ["Treatments", "Casting", "Pitching"],
		},
		{
			name: "Tools",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Best Short Film",
			awarder: "Lakeside Film Festival",
			date: "2025",
		},
		{
			title: "Silver, Film Craft",
			awarder: "Western Advertising Week",
			date: "2024",
		},
		{
			title: "Best Music Video",
			awarder: "Sound & Image Awards",
			date: "2021",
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
			language: "Xhosa",
			fluency: "Good",
			level: 3,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
