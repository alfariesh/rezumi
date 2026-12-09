import type { Persona } from "../persona";

/** Sekar: a textile designer and dye researcher in Plauen. */
export const sekar: Persona = {
	name: "Ronja Steinbach",
	headline: "Textildesignerin & Forscherin für Pflanzenfarben",
	email: "ronja.steinbach@example.com",
	phone: "+49 171 3920040",
	location: "Plauen",
	website: {
		url: "https://example.com",
		label: "ronjasteinbach.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@ronja.steinbach.textil",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/ronja-steinbach-textil",
			link: "https://example.com",
		},
	],
	summary:
		"**Textildesignerin, die Pflanzenfarben und Handweberei in heutige Kollektionen bringt.** Seit zehn Jahren arbeite ich mit Webereien im Vogtland und Erzgebirge, entwerfe Muster und Farbwelten für Mode und Interieur und dokumentiere die Techniken dahinter. Daneben lehre und forsche ich.",
	experience: [
		{
			company: "Atelier Krapp & Moos",
			position: "Gründerin und leitende Textildesignerin",
			location: "Plauen",
			period: "06/2021 – heute",
			bullets: [
				"Vier Kollektionen im Jahr mit 22 Weberinnen und Färbern; Umsatz seit 2022 verdreifacht.",
				"14 Pflanzenfarben aus Walnuss, Waid und Goldrute mit Waschechtheit 4 entwickelt.",
			],
		},
		{
			company: "Werkkunstschule Elstertal",
			position: "Lehrbeauftragte Textildesign",
			location: "Plauen",
			period: "02/2022 – heute",
			bullets: [
				"Färbetechniken und Oberflächengestaltung für 60 Studierende pro Semester.",
				"Zweijährige Studie zu 120 historischen Webmustern geleitet (78.000 €).",
			],
		},
		{
			company: "Webkante Berlin",
			position: "Textildesignerin",
			location: "Berlin",
			period: "08/2016 – 05/2021",
			bullets: ["Drucke und Gewebe für elf Kollektionen in 45 Geschäften entworfen."],
		},
	],
	projects: [
		{
			name: "Archiv Vogtländer Webmuster",
			period: "2024 – 2025",
			description:
				"340 Decken aus Familienbesitz fotografiert und katalogisiert; 18.000 Besuche im offenen Online-Archiv.",
		},
		{
			name: "„Erdfarben“, Einzelausstellung",
			period: "2023",
			description: "20 pflanzengefärbte Arbeiten in der Galerie Flussknie; 12 verkauft.",
		},
	],
	education: [
		{
			school: "Burg Giebichenstein Kunsthochschule Halle",
			degree: "Master of Arts",
			area: "Textildesign",
			location: "Halle (Saale)",
			period: "2014 – 2016",
			description: "Masterarbeit: Farbechtheit von Eichenrinde auf Leinen und Seide.",
		},
		{
			school: "Westsächsische Hochschule Zwickau",
			degree: "Bachelor of Arts",
			area: "Textilkunst/Textildesign",
			grade: "Note 1,4",
			location: "Schneeberg",
			period: "2010 – 2014",
		},
	],
	skills: [
		{
			name: "Textildesign",
			keywords: ["Handweberei", "Musterentwicklung", "Oberflächen"],
		},
		{
			name: "Farbe",
			keywords: ["Pflanzenfarben", "Waid", "Echtheitsprüfung"],
		},
		{
			name: "Forschung",
			keywords: ["Felddokumentation", "Interviews", "Archivierung"],
		},
		{
			name: "Tools",
			keywords: ["Illustrator", "Photoshop", "NedGraphics", "Procreate"],
		},
	],
	awards: [
		{
			title: "Gold, Textilhandwerk",
			awarder: "Handwerkspreis Mittelgebirge",
			date: "2025",
		},
		{
			title: "Nachwuchsdesignerin des Jahres",
			awarder: "Stoffwoche Elbtal",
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
			language: "Tschechisch",
			fluency: "Grundkenntnisse",
			level: 2,
		},
	],
	interests: [
		{
			name: "Quilten",
		},
		{
			name: "Akkordeon",
		},
		{
			name: "Färbergarten",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
