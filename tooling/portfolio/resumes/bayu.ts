import type { Persona } from "../../templates/personas/persona";

/** Senja: a creative director and photographer at an independent agency in Bandung. */
export const bayu: Persona = {
	photo: "senja.jpg",
	name: "Bayu Saputra",
	headline: "Creative Director & Photographer",
	email: "bayu.saputra@email.com",
	phone: "+62 857 5557 1462",
	location: "Bandung, Indonesia",
	website: { url: "https://bayusaputra.photo", label: "bayusaputra.photo" },
	details: [
		{ icon: "instagram", text: "@bayu.saputra.studio", link: "https://instagram.com/bayu.saputra.studio" },
		{ icon: "behance-02", text: "behance.net/bayusaputra", link: "https://behance.net/bayusaputra" },
	],
	summary:
		"**Creative director and photographer who still shoots his own campaigns.** For eight years I have built brands for coffee roasters, batik houses and outdoor labels across West Java, from the first moodboard to the last retouch. I like small teams, honest light and ideas that work on a billboard and a phone screen alike.",
	experience: [
		{
			company: "Rimbun Kreatif",
			position: "Creative Director",
			location: "Bandung",
			period: "Mar 2023 – Present",
			bullets: [
				"Lead 12 designers, copywriters and photographers serving 20 retainer brands.",
				"Won 21 of 36 pitches in two years; agency revenue grew by 64%.",
				"Built an in-house photo and video studio; cut production costs by 35%.",
			],
		},
		{
			company: "Rimbun Kreatif",
			position: "Art Director",
			location: "Bandung",
			period: "Jan 2020 – Feb 2023",
			bullets: [
				"Art-directed 45 campaigns for food, fashion and tourism brands across print, social and video, from concept to final edit.",
				"Rebranded nine local businesses; average engagement rose 2.4 times.",
			],
		},
		{
			company: "Studio Garis Tepi",
			position: "Junior Graphic Designer",
			location: "Bandung",
			period: "Jul 2018 – Dec 2019",
			bullets: ["Designed packaging for 30 products, one range now in 1,400 minimarkets."],
		},
		{
			company: "Bayu Saputra Photo",
			position: "Commercial & Editorial Photographer",
			location: "Bandung",
			period: "2017 – Present",
			bullets: [
				"Shot food, product and portraits for 60+ clients, with 14 magazine covers.",
				"Licensed 900 stock images; teach a monthly lighting workshop for 15 students.",
			],
		},
	],
	projects: [
		{
			name: "Kopi Tanah Tinggi · “From the Slopes”",
			period: "2025",
			description:
				"Campaign shot on three farms in Pangalengan; 12 million video views and online sales up 40% in a quarter.",
		},
		{
			name: "Batik Lembayung rebrand",
			period: "2024",
			description:
				"New identity, lookbook and store graphics for a 40-year-old batik house; first collection sold out in nine days.",
		},
		{
			name: "“The City After Rain”, solo exhibition",
			period: "2022",
			description: "28 night photographs of Bandung, a month at Ruang Seni Dago; 3,100 visitors.",
		},
	],
	education: [
		{
			school: "Institut Teknologi Bandung",
			degree: "Bachelor of Design",
			area: "Visual Communication Design",
			grade: "GPA 3.52",
			location: "Bandung",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Creative",
			keywords: ["Creative direction", "Brand identity", "Art direction", "Storyboarding"],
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
			awarder: "Anugerah Desain Kreatif Nusantara",
			date: "2024",
		},
		{ title: "Winner, Street category", awarder: "Lensa Muda Photo Award", date: "2021" },
	],
	languages: [
		{ language: "Indonesian", fluency: "Native", level: 5 },
		{ language: "Sundanese", fluency: "Native", level: 5 },
		{ language: "English", fluency: "Professional", level: 4 },
	],
	interests: [{ name: "Film photography" }, { name: "Volcano hikes" }, { name: "Vinyl records" }],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
