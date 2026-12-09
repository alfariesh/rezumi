import type { Persona } from "../persona";

/** Tenun: a town planner in an invented town in Lancashire. */
export const tenun: Persona = {
	name: "Rebecca Fairclough",
	headline: "Town Planner · Infrastructure & Land Use",
	email: "rebecca.fairclough@example.com",
	phone: "01632 960816",
	location: "Hollinsford, Lancashire",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/rebecca-fairclough-plan",
			link: "https://example.com",
		},
	],
	summary: "**Town planner with eight years in local government**, linking geospatial data to infrastructure budgets.",
	experience: [
		{
			company: "Hollinsford Borough Council",
			position: "Infrastructure Planning Lead",
			location: "Hollinsford",
			period: "Apr 2022 – Present",
			bullets: [
				"Coordinate the infrastructure chapter of the Local Plan 2040 across nine departments.",
				"GIS dashboard for 1,850 road, drainage and water schemes, used in budget meetings since 2023.",
				"Share of priority schemes funded up from 54% to 81% over two budget rounds.",
			],
		},
		{
			company: "Hollinsford Borough Council",
			position: "Planning Officer",
			location: "Hollinsford",
			period: "Mar 2018 – Mar 2022",
			bullets: ["Ran community workshops in 12 wards with around 3,000 residents a year."],
		},
		{
			company: "Ribblesdale Planning Partnership",
			position: "Graduate Planner",
			location: "Preston",
			period: "Sep 2013 – Feb 2018",
			bullets: [],
		},
	],
	education: [
		{
			school: "University of Manchester",
			degree: "MSc",
			area: "Urban and Regional Planning (part-time)",
			grade: "Distinction",
			location: "Manchester",
			period: "2019 – 2021",
		},
		{
			school: "University of Liverpool",
			degree: "BA (Hons)",
			area: "Town and Regional Planning",
			grade: "2:1",
			location: "Liverpool",
			period: "2009 – 2013",
		},
	],
	certifications: [
		{
			title: "Chartered Town Planner, MRTPI",
			issuer: "Royal Town Planning Institute",
			date: "2022",
		},
		{
			title: "Facilitating Public Engagement",
			issuer: "Northern Local Government College",
			date: "2018",
		},
	],
	awards: [
		{
			title: "Employee of the Year",
			awarder: "Hollinsford Borough Council",
			date: "2024",
		},
		{
			title: "Runner-up, Public Sector Innovation",
			awarder: "North West Towns Network",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Planning",
			keywords: ["Local Plans", "Planning applications", "EIA"],
		},
		{
			name: "Geospatial",
			keywords: ["QGIS", "ArcGIS", "Land use mapping"],
		},
		{
			name: "Data & Budgets",
			keywords: ["Excel", "Capital planning", "Performance indicators"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 0,
		},
		{
			language: "French",
			fluency: "Good",
			level: 0,
		},
		{
			language: "British Sign Language",
			fluency: "Level 2",
			level: 0,
		},
	],
	titles: {
		certifications: "Training & Qualifications",
	},
	columns: {
		certifications: 2,
		awards: 2,
		skills: 3,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "certifications", "awards"],
		sidebar: ["skills", "languages"],
	},
};
