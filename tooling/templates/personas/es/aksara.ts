import type { Persona } from "../persona";

/** Aksara: an editor and podcast host in Madrid. */
export const aksara: Persona = {
	name: "Irene Castaño Ruiz",
	headline: "Jefa de Reportajes y Estratega de Contenidos",
	email: "irene.castano@example.com",
	phone: "+34 611 555 817",
	location: "Madrid",
	website: {
		url: "https://example.com",
		label: "irenecastano.example",
	},
	summary:
		"Cuido historias largas sobre la ciudad, la comida y la gente que mueve ambas, y me aseguro de que lleguen a sus lectores. En diez años he pasado de la sección de local de un diario a dirigir los reportajes de una revista que llega a 2,3 millones de personas al mes: papel, web y pódcast.",
	experience: [
		{
			company: "Revista Portalada",
			position: "Jefa de Reportajes y Estratega de Contenidos",
			location: "Madrid",
			period: "02/2022 – Actualidad",
			bullets: [
				"Dirijo a seis redactores y dos fotógrafos; encargo y edito diez reportajes largos al mes.",
				"Planificación de temas con datos de lectura; tiempo medio de lectura de 2:40 a 6:15 minutos.",
				"Creé y presento el pódcast semanal Sala de Espera, con 45.000 oyentes al mes.",
				"Lancé una newsletter de pago: 18.000 suscripciones el primer año.",
			],
		},
		{
			company: "Diario del Tajo Bajo",
			position: "Redactora",
			location: "Toledo",
			period: "06/2018 – 01/2022",
			bullets: [
				"Más de 60 reportajes sobre vida urbana y servicios públicos; tres se citaron en plenos municipales.",
				"Redacté la primera guía de SEO y titulares de la redacción; el tráfico de búsqueda se duplicó.",
			],
		},
		{
			company: "El Correo de la Vega Alta",
			position: "Becaria, después Periodista",
			location: "Talavera de la Reina",
			period: "08/2015 – 05/2018",
			bullets: ["Cultura, educación y política local para un diario, cuatro piezas a la semana."],
		},
	],
	publications: [
		{
			title: "La calle que se inunda dos veces al año",
			publisher: "Revista Portalada",
			date: "09/2024",
			description: "Las riadas en un pueblo a orillas del Tajo.",
		},
		{
			title: "El último turno en el horno de la esquina",
			publisher: "Revista Portalada",
			date: "03/2023",
			description: "Un año en un obrador familiar de 70 años.",
		},
	],
	education: [
		{
			school: "Universidad Complutense de Madrid",
			degree: "Grado",
			area: "Periodismo",
			grade: "Nota media: 8,4",
			location: "Madrid",
			period: "2011 – 2015",
		},
	],
	skills: [
		{
			name: "Edición",
			keywords: ["Edición de textos", "Planificación de temas", "Verificación"],
		},
		{
			name: "Estrategia",
			keywords: ["Calendario editorial", "SEO", "Google Analytics"],
		},
		{
			name: "Audio",
			keywords: ["Guion", "Hindenburg", "Audition"],
		},
	],
	awards: [
		{
			title: "Mejor Reportaje",
			awarder: "Premios Revistas de la Villa",
			date: "2024",
		},
		{
			title: "Finalista, Periodismo Local",
			awarder: "Foro de Periodistas Urbanos",
			date: "2020",
		},
	],
	titles: {
		publications: "Reportajes destacados",
	},
	columns: {
		publications: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "publications", "education"],
		sidebar: ["skills", "awards"],
	},
};
