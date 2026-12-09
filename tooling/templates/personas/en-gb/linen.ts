import type { Persona } from "../persona";

/** Linen: an architect and lecturer in Cardiff. */
export const linen: Persona = {
	name: "Gareth Bevan",
	headline: "Architect & Lecturer · Sustainable Buildings",
	email: "gareth.bevan@example.com",
	phone: "029 2018 0019",
	location: "Cardiff",
	website: {
		url: "https://example.com",
		label: "garethbevan.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/gareth-bevan-architect",
			link: "https://example.com",
		},
	],
	summary:
		"**ARB-registered architect with ten years in practice** across housing, schools and small civic buildings. I design for climate first: airtight fabric, daylight and local materials, tested with daylight and energy models. I also teach design studio at university.",
	experience: [
		{
			company: "Penarth Row Architects",
			position: "Project Lead and Associate",
			location: "Cardiff",
			period: "Sep 2020 – Present",
			bullets: [
				"Lead a team of six on 14 projects totalling 21,500 m², from concept to handover.",
				"Heating energy use down 32% on average.",
				"Moved the practice to Revit; four drawing revisions per project instead of nine.",
			],
		},
		{
			company: "Cardiff University",
			position: "Part-time Lecturer, Architecture",
			location: "Cardiff",
			period: "Feb 2021 – Present",
			bullets: [
				"Design studio and building science for 70 students a term, teaching rated 4.7/5.",
				"Supervised 18 final-year projects; three reached national competition finals.",
			],
		},
		{
			company: "Lansdowne Five Architects",
			position: "Architect",
			location: "Bristol",
			period: "Aug 2014 – Jul 2018",
			bullets: [
				"Designed three residential blocks totalling 38,000 m² in a team of 12.",
				"Site supervision for a 64-room hotel in Bath.",
			],
		},
	],
	projects: [
		{
			name: "Rhymney Valley Skills Campus",
			period: "2024",
			description: "3,800 m² for 600 students; natural ventilation, BREEAM Excellent target.",
		},
		{
			name: "Canalside Library",
			period: "2022",
			description: "A 260 m² neighbourhood library in Welsh larch and reclaimed brick for £1.1m.",
		},
		{
			name: "House on the Hillside, Brecon Beacons",
			period: "2021",
			description: "420 m² on a steep plot; 40% less grid electricity than the old house.",
		},
	],
	education: [
		{
			school: "Technische Universiteit Delft",
			degree: "MSc",
			area: "Architecture and Building Technology",
			grade: "cum laude",
			location: "Delft, Netherlands",
			period: "2018 – 2020",
		},
		{
			school: "Cardiff University",
			degree: "BSc (Hons)",
			area: "Architectural Studies",
			grade: "First-class honours",
			location: "Cardiff",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Software",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Methods",
			keywords: ["Passive design", "Daylight simulation", "BIM coordination", "Contract administration"],
		},
	],
	certifications: [
		{
			title: "Registered Architect",
			issuer: "Architects Registration Board",
			date: "2017",
		},
		{
			title: "Certified Passive House Designer",
			issuer: "Passive House Institute",
			date: "2021",
		},
		{
			title: "Autodesk Certified Professional: Revit",
			issuer: "Autodesk",
			date: "2022",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Welsh",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Dutch",
			fluency: "Good",
			level: 3,
		},
	],
	awards: [
		{
			title: "Winner, Civic Building",
			awarder: "Severnside Green Building Awards",
			date: "2023",
		},
		{
			title: "Shortlisted, Young Architect",
			awarder: "Bristol Channel Architecture Forum",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
