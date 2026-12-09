import type { Persona } from "../persona";

/** Summit: the finance chief of a listed power producer in Düsseldorf. */
export const summit: Persona = {
	name: "Dr. Henrik Osterkamp",
	headline: "Finanzvorstand · Energie & Konsumgüter",
	email: "henrik.osterkamp@example.com",
	phone: "+49 171 3920012",
	location: "Düsseldorf",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/h-osterkamp-cfo",
			link: "https://example.com",
		},
	],
	summary:
		"**Finanzvorstand mit 25 Jahren Erfahrung in börsennotierten Energie- und Konsumgüterunternehmen.** Börsengang eines Stromerzeugers verantwortet, 1 Mrd. € Schulden refinanziert und über 80 Mio. € Kosten eingespart.",
	experience: [
		{
			company: "Norderwind Kraftwerke AG",
			position: "Finanzvorstand (CFO)",
			location: "Düsseldorf",
			period: "01/2019 – heute",
			bullets: [
				"Börsengang 2021 in Frankfurt geleitet, 310 Mio. € am oberen Ende der Preisspanne.",
				"Projektschulden über 1 Mrd. € refinanziert: Laufzeit auf 12 Jahre verlängert, Zinskosten um 180 Basispunkte gesenkt.",
				"Finanzierung einer 1,4-GW-Pipeline (40 % erneuerbar) über Green Loans und ein Joint Venture gesichert.",
				"Verantwortung für Finanzen, Steuern, Treasury und Investor Relations mit 140 Mitarbeitenden.",
			],
		},
		{
			company: "Dinkelmoor Lebensmittel AG",
			position: "Bereichsleiter Finanzen",
			location: "Münster",
			period: "03/2013 – 12/2018",
			bullets: [
				"Kostenprogramm in neun Werken mit 58 Mio. € Einsparung; EBITDA-Marge von 11 % auf 15 % erhöht.",
				"Working Capital um 80 Mio. € reduziert und erste Konzernanleihe über 150 Mio. € begeben.",
			],
		},
		{
			company: "Agrarkontor Weserland",
			position: "Leiter Konzern-Treasury",
			location: "Bremen",
			period: "07/2007 – 02/2013",
			bullets: ["Zentrales Treasury für 22 Gesellschaften aufgebaut; 350 Mio. € Exporterlöse pro Jahr abgesichert."],
		},
		{
			company: "Dresen Wulff Wirtschaftsprüfung",
			position: "Prüfungsassistent bis Prüfungsleiter",
			location: "Köln",
			period: "09/2000 – 06/2005",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universität zu Köln",
			degree: "Promotion (Dr. rer. pol.)",
			area: "Finanzierung",
			location: "Köln",
			period: "2005 – 2007",
		},
		{
			school: "Universität Münster",
			degree: "Diplom-Kaufmann",
			area: "Rechnungswesen",
			location: "Münster",
			period: "1995 – 2000",
		},
	],
	volunteer: [
		{
			organization: "Stiftung Lernbrücke Niederrhein",
			location: "",
			period: "2016 – heute",
			description: "Schatzmeister; 380 Stipendien vergeben.",
		},
		{
			organization: "CFO-Kreis Energiewende West",
			location: "",
			period: "2020 – heute",
			description: "Mitglied des Beirats.",
		},
	],
	certifications: [
		{
			title: "Steuerberaterexamen",
			issuer: "Steuerberaterkammer Köln",
			date: "2004",
		},
		{
			title: "Certified Corporate Treasurer",
			issuer: "Treasury-Kolleg Rhein",
			date: "2009",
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
			fluency: "Verhandlungssicher",
			level: 0,
		},
		{
			language: "Niederländisch",
			fluency: "Gut",
			level: 0,
		},
	],
	titles: {
		volunteer: "Mandate & Ehrenamt",
	},
	columns: {
		volunteer: 2,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "experience", "education", "volunteer"],
		sidebar: ["certifications", "languages"],
	},
};
