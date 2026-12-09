import type { Persona } from "../persona";

/** Kirana: a brand designer in Bilbao. */
export const kirana: Persona = {
	photo: "es-kirana.webp",
	name: "Nerea Iturbe Agirre",
	headline: "Diseñadora de Marca y Gráfica",
	email: "nerea.iturbe@example.com",
	phone: "+34 660 555 142",
	location: "Bilbao",
	website: {
		url: "https://example.com",
		label: "nereaiturbe.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/nerea-iturbe-design",
			link: "https://example.com",
		},
		{
			icon: "dribbble",
			text: "dribbble.com/nerea-iturbe-design",
			link: "https://example.com",
		},
	],
	summary:
		"**Diseñadora de marca con nueve años de experiencia en alimentación, bebidas y estilo de vida.** A partir de un brief construyo sistemas visuales claros, del logotipo al packaging, y los mantengo coherentes cuando la marca crece. Dos premios de diseño por trabajos con pequeños productores.",
	experience: [
		{
			company: "Estudio Txirimiri",
			position: "Diseñadora de Marca Sénior",
			location: "Bilbao",
			period: "03/2022 – Actualidad",
			bullets: [
				"Más de 25 proyectos de marca, de hoteles boutique a una cadena de cafeterías con 40 locales.",
				"Rediseño de una marca de cosmética de Getaria; puntos de venta de 12 a 85 en un año.",
				"Plantilla de manual de marca; entregas en una semana en lugar de tres.",
			],
		},
		{
			company: "Agencia Iratze",
			position: "Diseñadora Gráfica",
			location: "Donostia-San Sebastián",
			period: "07/2019 – 02/2022",
			bullets: [
				"Campañas y contenido social para diez marcas; una llegó a 6 millones de personas.",
				"Librería compartida de ilustraciones; tiempos de producción a la mitad.",
			],
		},
		{
			company: "Café La Tetera de Cobre",
			position: "Diseñadora Gráfica",
			location: "Bilbao",
			period: "02/2017 – 06/2019",
			bullets: ["Packaging para 18 cafés y cartas para 6 cafeterías."],
		},
	],
	projects: [
		{
			name: "Gure Ehuna: identidad de marca",
			period: "2024",
			description: "Logotipo, packaging y pop-up para una cooperativa de 120 tejedoras; ventas duplicadas.",
		},
		{
			name: "Señalética de la ruta de pintxos",
			period: "2023",
			description: "Mapa, señales e iconos para una ruta gastronómica de 3 km con 9.000 visitantes al mes.",
		},
	],
	education: [
		{
			school: "Universidad del País Vasco",
			degree: "Grado",
			area: "Creación y Diseño",
			grade: "Nota media: 8,4",
			location: "Bilbao",
			period: "2012 – 2016",
		},
	],
	awards: [
		{
			title: "Oro, Diseño de Packaging",
			awarder: "Premios de Diseño Ría de Nervión",
			date: "2024",
		},
		{
			title: "Mejor Marca, Pequeño Comercio",
			awarder: "Festival Gráfico Cantábrico",
			date: "2023",
		},
	],
	skills: [
		{
			name: "Marca",
			keywords: ["Identidad visual", "Manual de marca", "Dirección de arte"],
		},
		{
			name: "Diseño",
			keywords: ["Packaging", "Tipografía", "Ilustración", "Señalética"],
		},
		{
			name: "Producción",
			keywords: ["Preimpresión", "Gestión del color", "Mockups"],
		},
		{
			name: "Herramientas",
			keywords: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
		},
	],
	certifications: [
		{
			title: "Adobe Certified Professional: Illustrator",
			issuer: "Adobe",
			date: "2021",
		},
		{
			title: "Fundamentos de Estrategia de Marca",
			issuer: "Escuela Abierta de Marca",
			date: "2023",
		},
	],
	languages: [
		{
			language: "Euskera",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglés",
			fluency: "B2",
			level: 3,
		},
	],
	interests: [
		{
			name: "Caligrafía",
		},
		{
			name: "Textiles antiguos",
		},
		{
			name: "Cerámica",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education", "awards"],
		sidebar: ["skills", "certifications", "languages", "interests"],
	},
};
