import type { Persona } from "../persona";

/** Kontras, the bold poster: an art director and motion designer at an advertising agency in Los Angeles. */
export const kontras: Persona = {
	name: "Dante Rossi",
	headline: "Art Director & Motion Designer",
	email: "dante.rossi@example.com",
	phone: "+1 213 555 0154",
	location: "Los Angeles, California",
	website: { url: "https://example.com", label: "danterossi.example" },
	details: [
		{ icon: "behance-02", text: "behance.net/dante-rossi-motion", link: "https://example.com" },
		{ icon: "vimeo", text: "vimeo.com/dante-rossi-motion", link: "https://example.com" },
	],
	summary:
		"**Art director and motion designer with nine years in design and advertising**, building campaigns that move, from six-second bumpers to a 200-foot LED facade. I take an idea from first sketch to final render and direct animators, illustrators and 3D artists toward one bold visual voice. My work has reached more than 120 million viewers on TV, online and out of home.",
	experience: [
		{
			company: "Firebrand & Lowe",
			position: "Art Director",
			location: "Los Angeles",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead seven designers and animators on nine retainer brands in telecom, banking and consumer goods.",
				"Directed a holiday campaign for a mobile network, viewed 48 million times; brand recall rose by 22 points.",
				"Built a motion toolkit in After Effects and Cinema 4D; storyboard to final cut fell from 15 days to 9.",
			],
		},
		{
			company: "Slow Orbit Studio",
			position: "Senior Motion Designer",
			location: "Los Angeles",
			period: "Jan 2019 – Mar 2022",
			bullets: [
				"Animated more than 140 TV and online spots for 30 clients, from explainers to title sequences.",
				"Set up the studio’s 3D pipeline in Cinema 4D and Redshift, a new service worth 30% of revenue by 2021.",
			],
		},
		{
			company: "Overpass Media",
			position: "Graphic Designer",
			location: "Long Beach",
			period: "Aug 2017 – Dec 2018",
			bullets: [
				"Designed daily social graphics and short videos for a news site; Instagram followers grew from 80,000 to 410,000.",
			],
		},
	],
	projects: [
		{
			name: "“City Lights” LED facade",
			period: "2025",
			description:
				"Two-minute 3D loop on a 200-foot downtown facade for a bank’s anniversary, seen by 2.3 million people a week.",
		},
		{
			name: "“Moving Proverbs” type series",
			period: "2023",
			description:
				"Personal series of 30 kinetic-type loops on proverbs from around the world; 1.4 million views on Instagram and Vimeo.",
		},
	],
	education: [
		{
			school: "ArtCenter College of Design",
			degree: "Bachelor of Fine Arts",
			area: "Graphic Design",
			grade: "GPA 3.52",
			location: "Pasadena",
			period: "2013 – 2017",
		},
	],
	skills: [
		{ name: "Art direction", keywords: ["Campaign concepts", "Storyboarding", "Typography"] },
		{ name: "Motion", keywords: ["2D animation", "3D & CGI", "Kinetic type"] },
		{ name: "Tools", keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"] },
	],
	awards: [
		{ title: "Gold, Motion Graphics", awarder: "West Coast Ad Festival", date: "2025" },
		{ title: "Best Title Sequence", awarder: "Pacific Motion Week", date: "2021" },
	],
	layout: { main: ["summary", "experience", "projects", "education"], sidebar: ["skills", "awards"] },
	columns: { projects: 2, skills: 3, awards: 2 },
};
