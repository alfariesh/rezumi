import type { Persona } from "../persona";

/** Tenun, the ruled formal grid: a city planner at a planning department in Washington State. */
export const tenun: Persona = {
	name: "Grace Adeyemi, AICP",
	headline: "Senior City Planner · Infrastructure & Land Use",
	email: "grace.adeyemi@example.com",
	phone: "+1 360 555 0184",
	location: "Alder Bay, Washington",
	details: [{ icon: "linkedin-02", text: "linkedin.com/in/grace-adeyemi-planner", link: "https://example.com" }],
	summary:
		"**City planner with eight years in local government**, drafting long-range plans and infrastructure budgets for a city of 240,000. I link spatial data to budget decisions and run public meetings residents attend.",
	experience: [
		{
			company: "City of Alder Bay Planning Department",
			position: "Senior Planner",
			location: "Alder Bay",
			period: "Apr 2022 – Present",
			bullets: [
				"Coordinate the infrastructure chapters of the 2025–2045 comprehensive plan across 9 city departments.",
				"Built a GIS dashboard of 1,850 road, drainage and water proposals, used in every budget review since 2023.",
				"Raised the share of priority projects funded in the capital program from 54% to 81% in two budget cycles.",
			],
		},
		{
			company: "City of Alder Bay Planning Department",
			position: "Associate Planner",
			location: "Alder Bay",
			period: "Mar 2018 – Mar 2022",
			bullets: ["Ran neighborhood planning workshops in 12 districts, reaching about 3,000 residents a year."],
		},
		{
			company: "Landmark & Vale Consulting",
			position: "Junior Planner",
			location: "Tacoma",
			period: "Sep 2013 – Feb 2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "University of Washington",
			degree: "Master of Urban Planning",
			area: "Land Use and Infrastructure",
			grade: "GPA 3.81",
			location: "Seattle",
			period: "2019 – 2021",
			description:
				"Part-time, on a city scholarship. Thesis: Spatial targeting of drainage investment in flood-prone neighborhoods.",
		},
		{
			school: "Western Washington University",
			degree: "Bachelor of Arts",
			area: "Urban Planning",
			grade: "GPA 3.64",
			location: "Bellingham",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{ title: "American Institute of Certified Planners (AICP)", issuer: "American Planning Association", date: "2022" },
		{ title: "Public Meeting Facilitation", issuer: "Cascade Local Government Institute", date: "2018" },
	],
	awards: [
		{ title: "Planner of the Year", awarder: "City of Alder Bay", date: "2024" },
		{ title: "Runner-up, Public Service Innovation", awarder: "Puget Cities Network", date: "2023" },
	],
	skills: [
		{ name: "Planning", keywords: ["Comprehensive plans", "Zoning", "SEPA"] },
		{ name: "Spatial analysis", keywords: ["QGIS", "ArcGIS", "Land-use mapping"] },
		{ name: "Data & budget", keywords: ["Excel", "Capital budgets", "KPIs"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 0 },
		{ language: "Yoruba", fluency: "Fluent", level: 0 },
		{ language: "Spanish", fluency: "Conversational", level: 0 },
	],
	titles: { certifications: "Training & Certification" },
	columns: { certifications: 2, awards: 2, skills: 3, languages: 3 },
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
