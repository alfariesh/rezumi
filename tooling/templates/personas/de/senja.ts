import type { Persona } from "../persona";

/** Senja: a creative director and photographer in Leipzig. */
export const senja: Persona = {
	photo: "de-senja.webp",
	name: "Matthias Brandl",
	headline: "Creative Director & Fotograf",
	email: "matthias.brandl@example.com",
	phone: "+49 171 3920023",
	location: "Leipzig",
	website: {
		url: "https://example.com",
		label: "matthiasbrandl.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@matthias.brandl.studio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/matthias-brandl-studio",
			link: "https://example.com",
		},
	],
	summary:
		"**Creative Director und Fotograf, der seine Kampagnen noch selbst fotografiert.** Seit acht Jahren entwickle ich Marken für Röstereien, Webereien und Outdoor-Labels, vom ersten Moodboard bis zur letzten Retusche. Ich mag kleine Teams, ehrliches Licht und Ideen, die auf Plakat und Handy gleich gut funktionieren.",
	experience: [
		{
			company: "Agentur Farnwinkel",
			position: "Creative Director",
			location: "Leipzig",
			period: "03/2023 – heute",
			bullets: [
				"Führung von 12 Designern, Textern und Fotografen für 20 feste Kunden.",
				"21 von 36 Pitches in zwei Jahren gewonnen; Umsatz um 64 % gestiegen.",
				"Eigenes Foto- und Videostudio aufgebaut; Produktionskosten um 35 % gesenkt.",
			],
		},
		{
			company: "Agentur Farnwinkel",
			position: "Art Director",
			location: "Leipzig",
			period: "01/2020 – 02/2023",
			bullets: [
				"45 Kampagnen für Food, Mode und Tourismus in Print, Social und Video verantwortet.",
				"Neun lokale Marken neu gestaltet; Interaktionen im Schnitt 2,4-mal so hoch.",
			],
		},
		{
			company: "Studio Versatz Ost",
			position: "Junior Grafikdesigner",
			location: "Dresden",
			period: "07/2018 – 12/2019",
			bullets: ["Verpackungen für 30 Produkte, eine Serie heute in 1.400 Märkten."],
		},
		{
			company: "Matthias Brandl Fotografie",
			position: "Werbe- und Editorialfotograf",
			location: "Leipzig",
			period: "2017 – heute",
			bullets: [
				"Food, Produkte und Porträts für über 60 Kunden, 14 Magazincover.",
				"Monatlicher Lichtworkshop für 15 Teilnehmende.",
			],
		},
	],
	projects: [
		{
			name: "Hochland Kaffee · „Vom Hang“",
			period: "2025",
			description: "Kampagne auf drei Farmen in Peru; 12 Mio. Videoaufrufe, 40 % mehr Onlineumsatz im Quartal.",
		},
		{
			name: "Neuer Auftritt für Wollspinnerei Rittergrün",
			period: "2024",
			description: "Marke, Lookbook und Ladengestaltung; erste Kollektion nach neun Tagen ausverkauft.",
		},
		{
			name: "„Stadt nach dem Regen“, Einzelausstellung",
			period: "2022",
			description: "28 Nachtaufnahmen aus Leipzig in der Galerie Erlenraum; 3.100 Gäste.",
		},
	],
	education: [
		{
			school: "Hochschule für Grafik und Buchkunst",
			degree: "Diplom",
			area: "Buchkunst/Grafik-Design",
			grade: "Note 1,5",
			location: "Leipzig",
			period: "2012 – 2018",
		},
	],
	skills: [
		{
			name: "Kreation",
			keywords: ["Creative Direction", "Markenauftritt", "Art Direction", "Storyboards"],
		},
		{
			name: "Fotografie",
			keywords: ["Produkt", "Editorial", "Porträt", "Licht"],
		},
		{
			name: "Tools",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Gold, Markenauftritt",
			awarder: "Sächsischer Gestaltungspreis Elster",
			date: "2024",
		},
		{
			title: "Gewinner, Straßenfotografie",
			awarder: "Fotopreis Neues Licht",
			date: "2021",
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
			language: "Spanisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	interests: [
		{
			name: "Analogfotografie",
		},
		{
			name: "Bergwandern",
		},
		{
			name: "Schallplatten",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
