import type { Persona } from "../persona";

/** Senja: a creative director and photographer at an independent agency in Portland. */
export const senja: Persona = {
	name: "Jonah Reyes",
	headline: "Creative Director & Photographer",
	email: "jonah.reyes@example.com",
	phone: "+1 503 555 0146",
	location: "Portland, Oregon",
	website: { url: "https://example.com", label: "jonahreyes.example" },
	details: [
		{ icon: "instagram", text: "@jonah.reyes.studio.pdx", link: "https://example.com" },
		{ icon: "behance-02", text: "behance.net/jonah-reyes-studio", link: "https://example.com" },
	],
	summary:
		"**Creative director and photographer who still shoots his own campaigns.** For eight years I have built brands for coffee roasters, wool mills and outdoor labels across the Pacific Northwest, from the first moodboard to the last retouch. I like small teams, honest light and ideas that work on a billboard and a phone screen alike.",
	experience: [
		{
			company: "Fernhollow Creative",
			position: "Creative Director",
			location: "Portland",
			period: "Mar 2023 – Present",
			bullets: [
				"Lead 12 designers, copywriters and photographers serving 20 retainer brands.",
				"Won 21 of 36 pitches in two years; agency revenue grew by 64%.",
				"Built an in-house photo and video studio; cut production costs by 35%.",
			],
		},
		{
			company: "Fernhollow Creative",
			position: "Art Director",
			location: "Portland",
			period: "Jan 2020 – Feb 2023",
			bullets: [
				"Art-directed 45 campaigns for food, fashion and tourism brands across print, social and video, from concept to final edit.",
				"Rebranded nine local businesses; average engagement rose 2.4 times.",
			],
		},
		{
			company: "Studio Offset East",
			position: "Junior Graphic Designer",
			location: "Portland",
			period: "Jul 2018 – Dec 2019",
			bullets: ["Designed packaging for 30 products, one range now in 1,400 grocery stores."],
		},
		{
			company: "Jonah Reyes Photo",
			position: "Commercial & Editorial Photographer",
			location: "Portland",
			period: "2017 – Present",
			bullets: [
				"Shot food, product and portraits for 60+ clients, with 14 magazine covers.",
				"Licensed 900 stock images; teach a monthly lighting workshop for 15 students.",
			],
		},
	],
	projects: [
		{
			name: "High Ground Coffee · “From the Slopes”",
			period: "2025",
			description:
				"Campaign shot on three farms in Guatemala; 12 million video views and online sales up 40% in a quarter.",
		},
		{
			name: "Larkspur Woolen rebrand",
			period: "2024",
			description:
				"New identity, lookbook and store graphics for a 40-year-old wool mill; first collection sold out in nine days.",
		},
		{
			name: "“The City After Rain”, solo exhibition",
			period: "2022",
			description: "28 night photographs of Portland, a month at the Alder Room Gallery; 3,100 visitors.",
		},
	],
	education: [
		{
			school: "Portland State University",
			degree: "Bachelor of Fine Arts",
			area: "Graphic Design",
			grade: "GPA 3.52",
			location: "Portland",
			period: "2014 – 2018",
		},
	],
	skills: [
		{ name: "Creative", keywords: ["Creative direction", "Brand identity", "Art direction", "Storyboarding"] },
		{ name: "Photography", keywords: ["Product", "Editorial", "Portrait", "Lighting"] },
		{ name: "Tools", keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"] },
	],
	awards: [
		{ title: "Gold, Brand Identity", awarder: "Cascadia Design Awards", date: "2024" },
		{ title: "Winner, Street category", awarder: "New Lens Photo Award", date: "2021" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Fluent", level: 5 },
		{ language: "Portuguese", fluency: "Conversational", level: 3 },
	],
	interests: [{ name: "Film photography" }, { name: "Volcano hikes" }, { name: "Vinyl records" }],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
