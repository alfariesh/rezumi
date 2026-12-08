import type { Persona } from "../persona";

/** Cerah, the fresh-graduate page: a computer science graduate in New Mexico looking for a junior frontend role. */
export const cerah: Persona = {
	name: "Zoe Ramirez",
	headline: "Computer Science Graduate · Frontend Developer",
	email: "zoe.ramirez@example.com",
	phone: "+1 505 555 0132",
	location: "Albuquerque, New Mexico",
	website: { url: "https://example.com", label: "zoeramirez.example" },
	details: [
		{ icon: "linkedin-02", text: "linkedin.com/in/zoe-ramirez-frontend", link: "https://example.com" },
		{ icon: "github", text: "github.com/zoe-ramirez-frontend", link: "https://example.com" },
	],
	summary:
		"**Recent Computer Science graduate ready for a first role as a frontend developer.** Two internships and a 16-week bootcamp taught me to ship accessible React interfaces, write tests before handing work over and ask for review early. Comfortable with TypeScript, Next.js and remote teams.",
	education: [
		{
			school: "University of New Mexico",
			degree: "Bachelor of Science",
			area: "Computer Science",
			grade: "GPA 3.74 / 4.00",
			location: "Albuquerque",
			period: "Aug 2022 – May 2026",
		},
		{
			school: "Mesa Frontend Academy",
			degree: "Frontend Engineering Bootcamp",
			area: "16-week part-time program",
			grade: "Top graduate of 40",
			location: "Online",
			period: "Jan 2025 – Apr 2025",
		},
	],
	experience: [
		{
			company: "Inkwell Meadow Learning",
			position: "Frontend Developer Intern",
			location: "Denver (remote)",
			period: "Jan 2026 – May 2026",
			bullets: ["Built 14 React and TypeScript components for a teacher dashboard used by 2,100 schools."],
		},
		{
			company: "Sandia Web Works",
			position: "Web Developer Intern",
			location: "Albuquerque",
			period: "Jun 2025 – Aug 2025",
			bullets: ["Rebuilt a hospital’s outpatient booking form in Vue; completed bookings on mobile rose by 30%."],
		},
	],
	projects: [
		{
			name: "Clinic Notes",
			period: "2026",
			description:
				"Offline-first PWA for child growth records; 18 volunteers logged 1,300 visits in a three-month pilot.",
		},
		{
			name: "Campus timetable planner",
			period: "2024",
			description: "Next.js app that builds clash-free class schedules; used by 2,300 students in its first semester.",
		},
	],
	skills: [
		{ name: "Frontend", keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"] },
		{ name: "Quality", keywords: ["Vitest", "Playwright", "Accessibility (WCAG)"] },
		{ name: "Tools", keywords: ["Git", "Figma", "REST API", "Vite"] },
	],
	certifications: [
		{ title: "Meta Front-End Developer Professional Certificate", issuer: "Meta", date: "2025" },
		{ title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "2026" },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Native", level: 5 },
		{ language: "Japanese", fluency: "Basic", level: 2 },
	],
	columns: { projects: 2, skills: 3, certifications: 2, languages: 3 },
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
