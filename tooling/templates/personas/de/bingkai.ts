import type { Persona } from "../persona";

/** Bingkai: a policy researcher on local finance in Speyer. */
export const bingkai: Persona = {
	name: "Dr. Miriam Adeleke",
	headline: "Wissenschaftliche Referentin · Kommunalfinanzen",
	email: "miriam.adeleke@example.com",
	phone: "+49 171 3920027",
	location: "Speyer",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/miriam-adeleke-policy",
			link: "https://example.com",
		},
		{
			icon: "id-card",
			text: "ORCID 0000-0003-5557-1809",
			link: "https://example.com",
		},
	],
	summary:
		"**Politikwissenschaftlerin mit elf Jahren Forschung zu Kommunalfinanzen, Förderprogrammen und Daseinsvorsorge im ländlichen Raum.** Ich konzipiere Feldstudien, bereite Ergebnisse für Ministerien und Kommunen auf und lehre Politikfeldanalyse.",
	experience: [
		{
			company: "Institut für Gemeindepolitik Rheinaue",
			position: "Wissenschaftliche Referentin",
			location: "Speyer",
			period: "03/2021 – heute",
			bullets: [
				"Programm Kommunalfinanzen geleitet: 6 Forschende, 1,6 Mio. € Drittmittel, 11 Studien seit 2021.",
				"1.200 Gemeinden zur Verwendung von Fördermitteln befragt; Ergebnisse flossen 2024 in den Finanzausgleich eines Landes ein.",
			],
		},
		{
			company: "Hochschule Queichtal",
			position: "Lehrbeauftragte, Verwaltungswissenschaft",
			location: "Landau",
			period: "02/2022 – heute",
			bullets: ["Politikfeldanalyse und Methoden für 90 Studierende pro Semester; 14 Abschlussarbeiten betreut."],
		},
		{
			company: "Projekt Dorfstimmen",
			position: "Wissenschaftliche Mitarbeiterin",
			location: "Kassel",
			period: "07/2015 – 07/2019",
			bullets: ["Haushaltsbefragungen in 60 Gemeinden in Hessen und Thüringen; 40 Interviewer geschult."],
		},
	],
	education: [
		{
			school: "Universität Konstanz",
			degree: "Promotion (Dr. rer. soc.)",
			area: "Politik- und Verwaltungswissenschaft",
			location: "Konstanz",
			period: "2017 – 2021",
		},
		{
			school: "Philipps-Universität Marburg",
			degree: "Master of Arts",
			area: "Politikwissenschaft",
			grade: "Note 1,2",
			location: "Marburg",
			period: "2012 – 2015",
		},
	],
	publications: [
		{
			title: "Wer bekommt die Dorfförderung? Befunde aus 1.200 Gemeinden",
			publisher: "Zeitschrift für Gemeindefinanzen 8(2)",
			date: "2025",
			description: "Mit M. Lindholm und P. Hartwig",
		},
		{
			title: "Leistungsbezogene Zuweisungen und die Qualität der Daseinsvorsorge",
			publisher: "Beiträge zur Landespolitik 12(1)",
			date: "2024",
		},
	],
	awards: [
		{
			title: "Forschungsförderung, 220.000 €",
			awarder: "Gemeinsinn Forschungsfonds",
			date: "2023",
		},
		{
			title: "Bester Beitrag, Kommunalpolitik",
			awarder: "Kongress Stadt und Land",
			date: "2024",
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
			fluency: "Verhandlungssicher (C2)",
			level: 5,
		},
		{
			language: "Französisch",
			fluency: "Gut (B2)",
			level: 4,
		},
	],
	titles: {
		awards: "Auszeichnungen & Drittmittel",
	},
	columns: {
		awards: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "publications"],
		sidebar: ["awards", "languages"],
	},
};
