import type { Persona } from "../persona";

/** Cendekia: a marine ecologist at the Universidad de Cádiz. */
export const cendekia: Persona = {
	name: "Dra. Lourdes Aguilera Bernal",
	headline: "Profesora Titular · Ecología Marina",
	email: "lourdes.aguilera@example.com",
	phone: "+34 677 555 013",
	location: "Puerto Real, Cádiz",
	details: [
		{
			icon: "id-card",
			text: "ORCID 0000-0002-5554-3196",
			link: "https://example.com",
		},
	],
	summary:
		"**Ecóloga marina que estudia las praderas de fanerógamas de la bahía de Cádiz.** Doce años de trabajo de campo.",
	experience: [
		{
			company: "Universidad de Cádiz",
			position: "Profesora Titular, Facultad de Ciencias del Mar",
			location: "Puerto Real",
			period: "2023 – Actualidad",
			bullets: [
				"Dirijo el grupo de ecología litoral: 14 doctorandos y alumnos de máster, 22 estaciones.",
				"Imparto ecología marina y bioestadística a 160 alumnos al año; 40 TFG y TFM dirigidos.",
			],
		},
		{
			company: "Universidad de Cádiz",
			position: "Profesora Contratada Doctora",
			location: "Puerto Real",
			period: "2017 – 2023",
			bullets: [],
		},
	],
	education: [
		{
			school: "Universidad de Sevilla",
			degree: "Doctorado",
			area: "Biología Marina",
			location: "Sevilla",
			period: "2012 – 2016",
			description: "Tesis: Tolerancia térmica de fanerógamas marinas bajo turbidez prolongada.",
		},
		{
			school: "Universidad de Málaga",
			degree: "Máster",
			area: "Oceanografía Biológica",
			grade: "Nota media: 9,2",
			location: "Málaga",
			period: "2010 – 2012",
			description: "TFM: Replantación de Zostera noltei en la bahía de Algeciras.",
		},
		{
			school: "Universidad de Cádiz",
			degree: "Grado",
			area: "Ciencias del Mar",
			grade: "Nota media: 8,6",
			location: "Puerto Real",
			period: "2006 – 2010",
		},
	],
	publications: [
		{
			title: "La turbidez explica la mortalidad de fanerógamas en la bahía de Cádiz",
			publisher: "Revista de Ecología Litoral Atlántica 14(2)",
			date: "2025",
			description: "Con R. Mateos, D. Vela y J. Lozano",
		},
		{
			title: "Transectos fotográficos con voluntarios: seguimiento barato de fondos someros",
			publisher: "Orillas y Mareas 9",
			date: "2024",
		},
		{
			title: "Heat tolerance of Cymodocea nodosa across a turbidity gradient",
			publisher: "Strait Marine Ecology Letters 31(4)",
			date: "2022",
		},
		{
			title: "Recuperación de poblaciones de peces tras la ola de calor de 2016",
			publisher: "Estudios Marinos del Estrecho 7(1)",
			date: "2022",
			description: "Con R. Mateos (autor principal) y B. Toro",
		},
		{
			title: "Refugio turbio: praderas marinas bajo sedimentación crónica",
			publisher: "Revista de Ecología Litoral Atlántica 10(3)",
			date: "2020",
		},
	],
	awards: [
		{
			title: "Praderas marinas y cambio climático (IP)",
			awarder: "Fondo Litoral Azul de Investigación · 1,3 M€",
			date: "2023 – 2026",
		},
		{
			title: "Mariscadores como observadores de la costa (IP)",
			awarder: "Fundación Bajamar · 460.000 €",
			date: "2021 – 2023",
		},
	],
	languages: [
		{
			language: "Español",
			fluency: "Nativo",
			level: 0,
		},
		{
			language: "Inglés",
			fluency: "C2",
			level: 0,
		},
	],
	titles: {
		awards: "Proyectos de Investigación",
	},
	columns: {
		languages: 2,
	},
	layout: {
		main: ["experience", "education", "publications", "awards"],
		sidebar: ["languages"],
	},
};
