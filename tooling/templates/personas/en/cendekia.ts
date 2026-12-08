import type { Persona } from "../persona";

/** Cendekia, the academic CV: a marine ecologist in Honolulu who teaches and runs a coral reef lab. */
export const cendekia: Persona = {
	name: "Dr. Leilani Kahale",
	headline: "Associate Professor · Marine Ecology",
	email: "leilani.kahale@example.com",
	phone: "+1 808 555 0127",
	location: "Honolulu, Hawaii",
	details: [{ icon: "id-card", text: "ORCID 0000-0002-5550-2936", link: "https://example.com" }],
	summary:
		"**Marine ecologist studying how inshore coral reefs cope with heat and sediment.** Twelve years of fieldwork around Oahu and Molokai, 40+ supervised theses and long-term reef monitoring run with local fishers.",
	experience: [
		{
			company: "University of Hawaii at Manoa",
			position: "Associate Professor, Department of Oceanography",
			location: "Honolulu",
			period: "2023 – Present",
			bullets: [
				"Head the Coral Reef Ecology Lab: 14 graduate students across 22 survey sites.",
				"Teach Reef Ecology and Biostatistics to 160 students a year; 40 theses supervised.",
			],
		},
		{
			company: "University of Hawaii at Manoa",
			position: "Assistant Professor",
			location: "Honolulu",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "James Cook University",
			degree: "Doctor of Philosophy",
			area: "Marine Biology",
			location: "Townsville, Australia",
			period: "2012 – 2016",
			description: "Thesis: Thermal tolerance of inshore corals under chronic sedimentation.",
		},
		{
			school: "University of Washington",
			degree: "Master of Science",
			area: "Marine Biology",
			grade: "GPA 3.86",
			location: "Seattle",
			period: "2010 – 2012",
			description: "Thesis: Hard-coral recruitment on artificial reefs in Maunalua Bay.",
		},
		{
			school: "University of Hawaii at Hilo",
			degree: "Bachelor of Science",
			area: "Marine Science",
			grade: "GPA 3.71",
			location: "Hilo",
			period: "2006 – 2010",
			description: "Thesis: Reef fish communities along the Puna coast.",
		},
	],
	publications: [
		{
			title: "Sediment load predicts bleaching severity on inshore Molokai reefs",
			publisher: "Journal of Tropical Reef Science 14(2)",
			date: "2025",
			description: "With R. Alvarez, D. Nakamura and J. Morgan",
		},
		{
			title: "Community-run photo transects for low-cost reef monitoring",
			publisher: "Coastal Ecosystems Review 9",
			date: "2024",
		},
		{
			title: "Thermal tolerance of Porites lobata across a turbidity gradient",
			publisher: "Pacific Marine Ecology 31(4)",
			date: "2022",
		},
		{
			title: "Reef fish recovery after the 2019 heatwave in the main Hawaiian Islands",
			publisher: "Island Ocean Letters 7(1)",
			date: "2022",
			description: "With R. Alvarez (lead author) and B. Stone",
		},
		{
			title: "Turbid refuges: inshore corals under chronic sedimentation",
			publisher: "Journal of Tropical Reef Science 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Reef Resilience in a Warming Pacific (PI)",
			awarder: "Blue Horizon Research Fund · $420,000",
			date: "2023 – 2026",
		},
		{ title: "Fishers as Reef Monitors (PI)", awarder: "Coastal Science Trust · $150,000", date: "2021 – 2023" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "Hawaiian", fluency: "Fluent", level: 0 },
	],
	titles: { awards: "Grants" },
	columns: { languages: 2 },
	layout: { main: ["experience", "education", "publications", "awards"], sidebar: ["languages"] },
};
