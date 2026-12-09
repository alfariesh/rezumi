import type { Persona } from "../persona";

/** Aksara, the editorial page: a features editor and content strategist at a magazine in Dublin. */
export const aksara: Persona = {
	name: "Nora Gallagher",
	headline: "Features Editor & Content Strategist",
	email: "nora.gallagher@example.com",
	phone: "+353 20 912 4471",
	location: "Dublin, Ireland",
	website: { url: "https://example.com", label: "noragallagher.example" },
	summary:
		"I edit long-form stories about cities, food and the people who keep them going, and I build the plans that bring those stories to readers. In ten years I have moved from a regional newsroom to leading the features desk of a magazine read by 2.3 million people a month, in print, on the web and as a podcast.",
	experience: [
		{
			company: "Lantern Quay",
			position: "Features Editor & Content Strategist",
			location: "Dublin",
			period: "Feb 2022 – Present",
			bullets: [
				"Lead a desk of six writers and two photographers; commission and edit 10 long-form features a month.",
				"Rebuilt the editorial calendar around reader data; average reading time rose from 2:40 to 6:15 minutes.",
				"Created and host The Waiting Room, a weekly podcast on public services with 45,000 listeners a month.",
				"Launched a paid weekly newsletter that reached 18,000 subscribers in its first year.",
			],
		},
		{
			company: "The City Ledger",
			position: "Senior Writer",
			location: "London",
			period: "Jun 2018 – Jan 2022",
			bullets: [
				"Wrote 60+ features on urban life and public services; three were cited in city council hearings.",
				"Set up the site’s first SEO and headline-testing guide, doubling search traffic to features in a year.",
			],
		},
		{
			company: "Corrib Evening Post",
			position: "Reporter",
			location: "Galway",
			period: "Aug 2015 – May 2018",
			bullets: ["Covered culture, education and city hall for a daily paper; filed four stories a week."],
		},
	],
	publications: [
		{
			title: "The Street That Floods Twice a Year",
			publisher: "Lantern Quay",
			date: "Sep 2024",
			description: "Rising tides on the east coast of Ireland.",
		},
		{
			title: "Last Orders at the Corner Bakery",
			publisher: "Lantern Quay",
			date: "Mar 2023",
			description: "A year inside a 70-year-old family bakery.",
		},
	],
	education: [
		{
			school: "University of Galway",
			degree: "Bachelor of Arts",
			area: "English and Journalism",
			grade: "First Class Honors",
			location: "Galway",
			period: "2011 – 2015",
		},
	],
	skills: [
		{ name: "Editorial", keywords: ["Editing", "Commissioning", "Fact-checking"] },
		{ name: "Strategy", keywords: ["Content calendars", "SEO", "Google Analytics"] },
		{ name: "Audio", keywords: ["Scripting", "Hindenburg", "Audition"] },
	],
	awards: [
		{ title: "Best Long-Form Feature", awarder: "Emerald Magazine Awards", date: "2024" },
		{ title: "Public Service Reporting, finalist", awarder: "City Reporters Forum", date: "2020" },
	],
	titles: { publications: "Selected Features" },
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
	columns: { publications: 2, skills: 3, awards: 2 },
};
