import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Karlsruhe. */
export const cerah: Persona = {
	name: "Leonie Fuchsberger",
	headline: "Absolventin Informatik · Frontend-Entwicklerin",
	email: "leonie.fuchsberger@example.com",
	phone: "+49 171 3920028",
	location: "Karlsruhe",
	website: {
		url: "https://example.com",
		label: "leoniefuchsberger.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/leonie-fuchsberger-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/leonie-fuchsberger-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Informatikabsolventin auf dem Weg in die erste Stelle als Frontend-Entwicklerin.** Praxissemester, Werkstudentenstelle und ein 16-wöchiger Kurs haben mich gelehrt, barrierefreie React-Oberflächen zu bauen, vor der Übergabe zu testen und früh um Feedback zu bitten.",
	education: [
		{
			school: "Hochschule Karlsruhe",
			degree: "Bachelor of Science",
			area: "Informatik",
			grade: "Note 1,6",
			location: "Karlsruhe",
			period: "10/2022 – 03/2026",
		},
		{
			school: "Pfinztal Frontend-Schule",
			degree: "Intensivkurs Frontend",
			area: "16 Wochen, berufsbegleitend",
			grade: "Beste von 40",
			location: "Online",
			period: "10/2024 – 01/2025",
		},
	],
	experience: [
		{
			company: "Tintenfass Lernsoftware",
			position: "Werkstudentin Frontend",
			location: "Heidelberg (remote)",
			period: "10/2025 – 03/2026",
			bullets: ["14 Komponenten in React und TypeScript für ein Lehrkräfte-Dashboard an 2.100 Schulen entwickelt."],
		},
		{
			company: "Fächerstadt Webwerk",
			position: "Praktikantin Webentwicklung",
			location: "Karlsruhe",
			period: "03/2025 – 08/2025",
			bullets: ["Terminformular einer Klinik in Vue neu gebaut; 30 % mehr abgeschlossene mobile Buchungen."],
		},
	],
	projects: [
		{
			name: "Praxisnotiz",
			period: "2026",
			description: "Offline-fähige Web-App für Wachstumsdaten von Kindern; 18 Freiwillige erfassten 1.300 Besuche.",
		},
		{
			name: "Stundenplaner Campus",
			period: "2024",
			description: "Next.js-App für Stundenpläne ohne Überschneidung; 2.300 Studierende im ersten Semester.",
		},
	],
	skills: [
		{
			name: "Frontend",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Qualität",
			keywords: ["Vitest", "Playwright", "Barrierefreiheit (WCAG)"],
		},
		{
			name: "Tools",
			keywords: ["Git", "Figma", "REST-APIs", "Vite"],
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
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 5,
		},
		{
			language: "Englisch",
			fluency: "Fließend (C1)",
			level: 4,
		},
		{
			language: "Japanisch",
			fluency: "Grundkenntnisse",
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
