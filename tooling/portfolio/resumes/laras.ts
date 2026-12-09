import type { Persona } from "../../templates/personas/persona";

/** Aksara, the editorial page: a features editor and content strategist at a magazine. */
export const laras: Persona = {
	name: "Laras Kusumawardhani",
	headline: "Features Editor & Content Strategist",
	email: "laras.kusumawardhani@email.com",
	phone: "+62 813 5552 4471",
	location: "Yogyakarta, Indonesia",
	website: { url: "https://laraskusuma.id", label: "laraskusuma.id" },
	summary:
		"I edit long-form stories about cities, food and the people who keep them going, and I build the plans that bring those stories to readers. In ten years I have moved from a regional newsroom to leading the features desk of a magazine read by 2.3 million people a month, in print, on the web and as a podcast.",
	experience: [
		{
			company: "Majalah Lembayung",
			position: "Features Editor & Content Strategist",
			location: "Yogyakarta",
			period: "Feb 2022 – Present",
			bullets: [
				"Lead a desk of six writers and two photographers; commission and edit 10 long-form features a month.",
				"Rebuilt the editorial calendar around reader data; average reading time rose from 2:40 to 6:15 minutes.",
				"Created and host Ruang Tunggu, a weekly podcast on public services with 45,000 listeners a month.",
				"Launched a paid weekly newsletter that reached 18,000 subscribers in its first year.",
			],
		},
		{
			company: "Kanal Kota",
			position: "Senior Writer",
			location: "Jakarta",
			period: "Jun 2018 – Jan 2022",
			bullets: [
				"Wrote 60+ features on urban life and public services; three were cited in city council hearings.",
				"Set up the site's first SEO and headline-testing guide, doubling search traffic to features in a year.",
			],
		},
		{
			company: "Warta Jogja",
			position: "Reporter",
			location: "Yogyakarta",
			period: "Aug 2015 – May 2018",
			bullets: ["Covered culture, education and city hall for a daily paper; filed four stories a week."],
		},
	],
	publications: [
		{
			title: "Kota yang Tenggelam Pelan-pelan",
			publisher: "Majalah Lembayung",
			date: "Sep 2024",
			description: "Land subsidence on the north coast of Java.",
		},
		{
			title: "Dapur Terakhir di Gang Sayidan",
			publisher: "Majalah Lembayung",
			date: "Mar 2023",
			description: "A year inside a 70-year-old family warung.",
		},
	],
	education: [
		{
			school: "Universitas Gadjah Mada",
			degree: "Bachelor of Communication Science",
			area: "Journalism",
			grade: "GPA 3.64",
			location: "Yogyakarta",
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
		{ name: "Audio", keywords: ["Scripting", "Hindenburg", "Audition"] },
	],
	awards: [
		{
			title: "Best Long-Form Feature",
			awarder: "Anugerah Pena Nusantara",
			date: "2024",
		},
		{
			title: "Public Service Reporting, finalist",
			awarder: "Forum Pewarta Kota",
			date: "2020",
		},
	],
	titles: { publications: "Selected Features" },
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
	columns: { publications: 2, skills: 3, awards: 2 },
};
