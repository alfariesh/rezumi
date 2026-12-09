import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in Berlin. */
export const kontras: Persona = {
	name: "Milan Petrovski",
	headline: "Art Director & Motion Designer",
	email: "milan.petrovski@example.com",
	phone: "+49 30 23125134",
	location: "Berlin",
	website: {
		url: "https://example.com",
		label: "milanpetrovski.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/milan-petrovski-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/milan-petrovski-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Art Director und Motion Designer mit neun Jahren Erfahrung in Design und Werbung**, vom Sechs-Sekunden-Spot bis zur 60 Meter breiten LED-Fassade. Ich führe Ideen von der ersten Skizze bis zum fertigen Rendering und bringe Animation, Illustration und 3D zu einer starken Bildsprache zusammen. Über 120 Mio. Aufrufe in TV, Netz und Außenwerbung.",
	experience: [
		{
			company: "Feuerstein & Lauf",
			position: "Art Director",
			location: "Berlin",
			period: "04/2022 – heute",
			bullets: [
				"Führung von sieben Designern und Animatoren für neun feste Kunden aus Telekommunikation, Banken und Konsumgütern.",
				"Weihnachtskampagne eines Mobilfunkanbieters verantwortet: 48 Mio. Aufrufe, Markenerinnerung plus 22 Punkte.",
				"Motion-Baukasten in After Effects und Cinema 4D entwickelt; vom Storyboard zum Schnitt in 9 statt 15 Tagen.",
			],
		},
		{
			company: "Studio Langsame Bahn",
			position: "Senior Motion Designer",
			location: "Berlin",
			period: "01/2019 – 03/2022",
			bullets: [
				"Über 140 TV- und Onlinespots für 30 Kunden animiert.",
				"3D-Produktion mit Cinema 4D und Redshift aufgebaut, 2021 bereits 30 % des Umsatzes.",
			],
		},
		{
			company: "Hochbrücke Medien",
			position: "Grafikdesigner",
			location: "Potsdam",
			period: "08/2017 – 12/2018",
			bullets: [
				"Tägliche Grafiken und Kurzvideos für ein Nachrichtenportal; Instagram von 80.000 auf 410.000 Follower.",
			],
		},
	],
	projects: [
		{
			name: "LED-Fassade „Stadtlichter“",
			period: "2025",
			description: "Zweiminütige 3D-Schleife zum Jubiläum einer Bank, gesehen von 2,3 Mio. Menschen pro Woche.",
		},
		{
			name: "Schriftserie „Bewegte Sprüche“",
			period: "2023",
			description: "30 animierte Sprichwörter aus aller Welt; 1,4 Mio. Aufrufe auf Instagram und Vimeo.",
		},
	],
	education: [
		{
			school: "Universität der Künste Berlin",
			degree: "Bachelor of Arts",
			area: "Visuelle Kommunikation",
			grade: "Note 1,4",
			location: "Berlin",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Art Direction",
			keywords: ["Kampagnenideen", "Storyboards", "Typografie"],
		},
		{
			name: "Motion",
			keywords: ["2D-Animation", "3D & CGI", "Bewegte Schrift"],
		},
		{
			name: "Tools",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Gold, Motion Graphics",
			awarder: "Werbefestival Havelufer",
			date: "2025",
		},
		{
			title: "Bester Vorspann",
			awarder: "Berliner Bewegtbildtage Ost",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
