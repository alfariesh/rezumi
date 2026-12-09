import type { Persona } from "../persona";

/** Marquee: a creative producer in Barcelona. */
export const marquee: Persona = {
	name: "Marc Ribas Font",
	headline: "Productor Creativo · Cine y Contenido de Marca",
	email: "marc.ribas@example.com",
	phone: "+34 615 555 149",
	location: "Barcelona",
	website: {
		url: "https://example.com",
		label: "marcribas.example",
	},
	profiles: [
		{
			network: "Instagram",
			username: "marcribas.film",
			url: "https://example.com",
		},
		{
			network: "YouTube",
			username: "@marcribas",
			url: "https://example.com",
		},
		{
			network: "LinkedIn",
			username: "marcribas",
			url: "https://example.com",
		},
	],
	summary:
		"**Productor creativo que lleva las ideas a la pantalla a tiempo y dentro de presupuesto.** Once años en videoclips, cortometrajes y campañas de marca: más de 90 producciones con presupuestos de hasta 450.000 €. Formo equipos, busco localizaciones y mantengo alineados a dirección, cliente y discográfica.",
	experience: [
		{
			company: "Bobina Llarga Films",
			position: "Productor Creativo Sénior",
			location: "Barcelona",
			period: "02/2022 – Actualidad",
			bullets: [
				"25 campañas y videoclips al año para telecos, alimentación y discográficas, con presupuestos de 25.000 € a 450.000 €.",
				"El 96 % de los proyectos cerró dentro de presupuesto; margen del 18 % al 27 %.",
				"Red de 140 freelances en seis ciudades; una semana menos de preparación por rodaje.",
			],
		},
		{
			company: "Produccions Porxo Alt",
			position: "Productor",
			location: "Barcelona",
			period: "03/2018 – 01/2022",
			bullets: [
				"Produje 38 videoclips; once superaron los 10 millones de visualizaciones.",
				"Responsable de la primera serie de cortos de la productora: tres películas, dos en festivales internacionales.",
			],
		},
		{
			company: "Producciones Kilómetro Dieciséis",
			position: "Coordinador de Producción",
			location: "L'Hospitalet de Llobregat",
			period: "07/2015 – 02/2018",
			bullets: ["Coordiné más de 60 rodajes publicitarios, de permisos y castings a posproducción."],
		},
	],
	projects: [
		{
			name: "Volver al pantano, cortometraje",
			period: "2025",
			description: "Drama de 19 minutos rodado en el Pantà de Sau; 14 festivales, dos premios.",
		},
		{
			name: "Campaña Voces del Pueblo",
			period: "2024",
			description:
				"Campaña documental en seis pueblos para una teleco; 28 millones de visualizaciones, +19 puntos de recuerdo.",
		},
	],
	education: [
		{
			school: "Universitat Pompeu Fabra",
			degree: "Grado",
			area: "Comunicación Audiovisual",
			grade: "Nota media: 7,8",
			location: "Barcelona",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Producción",
			keywords: ["Presupuesto", "Plan de rodaje", "Equipo técnico", "Localizaciones"],
		},
		{
			name: "Creatividad",
			keywords: ["Tratamiento", "Casting", "Pitch"],
		},
		{
			name: "Herramientas",
			keywords: ["StudioBinder", "Movie Magic", "Frame.io", "DaVinci Resolve"],
		},
	],
	awards: [
		{
			title: "Mejor Cortometraje",
			awarder: "Festival Cine Orilla",
			date: "2025",
		},
		{
			title: "Plata, Oficio",
			awarder: "Publicidad del Sur",
			date: "2024",
		},
		{
			title: "Mejor Videoclip",
			awarder: "Premios Imagen Sonora",
			date: "2021",
		},
	],
	languages: [
		{
			language: "Catalán",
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
			fluency: "C1",
			level: 4,
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards", "languages", "profiles"],
	},
};
