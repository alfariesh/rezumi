import type { Persona } from "../persona";

/** Senja: a creative director and photographer in Valencia. */
export const senja: Persona = {
	photo: "es-senja.webp",
	name: "Hugo Valdivieso Cano",
	headline: "Director Creativo y Fotógrafo",
	email: "hugo.valdivieso@example.com",
	phone: "+34 626 555 023",
	location: "Valencia",
	website: {
		url: "https://example.com",
		label: "hugovaldivieso.example",
	},
	details: [
		{
			icon: "instagram",
			text: "@hugo.valdivieso.studio",
			link: "https://example.com",
		},
		{
			icon: "behance-02",
			text: "behance.net/hugo-valdivieso-studio",
			link: "https://example.com",
		},
	],
	summary:
		"**Director creativo y fotógrafo que sigue haciendo las fotos de sus propias campañas.** Llevo ocho años creando marcas para almazaras, textiles y firmas de outdoor, del primer moodboard al último retoque. Me gustan los equipos pequeños, la luz honesta y las ideas que funcionan igual en una valla que en el móvil.",
	experience: [
		{
			company: "Agencia Molinete de Papel",
			position: "Director Creativo",
			location: "Valencia",
			period: "03/2023 – Actualidad",
			bullets: [
				"Dirijo a 12 diseñadores, redactores y fotógrafos para 20 clientes fijos.",
				"Ganamos 21 de 36 concursos en dos años; facturación un 64 % mayor.",
				"Estudio propio de foto y vídeo; costes de producción un 35 % menores.",
			],
		},
		{
			company: "Agencia Molinete de Papel",
			position: "Director de Arte",
			location: "Valencia",
			period: "01/2020 – 02/2023",
			bullets: [
				"45 campañas de alimentación, moda y turismo en prensa, redes y vídeo.",
				"Rediseño de nueve marcas locales; interacción media multiplicada por 2,4.",
			],
		},
		{
			company: "Estudio Línea de Levante",
			position: "Diseñador Gráfico Júnior",
			location: "Madrid",
			period: "07/2018 – 12/2019",
			bullets: ["Packaging para 30 productos; una línea está hoy en 1.400 tiendas."],
		},
		{
			company: "Hugo Valdivieso Fotografía",
			position: "Fotógrafo Comercial y Editorial",
			location: "Valencia",
			period: "2017 – Actualidad",
			bullets: [
				"Gastronomía, producto y retrato para más de 60 clientes, 14 portadas de revista.",
				"Taller mensual de iluminación para 15 participantes.",
			],
		},
	],
	projects: [
		{
			name: "Aceite de Sierra · Desde el bancal",
			period: "2025",
			description:
				"Campaña en tres fincas de Jaén; 12 millones de visualizaciones y ventas online un 40 % más ese trimestre.",
		},
		{
			name: "Nueva imagen de Teixits Clariano",
			period: "2024",
			description: "Marca, lookbook y diseño de tienda; la primera colección se agotó en nueve días.",
		},
		{
			name: "La ciudad después de la lluvia, exposición individual",
			period: "2022",
			description: "28 fotos nocturnas de Valencia en la Galería El Farolillo; 3.100 visitantes.",
		},
	],
	education: [
		{
			school: "Universitat Politècnica de València",
			degree: "Grado",
			area: "Bellas Artes (Fotografía)",
			grade: "Nota media: 8,2",
			location: "Valencia",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Creatividad",
			keywords: ["Dirección creativa", "Identidad de marca", "Dirección de arte", "Storyboard"],
		},
		{
			name: "Fotografía",
			keywords: ["Producto", "Editorial", "Retrato", "Iluminación"],
		},
		{
			name: "Herramientas",
			keywords: ["Photoshop", "Illustrator", "Lightroom", "Capture One", "Figma", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Oro, Identidad de Marca",
			awarder: "Premios Diseño Cap i Casal",
			date: "2024",
		},
		{
			title: "Ganador, Fotografía Callejera",
			awarder: "Certamen de Fotografía Luz Nueva",
			date: "2021",
		},
	],
	languages: [
		{
			language: "Español",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglés",
			fluency: "C1",
			level: 4,
		},
		{
			language: "Italiano",
			fluency: "B1",
			level: 3,
		},
	],
	interests: [
		{
			name: "Fotografía analógica",
		},
		{
			name: "Montaña",
		},
		{
			name: "Vinilos",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "interests"],
	},
};
