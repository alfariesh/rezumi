import type { Persona } from "../persona";

/** Anggrek: a hospitality leader on the Baltic coast. */
export const anggrek: Persona = {
	name: "Charlotte von Behren",
	headline: "Direktorin Gästeerlebnis · Boutiquehotels",
	email: "c.vonbehren@example.com",
	phone: "+49 171 3920024",
	location: "Heringsdorf, Usedom",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/c-von-behren-hotel",
			link: "https://example.com",
		},
	],
	summary:
		"**Hotelmanagerin mit vierzehn Jahren Erfahrung in Luxus- und Boutiquehotels an Ostsee, Elbe und Alpenrand.** Ich verantworte das Gästeerlebnis in fünf Häusern und mache aus norddeutscher Gelassenheit verlässliche Servicestandards. Gemessen werde ich an Bewertungen, Stammgästen und Teamtreue.",
	experience: [
		{
			company: "Dünenrose Hotels",
			position: "Direktorin Gästeerlebnis",
			location: "Heringsdorf",
			period: "04/2021 – heute",
			bullets: [
				"Gästeerlebnis in fünf Häusern mit 212 Zimmern und Suiten verantwortet; 9 Führungskräfte, 140 Mitarbeitende.",
				"Bewertung der Gruppe von 9,1 auf 9,6 und Stammgastanteil von 18 % auf 31 % gesteigert.",
			],
		},
		{
			company: "Haus Bergahorn",
			position: "Leiterin Empfang und Gästebetreuung",
			location: "Garmisch-Partenkirchen",
			period: "01/2016 – 03/2021",
			bullets: ["Hotel mit 64 Zimmern eröffnet; im ersten vollen Jahr 82 % Auslastung und 4,8 von 5 Sternen."],
		},
		{
			company: "Hotel Fliederwehr",
			position: "Guest Relations Managerin",
			location: "Dresden",
			period: "08/2012 – 12/2015",
			bullets: ["Über 300 VIP- und Hochzeitsgruppen im Jahr betreut; 25 neue Mitarbeitende geschult."],
		},
	],
	education: [
		{
			school: "Hochschule Heilbronn",
			degree: "Master of Arts",
			area: "Hotelmanagement (berufsbegleitend)",
			grade: "Note 1,4",
			location: "Heilbronn",
			period: "2018 – 2020",
		},
		{
			school: "Hochschule Stralsund",
			degree: "Bachelor of Arts",
			area: "Tourismusmanagement",
			grade: "Note 1,6",
			location: "Stralsund",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Gästeerlebnis",
			keywords: ["Servicedesign", "Luxusstandards", "Beschwerdemanagement"],
		},
		{
			name: "Führung",
			keywords: ["Schulung", "Mehrere Häuser", "Budget"],
		},
		{
			name: "Systeme",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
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
			fluency: "Verhandlungssicher (C1)",
			level: 5,
		},
		{
			language: "Französisch",
			fluency: "Gut (B1)",
			level: 3,
		},
	],
	certifications: [
		{
			title: "Certified Hospitality Administrator (CHA)",
			issuer: "American Hotel & Lodging Educational Institute",
			date: "2022",
		},
		{
			title: "Ausbildereignung (AEVO)",
			issuer: "IHK Neubrandenburg",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Bestes Gästeerlebnis, Boutiquehotels",
			awarder: "Ostsee-Gastgeberpreis",
			date: "2025",
		},
	],
	columns: {
		skills: 3,
		languages: 3,
		certifications: 2,
	},
	layout: {
		main: ["summary", "experience", "education"],
		sidebar: ["skills", "languages", "certifications", "awards"],
	},
};
