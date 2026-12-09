import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at the University of Rostock. */
export const cendekia: Persona = {
	name: "PD Dr. Wiebke Harmsen",
	headline: "Privatdozentin · Meeresökologie",
	email: "wiebke.harmsen@example.com",
	phone: "+49 171 3920013",
	location: "Rostock",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0002-5551-7304",
			link: "https://example.com",
		},
	],
	summary: "**Meeresökologin mit Schwerpunkt Seegraswiesen der Ostsee.** Zwölf Jahre Feldforschung.",
	experience: [
		{
			company: "Universität Rostock",
			position: "Privatdozentin, Institut für Biowissenschaften",
			location: "Rostock",
			period: "2023 – heute",
			bullets: [
				"Leitung der Arbeitsgruppe Küstenökologie: 14 Promovierende und Masterstudierende, 22 Messstationen.",
				"Lehre in Meeresökologie und Biostatistik für 160 Studierende im Jahr; 40 Abschlussarbeiten betreut.",
			],
		},
		{
			company: "Universität Rostock",
			position: "Wissenschaftliche Mitarbeiterin",
			location: "Rostock",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universität Bremen",
			degree: "Promotion (Dr. rer. nat.)",
			area: "Meeresbiologie",
			grade: "magna cum laude",
			location: "Bremen",
			period: "2012 – 2016",
			description: "Dissertation: Hitzetoleranz von Seegras unter dauerhafter Trübung.",
		},
		{
			school: "Christian-Albrechts-Universität zu Kiel",
			degree: "Master of Science",
			area: "Biologische Ozeanographie",
			grade: "Note 1,2",
			location: "Kiel",
			period: "2010 – 2012",
			description: "Masterarbeit: Wiederansiedlung von Seegras in der Kieler Förde.",
		},
		{
			school: "Universität Greifswald",
			degree: "Bachelor of Science",
			area: "Biologie",
			grade: "Note 1,5",
			location: "Greifswald",
			period: "2007 – 2010",
		},
	],
	publications: [
		{
			title: "Trübung bestimmt das Absterben von Seegras in der südlichen Ostsee",
			publisher: "Zeitschrift für Küstenökologie 14(2)",
			date: "2025",
			description: "Mit R. Behnke, D. Lorenzen und J. Maas",
		},
		{
			title: "Fototransekte mit Freiwilligen: günstiges Monitoring flacher Küsten",
			publisher: "Küste und Meer 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Zostera marina across a turbidity gradient",
			publisher: "Baltic Ecology Letters 31(4)",
			date: "2022",
		},
		{
			title: "Erholung der Fischbestände nach der Hitzewelle 2018",
			publisher: "Ostsee-Forschung 7(1)",
			date: "2022",
			description: "Mit R. Behnke (Erstautor) und B. Stein",
		},
		{
			title: "Trübe Refugien: Seegras unter chronischem Sedimenteintrag",
			publisher: "Zeitschrift für Küstenökologie 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Seegraswiesen im Klimawandel (Projektleitung)",
			awarder: "Forschungsfonds Blaue Küste · 390.000 €",
			date: "2023 – 2026",
		},
		{
			title: "Fischer als Küstenbeobachter (Projektleitung)",
			awarder: "Stiftung Boddenforschung · 140.000 €",
			date: "2021 – 2023",
		},
	],
	languages: [
		{
			language: "Deutsch",
			fluency: "Muttersprache",
			level: 0,
		},
		{
			language: "Englisch",
			fluency: "Verhandlungssicher (C2)",
			level: 0,
		},
	],
	titles: {
		awards: "Drittmittel",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
