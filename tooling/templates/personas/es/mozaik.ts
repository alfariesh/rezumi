import type { Persona } from "../persona";

/** Mozaik: a brand designer in Alicante. */
export const mozaik: Persona = {
	name: "Iván Sempere Llorca",
	headline: "Diseñador de Marca · Identidad, Packaging, Motion",
	email: "ivan.sempere@example.com",
	phone: "+34 645 555 129",
	location: "Alicante",
	website: {
		url: "https://example.com",
		label: "ivansempere.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/ivan-sempere-design",
			link: "https://example.com",
		},
		{
			icon: "instagram",
			text: "@ivan.sempere.design",
			link: "https://example.com",
		},
	],
	summary:
		"**Diseñador de marca con siete años de experiencia en identidad visual** para alimentación, retail y tecnología. Acompaño a las marcas del taller de estrategia al logotipo, la tipografía y el packaging, hasta animaciones cortas, y entrego manuales que los equipos internos de verdad usan.",
	experience: [
		{
			company: "Estudio Puerta de Atrás",
			position: "Diseñador de Marca Sénior",
			location: "Alicante",
			period: "04/2022 – Actualidad",
			bullets: [
				"Identidad de marca para 18 clientes, de tostadores de café a una app logística con 2 millones de usuarios.",
				"Rediseño del packaging de 22 snacks; ventas un 35 % más altas en seis meses.",
			],
		},
		{
			company: "Snacks Chufa de Oro",
			position: "Diseñador Gráfico In-house",
			location: "Elche",
			period: "01/2020 – 03/2022",
			bullets: [
				"Packaging y PLV para 40 productos en 1.500 tiendas.",
				"120 vídeos publicitarios cortos al año; 90.000 € de agencia ahorrados.",
			],
		},
		{
			company: "Taller Callejón Nueve",
			position: "Diseñador Júnior",
			location: "Alicante",
			period: "08/2018 – 12/2019",
			bullets: ["Logotipos, cartas y rótulos para más de 30 cafeterías y tiendas."],
		},
	],
	projects: [
		{
			name: "Nueva imagen de Tostadores Serrella",
			period: "2024",
			description: "Marca, packaging y logotipo animado para nueve cafeterías; venta online duplicada en un año.",
		},
		{
			name: "Identidad del Mercado de Artesanía del Puerto",
			period: "2023",
			description: "Carteles, 60 señales y animaciones para tres días de mercado con 25.000 visitantes.",
		},
	],
	education: [
		{
			school: "Escuela de Arte y Superior de Diseño de Alicante",
			degree: "Título Superior",
			area: "Diseño Gráfico",
			grade: "Nota media: 8,6",
			location: "Alicante",
			period: "2014 – 2018",
		},
	],
	skills: [
		{
			name: "Identidad",
			keywords: ["Diseño de logotipos", "Sistemas tipográficos", "Manuales"],
		},
		{
			name: "Packaging",
			keywords: ["Troqueles", "Producción de impresión", "Mockups"],
		},
		{
			name: "Motion",
			keywords: ["After Effects", "Logos animados", "Lottie"],
		},
		{
			name: "Herramientas",
			keywords: ["Figma", "Illustrator", "InDesign", "Photoshop"],
		},
	],
	awards: [
		{
			title: "Mejor Identidad Visual",
			awarder: "Premios Gráfica Calle Mayor",
			date: "2024",
		},
		{
			title: "Oro, Packaging Alimentario",
			awarder: "Premios Packaging Peninsular",
			date: "2023",
		},
	],
	columns: {
		projects: 2,
		skills: 2,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
