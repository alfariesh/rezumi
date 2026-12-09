import type { Persona } from "../persona";

/** Sekar: a textile designer and natural-dye researcher who teaches at a craft school in Asheville. */
export const sekar: Persona = {
	name: "Willa Hayes",
	headline: "Textile Designer & Natural-Dye Researcher",
	email: "willa.hayes@example.com",
	phone: "+1 828 555 0178",
	location: "Asheville, North Carolina",
	website: { url: "https://example.com", label: "willahayes.example" },
	details: [
		{ icon: "instagram", text: "@willa.hayes.dyeworks", link: "https://example.com" },
		{ icon: "behance-02", text: "behance.net/willa-hayes-textiles", link: "https://example.com" },
	],
	summary:
		"**Textile designer who brings natural-dye weaving into contemporary collections.** For ten years I have worked with weavers and quilters in the Blue Ridge, designing patterns and colorways for fashion and interior brands while documenting the techniques behind them. I also teach textile design and research plant dyes.",
	experience: [
		{
			company: "Madder & Moss Studio",
			position: "Founder & Lead Textile Designer",
			location: "Asheville",
			period: "Jun 2021 – Present",
			bullets: [
				"Design four collections a year with 22 weavers and dyers; studio revenue has tripled since 2022.",
				"Developed a 14-color natural-dye palette from black walnut, indigo and goldenrod that reaches wash-fastness grade 4.",
			],
		},
		{
			company: "Laurel Fork School of Craft",
			position: "Part-time Instructor, Textile Design",
			location: "Asheville",
			period: "Feb 2022 – Present",
			bullets: [
				"Teach Dye Techniques and Surface Design to 60 students each semester.",
				"Lead a two-year, $85,000 study of 120 Appalachian coverlet patterns.",
			],
		},
		{
			company: "Selvedge Row",
			position: "Textile Designer",
			location: "New York",
			period: "Aug 2016 – May 2021",
			bullets: ["Designed prints and wovens for 11 ready-to-wear collections sold in 45 stores."],
		},
	],
	projects: [
		{
			name: "Mountain Coverlet Archive",
			period: "2024 – 2025",
			description:
				"Photographed and cataloged 340 heirloom coverlets with five mountain families; the open online archive has had 18,000 visits.",
		},
		{
			name: "“Earth Colors”, solo exhibition",
			period: "2023",
			description:
				"Twenty natural-dye pieces shown for a month at the Riverbend Craft Gallery; 12 bought by private collectors.",
		},
	],
	education: [
		{
			school: "Rhode Island School of Design",
			degree: "Master of Fine Arts",
			area: "Textiles",
			location: "Providence",
			period: "2014 – 2016",
			description: "Thesis: color fastness of oak-bark dyes on cotton and silk.",
		},
		{
			school: "Savannah College of Art and Design",
			degree: "Bachelor of Fine Arts",
			area: "Fibers",
			grade: "GPA 3.74",
			location: "Savannah",
			period: "2010 – 2014",
		},
	],
	skills: [
		{ name: "Textile design", keywords: ["Handweaving & block print", "Pattern development", "Surface design"] },
		{ name: "Color", keywords: ["Natural dyes", "Indigo", "Fastness testing"] },
		{ name: "Research", keywords: ["Field documentation", "Oral history", "Archiving"] },
		{ name: "Tools", keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"] },
	],
	awards: [
		{ title: "Gold, Craft Textiles", awarder: "Southern Highlands Craft Prize", date: "2025" },
		{ title: "Young Designer of the Year", awarder: "American Cloth Week", date: "2022" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "Japanese", fluency: "Basic", level: 2 },
	],
	interests: [{ name: "Quilting" }, { name: "Banjo" }, { name: "Dye-plant gardening" }],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
