import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in Glasgow. */
export const aksara: Persona = {
	name: "Kirsty McAllister",
	headline: "Features Editor & Content Strategist",
	email: "kirsty.mcallister@example.com",
	phone: "0141 496 0117",
	location: "Glasgow",
	website: {
		url: "https://example.com",
		label: "kirstymcallister.example",
	},
	summary:
		"I look after long-form stories about cities, food and the people who keep both going, and make sure those stories find their readers. In ten years I have moved from a local newsdesk to features editor at a magazine reaching 2.3 million people a month in print, online and as a podcast.",
	experience: [
		{
			company: "The Drumloch Quarterly",
			position: "Features Editor & Content Strategist",
			location: "Glasgow",
			period: "Feb 2022 – Present",
			bullets: [
				"Lead six writers and two photographers; commission and edit ten long reads a month.",
				"Plan topics from reader data; average reading time up from 2:40 to 6:15 minutes.",
				"Created and host the weekly podcast Waiting Room, 45,000 listeners a month.",
				"Launched a paid newsletter: 18,000 subscribers in its first year.",
			],
		},
		{
			company: "Sidlaw Evening News",
			position: "Feature Writer",
			location: "Dundee",
			period: "Jun 2018 – Jan 2022",
			bullets: [
				"Wrote over 60 features on city life and public services; three were cited at council meetings.",
				"Wrote the newsroom's first SEO and headline guide; search traffic to features doubled.",
			],
		},
		{
			company: "Doonside Weekly",
			position: "Trainee, then Reporter",
			location: "Kilmarnock",
			period: "Aug 2015 – May 2018",
			bullets: ["Arts, education and local politics for a weekly paper, four stories a week."],
		},
	],
	publications: [
		{
			title: "The Road That Floods Twice a Year",
			publisher: "The Drumloch Quarterly",
			date: "Sep 2024",
			description: "Flooding in a village on the banks of the River Tay.",
		},
		{
			title: "Last Shift at the Corner Bakery",
			publisher: "The Drumloch Quarterly",
			date: "Mar 2023",
			description: "A year inside a 70-year-old family bakery.",
		},
	],
	education: [
		{
			school: "University of Strathclyde",
			degree: "BA (Hons)",
			area: "Journalism & English",
			grade: "2:1",
			location: "Glasgow",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Editorial",
			keywords: ["Editing", "Commissioning", "Fact-checking"],
		},
		{
			name: "Strategy",
			keywords: ["Content calendars", "SEO", "Google Analytics"],
		},
		{
			name: "Audio",
			keywords: ["Scripting", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Best Feature",
			awarder: "Thistlewell Writing Awards",
			date: "2024",
		},
		{
			title: "Finalist, Local Journalism",
			awarder: "Urban Reporters Forum",
			date: "2020",
		},
	],
	titles: {
		publications: "Selected Features",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
