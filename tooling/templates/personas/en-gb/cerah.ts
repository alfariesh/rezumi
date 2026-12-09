import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Leicester. */
export const cerah: Persona = {
	name: "Aisha Mistry",
	headline: "Computer Science Graduate · Frontend Developer",
	email: "aisha.mistry@example.com",
	phone: "0116 496 0428",
	location: "Leicester",
	website: {
		url: "https://example.com",
		label: "aishamistry.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/aisha-mistry-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/aisha-mistry-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Computer science graduate looking for a first role as a frontend developer.** A placement, part-time work and a 16-week bootcamp taught me to build accessible React interfaces, test before I hand work over and ask for feedback early.",
	education: [
		{
			school: "University of Leicester",
			degree: "BSc (Hons)",
			area: "Computer Science",
			grade: "First-class honours",
			location: "Leicester",
			period: "2022 – 2026",
		},
		{
			school: "Soar Code School",
			degree: "Frontend Intensive",
			area: "16 weeks, part-time",
			grade: "Top of a cohort of 40",
			location: "Online",
			period: "Oct 2024 – Jan 2025",
		},
	],
	experience: [
		{
			company: "Chalkboard Learning",
			position: "Part-time Frontend Developer",
			location: "Loughborough (remote)",
			period: "Oct 2025 – Mar 2026",
			bullets: ["Built 14 React and TypeScript components for a teacher dashboard used in 2,100 schools."],
		},
		{
			company: "Swiftway Web Studio",
			position: "Web Development Placement",
			location: "Leicester",
			period: "Mar 2025 – Aug 2025",
			bullets: ["Rebuilt a clinic booking form in Vue; 30% more mobile bookings completed."],
		},
	],
	projects: [
		{
			name: "Clinic Notes",
			period: "2026",
			description: "Offline web app for child growth records; 18 volunteers logged 1,300 visits.",
		},
		{
			name: "Campus Timetable Planner",
			period: "2024",
			description: "Next.js app for clash-free timetables; 2,300 students in its first term.",
		},
	],
	skills: [
		{
			name: "Frontend",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Quality",
			keywords: ["Vitest", "Playwright", "Accessibility (WCAG)"],
		},
		{
			name: "Tools",
			keywords: ["Git", "Figma", "REST APIs", "Vite"],
		},
	],
	certifications: [
		{
			title: "Meta Front-End Developer Professional Certificate",
			issuer: "Meta",
			date: "2025",
		},
		{
			title: "AWS Certified Cloud Practitioner",
			issuer: "Amazon Web Services",
			date: "2026",
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Gujarati",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Japanese",
			fluency: "Basic",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
