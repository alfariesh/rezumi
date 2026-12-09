import type { Persona } from "../persona";

/** Anggrek: a hospitality leader in the Lake District. */
export const anggrek: Persona = {
	name: "Fiona Heathcote",
	headline: "Director of Guest Experience · Boutique Hotels",
	email: "fiona.heathcote@example.com",
	phone: "07700 900724",
	location: "Windermere, Cumbria",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/fiona-heathcote-hotels",
			link: "https://example.com",
		},
	],
	summary:
		"**Hotel manager with fourteen years in luxury and boutique hotels in the Lake District, Edinburgh and the Cotswolds.** I am responsible for the guest experience across five hotels and turn warm hospitality into a consistent standard of service. I measure myself by reviews, returning guests and team loyalty.",
	experience: [
		{
			company: "Brackenfold Hotels",
			position: "Director of Guest Experience",
			location: "Windermere",
			period: "Apr 2021 – Present",
			bullets: [
				"Responsible for the guest experience at five hotels with 212 rooms and suites; 9 managers, 140 staff.",
				"Group rating up from 9.1 to 9.6 and returning guests from 18% to 31%.",
			],
		},
		{
			company: "Thornacre House",
			position: "Head of Front Office & Guest Relations",
			location: "Chipping Campden",
			period: "Jan 2016 – Mar 2021",
			bullets: ["Opened a 64-room hotel; 82% occupancy and 4.8 out of 5 stars in the first full year."],
		},
		{
			company: "The Old Wynd Hotel",
			position: "Guest Relations Manager",
			location: "Edinburgh",
			period: "Aug 2012 – Dec 2015",
			bullets: ["Handled over 300 VIP groups and weddings a year; trained 25 new staff."],
		},
	],
	education: [
		{
			school: "University of Surrey",
			degree: "MSc",
			area: "International Hospitality Management (part-time)",
			grade: "Distinction",
			location: "Guildford",
			period: "2018 – 2020",
		},
		{
			school: "Oxford Brookes University",
			degree: "BA (Hons)",
			area: "Hospitality Management",
			grade: "2:1",
			location: "Oxford",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Guest Experience",
			keywords: ["Service design", "Luxury standards", "Complaint handling"],
		},
		{
			name: "Leadership",
			keywords: ["Training", "Multi-site", "Budgets"],
		},
		{
			name: "Systems",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "French",
			fluency: "Fluent",
			level: 5,
		},
		{
			language: "Italian",
			fluency: "Good",
			level: 3,
		},
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{
			title: "Level 3 Award in Education and Training",
			issuer: "City & Guilds",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Best Guest Experience, Boutique Hotel",
			awarder: "Fellside Hospitality Awards",
			date: "2025",
		},
	],
	columns: {
		skills: 3,
		languages: 3,
		certifications: 2,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
