import type { Persona } from "../persona";

/** Anggrek: a hospitality leader in Biarritz. */
export const anggrek: Persona = {
	name: "Margaux Etcheverry",
	headline: "Directrice de l’expérience client · Hôtels de charme",
	email: "margaux.etcheverry@example.com",
	phone: "06 39 98 70 24",
	location: "Biarritz",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/margaux-etcheverry-hotel",
			link: "https://example.com",
		},
	],
	summary:
		"**Hôtelière forte de quatorze ans d’expérience en hôtellerie de luxe et de charme au Pays basque, à Annecy et à Paris.** Je pilote l’expérience client de cinq hôtels et fais de l’accueil chaleureux un standard de service constant. Je me mesure aux avis, aux clients fidèles et à la stabilité des équipes.",
	experience: [
		{
			company: "Maisons Hôtelières de la Côte Basque",
			position: "Directrice de l’expérience client",
			location: "Biarritz",
			period: "04/2021 – aujourd’hui",
			bullets: [
				"Expérience client de cinq hôtels, 212 chambres et suites ; 9 managers, 140 collaborateurs.",
				"Note du groupe passée de 9,1 à 9,6 et clients fidèles de 18 % à 31 %.",
			],
		},
		{
			company: "Hôtel Les Aiguilles Douces",
			position: "Cheffe de réception & relation client",
			location: "Annecy",
			period: "01/2016 – 03/2021",
			bullets: ["Ouverture d’un hôtel de 64 chambres ; 82 % d’occupation et 4,8/5 dès la première année pleine."],
		},
		{
			company: "Hôtel du Passage Vivienne",
			position: "Responsable relation client",
			location: "Paris",
			period: "08/2012 – 12/2015",
			bullets: ["Plus de 300 groupes VIP et mariages par an ; formation de 25 nouveaux collaborateurs."],
		},
	],
	education: [
		{
			school: "Institut Paul Bocuse",
			degree: "MSc",
			area: "Management hôtelier (en alternance)",
			grade: "Mention Très bien",
			location: "Écully",
			period: "2018 – 2020",
		},
		{
			school: "Université de Pau et des Pays de l’Adour",
			degree: "Licence professionnelle",
			area: "Management du tourisme",
			grade: "Mention Bien",
			location: "Bayonne",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Expérience client",
			keywords: ["Design de service", "Standards luxe", "Gestion des réclamations"],
		},
		{
			name: "Management",
			keywords: ["Formation", "Multi-sites", "Budget"],
		},
		{
			name: "Outils",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
		},
	],
	languages: [
		{
			language: "Français",
			fluency: "Langue maternelle",
			level: 5,
		},
		{
			language: "Anglais",
			fluency: "Bilingue",
			level: 5,
		},
		{
			language: "Espagnol",
			fluency: "Courant (B2)",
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
			title: "Formateur professionnel d’adultes",
			issuer: "AFPA",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Meilleure expérience client, hôtel de charme",
			awarder: "Prix de l’hospitalité Atlantique Sud",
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
