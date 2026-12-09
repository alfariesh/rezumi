import type { Persona } from "../persona";

/** Ivory: a senior product designer leading design systems and research at a health app in San Francisco. */
export const ivory: Persona = {
	name: "Naomi Park",
	headline: "Senior Product Designer · Design Systems",
	email: "naomi.park@example.com",
	phone: "+1 415 555 0183",
	location: "San Francisco, California",
	website: { url: "https://example.com", label: "naomipark.example" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/naomi-park-systems", link: "https://example.com" },
		{ icon: "dribbble", text: "dribbble.com/naomi-park-systems", link: "https://example.com" },
	],
	summary:
		"**Product designer with ten years in health and mobility apps.** I build design systems that let squads ship consistent screens faster, and I back every big change with research: interviews, usability tests and the numbers after launch.",
	experience: [
		{
			company: "Marlow Pier Health",
			position: "Senior Product Designer, Design Systems",
			location: "San Francisco",
			period: "Mar 2022 – Present",
			bullets: [
				"Lead the Lantern design system: 140 components and tokens used by 9 squads on web, iOS and Android.",
				"Cut design-to-build time for new screens by 38% and halved UI defects caught in QA.",
				"Redesigned telehealth booking after 30 patient interviews; completed bookings rose from 61% to 79%.",
			],
		},
		{
			company: "Curbside Mobility",
			position: "Product Designer",
			location: "Oakland",
			period: "Jul 2019 – Feb 2022",
			bullets: [
				"Designed the partner app for 45,000 drivers; tested every release with drivers at three hubs.",
				"Simplified the in-app wallet top-up; payment support tickets fell by 27%.",
			],
		},
		{
			company: "Nine Pixel Studio",
			position: "UI/UX Designer",
			location: "San Jose",
			period: "Aug 2016 – Jun 2019",
			bullets: ["Designed websites and apps for 20+ clients in retail, banking and education."],
		},
	],
	projects: [
		{
			name: "Lantern Design System",
			period: "2022 – 2025",
			description: "Tokens, a Figma library and a React kit with docs; adopted by 9 squads, up from 2, in 18 months.",
		},
		{
			name: "Clinic booking for older patients",
			period: "2024",
			description:
				"Field research with 24 patients over 60; larger type and voice prompts doubled their completed bookings.",
		},
	],
	education: [
		{
			school: "San José State University",
			degree: "Bachelor of Fine Arts",
			area: "Graphic Design",
			grade: "GPA 3.62",
			location: "San Jose",
			period: "2012 – 2016",
		},
	],
	skills: [
		{ name: "Design", keywords: ["Design systems", "Interaction design", "Prototyping", "Accessibility"] },
		{ name: "Research", keywords: ["Interviews", "Usability testing", "Diary studies"] },
		{ name: "Tools", keywords: ["Figma", "Tokens Studio", "Storybook", "Maze"] },
	],
	awards: [
		{ title: "Gold, Digital Health Product", awarder: "Bay Digital Design Awards", date: "2024" },
		{ title: "Finalist, Inclusive Design Challenge", awarder: "Open Access Design Forum", date: "2023" },
	],
	columns: { projects: 2, skills: 3 },
	layout: { main: ["summary", "experience", "projects", "education"], sidebar: ["skills", "awards"] },
};
