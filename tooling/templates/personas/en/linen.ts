import type { Persona } from "../persona";

/** Linen: an architect and part-time lecturer at a small studio in Edinburgh. */
export const linen: Persona = {
	name: "Callum Fraser",
	headline: "Architect & Lecturer · Sustainable Design",
	email: "callum.fraser@example.com",
	phone: "+44 131 496 0172",
	location: "Edinburgh, Scotland",
	website: { url: "https://example.com", label: "callumfraser.example" },
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/callum-fraser-architect", link: "https://example.com" }],
	summary:
		"**Registered architect with ten years of practice** in housing, schools and small public buildings across Scotland. I design for the climate first: tight envelopes, low winter sun and local materials, tested with daylight and energy models before drawings reach site. I also teach design studio at a local university.",
	experience: [
		{
			company: "Studio Whin & Stone",
			position: "Senior Architect & Associate",
			location: "Edinburgh",
			period: "Sep 2020 – Present",
			bullets: [
				"Lead a team of six on 14 projects totaling 21,500 m², from brief to handover.",
				"Cut modeled heating energy by 32% on average with better envelopes and orientation.",
				"Moved the studio to Revit; drawing revisions per project fell from nine to four.",
			],
		},
		{
			company: "Lothian School of Design",
			position: "Part-time Lecturer, Architecture",
			location: "Edinburgh",
			period: "Feb 2021 – Present",
			bullets: [
				"Teach Design Studio 5 and Building Physics to 70 students each semester, with a teaching rating of 4.7 out of 5.",
				"Supervised 18 final-year projects; three reached national student competition finals.",
			],
		},
		{
			company: "Kelburn Five Architects",
			position: "Architect",
			location: "Glasgow",
			period: "Aug 2014 – Jul 2018",
			bullets: [
				"Designed and documented three mid-rise residential blocks, 38,000 m² in total, working in a team of 12 architects and engineers.",
				"Supervised construction of a 64-room hotel in Stirling; answered 210 site queries within 48 hours each.",
			],
		},
	],
	projects: [
		{
			name: "Leven Vocational Campus, Fife",
			period: "2024",
			description: "3,800 m² school for 600 students; naturally ventilated, aiming for BREEAM Excellent.",
		},
		{
			name: "Water Lane Reading House",
			period: "2022",
			description: "260 m² community library of larch and reclaimed brick, built for £620,000.",
		},
		{
			name: "Hillfoot House, Perthshire",
			period: "2021",
			description: "420 m² hillside house on stilts; uses 40% less grid power than the owners’ previous home.",
		},
	],
	education: [
		{
			school: "Delft University of Technology",
			degree: "Master of Science",
			area: "Architecture, Urbanism and Building Sciences",
			grade: "Cum laude",
			location: "Delft, the Netherlands",
			period: "2018 – 2020",
		},
		{
			school: "University of Strathclyde",
			degree: "Bachelor of Science",
			area: "Architectural Studies",
			grade: "First-class honors",
			location: "Glasgow",
			period: "2010 – 2014",
		},
	],
	skills: [
		{ name: "Software", keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"] },
		{ name: "Methods", keywords: ["Passive design", "Daylight simulation", "BIM coordination", "Site supervision"] },
	],
	certifications: [
		{ title: "Registered Architect", issuer: "Architects Registration Board", date: "2017" },
		{ title: "Certified Passive House Designer", issuer: "Passive House Institute", date: "2021" },
		{ title: "Autodesk Certified Professional: Revit", issuer: "Autodesk", date: "2022" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Scottish Gaelic", fluency: "Conversational", level: 3 },
		{ language: "Dutch", fluency: "Professional", level: 4 },
	],
	awards: [
		{ title: "Winner, Public Building", awarder: "Forth Green Architecture Awards", date: "2023" },
		{ title: "Shortlist, Young Architect Prize", awarder: "Northern Architects Forum", date: "2022" },
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
