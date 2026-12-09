import type { Persona } from "../persona";

/** Linen: an architect and lecturer in Weimar. */
export const linen: Persona = {
	name: "Konrad Lindner",
	headline: "Architekt & Dozent · Nachhaltiges Bauen",
	email: "konrad.lindner@example.com",
	phone: "+49 171 3920019",
	location: "Weimar",
	website: {
		url: "https://example.com",
		label: "konradlindner.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/konrad-lindner-architekt",
			link: "https://example.com",
		},
	],
	summary:
		"**Eingetragener Architekt mit zehn Jahren Praxis** in Wohnungsbau, Schulen und kleinen öffentlichen Gebäuden. Ich entwerfe zuerst für das Klima: dichte Hülle, Wintersonne und regionale Baustoffe, geprüft mit Tageslicht- und Energiemodellen. Daneben lehre ich Entwerfen an einer Hochschule.",
	experience: [
		{
			company: "Büro Schiefer & Lehm Architekten",
			position: "Projektleiter und Associate",
			location: "Weimar",
			period: "09/2020 – heute",
			bullets: [
				"Team von sechs Personen bei 14 Projekten mit 21.500 m² geleitet, vom Entwurf bis zur Übergabe.",
				"Heizwärmebedarf im Schnitt um 32 % gesenkt.",
				"Büro auf Revit umgestellt; vier statt neun Planrevisionen je Projekt.",
			],
		},
		{
			company: "Werkschule Ilmtal",
			position: "Lehrbeauftragter Architektur",
			location: "Weimar",
			period: "02/2021 – heute",
			bullets: [
				"Entwurfsstudio und Bauphysik für 70 Studierende pro Semester, Lehrbewertung 1,3.",
				"18 Abschlussarbeiten betreut; drei im Finale bundesweiter Wettbewerbe.",
			],
		},
		{
			company: "Fünfgiebel Architekten",
			position: "Architekt",
			location: "Leipzig",
			period: "08/2014 – 07/2018",
			bullets: [
				"Drei Wohngebäude mit 38.000 m² in einem zwölfköpfigen Team geplant.",
				"Bauleitung eines Hotels mit 64 Zimmern in Erfurt.",
			],
		},
	],
	projects: [
		{
			name: "Berufsschulcampus Saaleck",
			period: "2024",
			description: "3.800 m² für 600 Lernende; natürlich belüftet, Ziel DGNB Gold.",
		},
		{
			name: "Lesehaus am Mühlgraben",
			period: "2022",
			description: "260 m² Stadtteilbibliothek aus Lärche und altem Ziegel für 710.000 €.",
		},
		{
			name: "Haus am Hang, Rhön",
			period: "2021",
			description: "420 m² auf Stützen; 40 % weniger Netzstrom als im früheren Haus.",
		},
	],
	education: [
		{
			school: "Technische Universität Delft",
			degree: "Master of Science",
			area: "Architektur und Bautechnik",
			grade: "cum laude",
			location: "Delft, Niederlande",
			period: "2018 – 2020",
		},
		{
			school: "Bauhaus-Universität Weimar",
			degree: "Bachelor of Science",
			area: "Architektur",
			grade: "Note 1,4",
			location: "Weimar",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Software",
			keywords: ["Revit", "Rhino + Grasshopper", "AutoCAD", "Enscape", "SketchUp"],
		},
		{
			name: "Methoden",
			keywords: ["Passivhausplanung", "Tageslichtsimulation", "BIM-Koordination", "Bauleitung"],
		},
	],
	certifications: [
		{
			title: "Eingetragener Architekt",
			issuer: "Architektenkammer Thüringen",
			date: "2017",
		},
		{
			title: "Zertifizierter Passivhausplaner",
			issuer: "Passivhaus Institut",
			date: "2021",
		},
		{
			title: "Autodesk Certified Professional: Revit",
			issuer: "Autodesk",
			date: "2022",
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
			language: "Niederländisch",
			fluency: "Gut (B2)",
			level: 4,
		},
	],
	awards: [
		{
			title: "Gewinner, Öffentliches Bauen",
			awarder: "Grüner Baupreis Mitte",
			date: "2023",
		},
		{
			title: "Shortlist, Junge Architektur",
			awarder: "Architekturforum Saale",
			date: "2022",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
