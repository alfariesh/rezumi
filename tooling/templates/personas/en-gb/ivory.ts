import type { Persona } from "../persona";

/** Ivory: a product designer for health apps in Liverpool. */
export const ivory: Persona = {
	name: "Grace Liu",
	headline: "Senior Product Designer · Design Systems",
	email: "grace.liu@example.com",
	phone: "0151 496 0183",
	location: "Liverpool",
	website: {
		url: "https://example.com",
		label: "graceliu.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/grace-liu-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/grace-liu-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Product designer with ten years in health and mobility apps.** I build design systems that let teams ship consistent interfaces faster, and back big changes with interviews, usability tests and the numbers after launch.",
	experience: [
		{
			company: "Pocket Surgery",
			position: "Senior Product Designer, Design System",
			location: "Liverpool",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead the Lantern design system: 140 components for nine teams across web, iOS and Android.",
				"Time to build a new screen down 38%; UI bugs found in QA halved.",
				"Redesigned video consultations after 30 interviews; completion up from 61% to 79%.",
			],
		},
		{
			company: "Hopwheel",
			position: "Product Designer",
			location: "Manchester",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Designed the app for 45,000 drivers and tested every release in three cities.",
				"Simplified balance top-ups; 27% fewer support enquiries about payments.",
			],
		},
		{
			company: "Studio Three Points",
			position: "UI/UX Designer",
			location: "Liverpool",
			period: "Aug 2016 – Jun 2019",
			bullets: ["Designed websites and apps for over 20 clients in retail, banking and education."],
		},
	],
	projects: [
		{
			name: "Lantern Design System",
			period: "2022 – 2025",
			description: "Tokens, a Figma library and React components; grew from two to nine teams in 18 months.",
		},
		{
			name: "GP Booking for Older Patients",
			period: "2024",
			description: "Field research with 24 people over 60; larger type and voice guidance doubled bookings.",
		},
	],
	education: [
		{
			school: "Liverpool John Moores University",
			degree: "BA (Hons)",
			area: "Interaction Design",
			grade: "First-class honours",
			location: "Liverpool",
			period: "2012 – 2016",
		},
	],
	skills: [
		{
			name: "Design",
			keywords: ["Design systems", "Interaction design", "Prototyping", "Accessibility"],
		},
		{
			name: "Research",
			keywords: ["Interviews", "Usability testing", "Diary studies"],
		},
		{
			name: "Tools",
			keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"],
		},
	],
	awards: [
		{
			title: "Gold, Digital Health",
			awarder: "Merseyside Digital Design Awards",
			date: "2024",
		},
		{
			title: "Finalist, Inclusive Design",
			awarder: "Open Access Forum",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
