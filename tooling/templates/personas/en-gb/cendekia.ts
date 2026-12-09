import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at Bangor University. */
export const cendekia: Persona = {
	name: "Dr Bethan Lloyd-Evans",
	headline: "Reader · Marine Ecology",
	email: "bethan.lloydevans@example.com",
	phone: "07700 900013",
	location: "Bangor, Gwynedd",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0002-7461-5583",
			link: "https://example.com",
		},
	],
	summary: "**Marine ecologist studying seagrass meadows on the Welsh coast.** Twelve years of fieldwork.",
	experience: [
		{
			company: "Bangor University",
			position: "Reader, School of Ocean Sciences",
			location: "Menai Bridge",
			period: "2023 – Present",
			bullets: [
				"Lead the coastal ecology group: 14 PhD and master's students, 22 monitoring stations.",
				"Teach marine ecology and biostatistics to 160 students a year; supervised 40 dissertations.",
			],
		},
		{
			company: "Bangor University",
			position: "Senior Lecturer",
			location: "Menai Bridge",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "University of Southampton",
			degree: "PhD",
			area: "Marine Biology",
			location: "Southampton",
			period: "2012 – 2016",
			description: "Thesis: Heat tolerance of seagrass under prolonged turbidity.",
		},
		{
			school: "University of Plymouth",
			degree: "MRes",
			area: "Biological Oceanography",
			grade: "Distinction",
			location: "Plymouth",
			period: "2010 – 2012",
			description: "Thesis: Replanting seagrass in Porthdinllaen bay.",
		},
		{
			school: "Swansea University",
			degree: "BSc (Hons)",
			area: "Marine Biology",
			grade: "First-class honours",
			location: "Swansea",
			period: "2007 – 2010",
		},
	],
	publications: [
		{
			title: "Turbidity drives seagrass die-off along the north Wales coast",
			publisher: "Journal of Irish Sea Coastal Ecology 14(2)",
			date: "2025",
			description: "With R. Hughes, D. Owen and J. Patel",
		},
		{
			title: "Volunteer photo transects: low-cost monitoring for shallow shores",
			publisher: "Shore and Shelf 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Zostera marina across a turbidity gradient",
			publisher: "Celtic Sea Ecology Letters 31(4)",
			date: "2022",
		},
		{
			title: "Recovery of fish stocks after the 2018 marine heatwave",
			publisher: "Cambrian Marine Review 7(1)",
			date: "2022",
			description: "With R. Hughes (lead author) and B. Shaw",
		},
		{
			title: "Murky refuge: seagrass under chronic sedimentation",
			publisher: "Journal of Irish Sea Coastal Ecology 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Seagrass Meadows and Climate Change (Principal Investigator)",
			awarder: "Blue Shoreline Research Fund · £640,000",
			date: "2023 – 2026",
		},
		{
			title: "Fishers as Coastal Observers (Principal Investigator)",
			awarder: "Menai Strait Marine Trust · £180,000",
			date: "2021 – 2023",
		},
	],
	languages: [
		{
			language: "Welsh",
			fluency: "Native",
			level: 0,
		},
		{
			language: "English",
			fluency: "Native",
			level: 0,
		},
	],
	titles: {
		awards: "Research Grants",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
