import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in Leeds. */
export const kontras: Persona = {
	name: "Marcus Adebayo-Clarke",
	headline: "Art Director & Motion Designer",
	email: "marcus.adebayoclarke@example.com",
	phone: "0113 496 0134",
	location: "Leeds",
	website: {
		url: "https://example.com",
		label: "marcusadebayoclarke.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/marcus-adebayo-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/marcus-adebayo-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Art director and motion designer with nine years in design and advertising**, from six-second idents to a 60-metre LED façade. I take ideas from first sketch to final render and pull animation, illustration and 3D into one strong visual language. Over 120 million views across TV, online and outdoor.",
	experience: [
		{
			company: "Red Spinning Top Studio",
			position: "Art Director",
			location: "Leeds",
			period: "Apr 2022 – Present",
			bullets: [
				"Lead seven designers and animators for nine retained clients in telecoms, banking and consumer goods.",
				"Christmas campaign for a mobile network: 48 million views, brand recall up 22 points.",
				"Built a motion kit in After Effects and Cinema 4D; storyboard to edit in 9 days, not 15.",
			],
		},
		{
			company: "Minibus Studio",
			position: "Senior Motion Designer",
			location: "Manchester",
			period: "Jan 2019 – Mar 2022",
			bullets: [
				"Animated over 140 TV and online ads for 30 clients.",
				"Set up 3D production with Cinema 4D and Redshift, 30% of revenue in 2021.",
			],
		},
		{
			company: "Airedale News Online",
			position: "Graphic Designer",
			location: "Bradford",
			period: "Aug 2017 – Dec 2018",
			bullets: ["Daily graphics and short videos for a news site; Instagram up from 80,000 to 410,000 followers."],
		},
	],
	projects: [
		{
			name: "City Lights LED Façade",
			period: "2025",
			description: "Two-minute 3D loop for a bank's anniversary, seen by 2.3 million people a week.",
		},
		{
			name: "Moving Proverbs Series",
			period: "2023",
			description: "30 animated proverbs and sayings; 1.4 million views on Instagram and Vimeo.",
		},
	],
	education: [
		{
			school: "Norwich University of the Arts",
			degree: "BA (Hons)",
			area: "Animation",
			grade: "First-class honours",
			location: "Norwich",
			period: "2014 – 2017",
		},
	],
	skills: [
		{
			name: "Art Direction",
			keywords: ["Campaign ideas", "Storyboards", "Typography"],
		},
		{
			name: "Motion",
			keywords: ["2D animation", "3D & CGI", "Kinetic type"],
		},
		{
			name: "Tools",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Gold, Motion Graphics",
			awarder: "Wharfe Advertising Festival",
			date: "2025",
		},
		{
			title: "Best Title Sequence",
			awarder: "Hebble Moving Image Festival",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
