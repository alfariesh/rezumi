import type { Persona } from "../persona";

/** Senja: a creative director and photographer in Brighton. */
export const senja: Persona = {
	name: "Jake Thornbury",
	headline: "Creative Director & Photographer",
	email: "jake.thornbury@example.com",
	phone: "07700 900423",
	location: "Brighton",
	website: {
		url: "https://example.com",
		label: "jakethornbury.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@jake.thornbury.studio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/jake-thornbury-studio",
			link: "https://example.com",
		},
	],
	summary:
		"**Creative director and photographer who still shoots his own campaigns.** For eight years I have built brands for coffee roasters, weavers and outdoor labels, from the first mood board to the last retouch. I like small teams, honest light and ideas that work as well on a billboard as on a phone.",
	experience: [
		{
			company: "Kite String Agency",
			position: "Creative Director",
			location: "Brighton",
			period: "Mar 2023 – Present",
			bullets: [
				"Lead 12 designers, copywriters and photographers for 20 retained clients.",
				"Won 21 of 36 pitches in two years; revenue up 64%.",
				"Built an in-house photo and video studio; production costs down 35%.",
			],
		},
		{
			company: "Kite String Agency",
			position: "Art Director",
			location: "Brighton",
			period: "Jan 2020 – Feb 2023",
			bullets: [
				"45 food, fashion and travel campaigns across print, social and video.",
				"Rebranded nine local businesses; average engagement up 2.4 times.",
			],
		},
		{
			company: "Eastline Studio",
			position: "Junior Graphic Designer",
			location: "London",
			period: "Jul 2018 – Dec 2019",
			bullets: ["Packaging for 30 products; one range is now in 1,400 shops."],
		},
		{
			company: "Jake Thornbury Photography",
			position: "Commercial & Editorial Photographer",
			location: "Brighton",
			period: "2017 – Present",
			bullets: [
				"Food, product and portraits for over 60 clients, 14 magazine covers.",
				"Monthly lighting workshop for 15 people.",
			],
		},
	],
	projects: [
		{
			name: "Bevendean Coffee · From the Slopes",
			period: "2025",
			description:
				"Campaign shot on three farms in Colombia; 12 million video views, online sales up 40% that quarter.",
		},
		{
			name: "A New Look for Hartmoor Weaving Mill",
			period: "2024",
			description: "Brand, lookbook and shop design; the first collection sold out in nine days.",
		},
		{
			name: "The City After Rain, Solo Exhibition",
			period: "2022",
			description: "28 night photographs of Brighton at the Lighthouse Room Gallery; 3,100 visitors.",
		},
	],
	education: [
		{
			school: "University of Brighton",
			degree: "BA (Hons)",
			area: "Photography",
			grade: "First-class honours",
			location: "Brighton",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Creative",
			keywords: ["Creative direction", "Brand identity", "Art direction", "Storyboards"],
		},
		{
			name: "Photography",
			keywords: ["Product", "Editorial", "Portrait", "Lighting"],
		},
		{
			name: "Tools",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Gold, Brand Identity",
			awarder: "Brackmoor Design Awards",
			date: "2024",
		},
		{
			title: "Winner, Street Photography",
			awarder: "Shingle Photo Prize",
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
			language: "Spanish",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Portuguese",
			fluency: "Good",
			level: 3,
		},
	],
	interests: [
		{
			name: "Film photography",
		},
		{
			name: "Hillwalking",
		},
		{
			name: "Vinyl records",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
