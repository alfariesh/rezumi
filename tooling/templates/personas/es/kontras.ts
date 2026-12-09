import type { Persona } from "../persona";

/** Kontras: an art director and motion designer in Madrid. */
export const kontras: Persona = {
	name: "Adrián Polo Carrasco",
	headline: "Director de Arte y Motion Designer",
	email: "adrian.polo@example.com",
	phone: "+34 670 555 134",
	location: "Madrid",
	website: {
		url: "https://example.com",
		label: "adrianpolo.example",
	},
	details: [
		{
			icon: "behance-02",
			text: "behance.net/adrian-polo-motion",
			link: "https://example.com",
		},
		{
			icon: "vimeo",
			text: "vimeo.com/adrian-polo-motion",
			link: "https://example.com",
		},
	],
	summary:
		"**Director de arte y motion designer con nueve años en diseño y publicidad**, del spot de seis segundos a una fachada LED de 60 metros. Llevo las ideas del primer boceto al render final y uno animación, ilustración y 3D en un lenguaje visual con carácter. Más de 120 millones de visualizaciones en TV, digital y exterior.",
	experience: [
		{
			company: "Estudio Peonza Roja",
			position: "Director de Arte",
			location: "Madrid",
			period: "04/2022 – Actualidad",
			bullets: [
				"Dirijo a siete diseñadores y animadores para nueve clientes fijos de telecomunicaciones, banca y gran consumo.",
				"Campaña de Navidad de una operadora: 48 millones de visualizaciones y +22 puntos de recuerdo de marca.",
				"Kit de motion en After Effects y Cinema 4D; del storyboard al montaje en 9 días, no 15.",
			],
		},
		{
			company: "Estudio Microbús",
			position: "Motion Designer Sénior",
			location: "Madrid",
			period: "01/2019 – 03/2022",
			bullets: [
				"Animé más de 140 spots de TV y digitales para 30 clientes.",
				"Monté la producción 3D con Cinema 4D y Redshift, el 30 % de la facturación en 2021.",
			],
		},
		{
			company: "Diario Digital Otra Orilla",
			position: "Diseñador Gráfico",
			location: "Madrid",
			period: "08/2017 – 12/2018",
			bullets: ["Gráficos diarios y vídeo corto para un diario digital; Instagram de 80.000 a 410.000 seguidores."],
		},
	],
	projects: [
		{
			name: "Fachada LED Luces de Ciudad",
			period: "2025",
			description:
				"Loop 3D de dos minutos para el aniversario de un banco, visto por 2,3 millones de personas por semana.",
		},
		{
			name: "Refranes en movimiento",
			period: "2023",
			description: "30 refranes animados; 1,4 millones de visualizaciones en Instagram y Vimeo.",
		},
	],
	education: [
		{
			school: "Universidad Rey Juan Carlos",
			degree: "Grado",
			area: "Diseño y Desarrollo de Videojuegos",
			grade: "Nota media: 7,9",
			location: "Móstoles",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Dirección de arte",
			keywords: ["Ideas de campaña", "Storyboard", "Tipografía"],
		},
		{
			name: "Motion",
			keywords: ["Animación 2D", "3D y CGI", "Tipografía cinética"],
		},
		{
			name: "Herramientas",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Oro, Motion Graphics",
			awarder: "Festival de Publicidad del Estrecho",
			date: "2025",
		},
		{
			title: "Mejores Títulos de Crédito",
			awarder: "Muestra de Imagen en Movimiento de la Villa",
			date: "2021",
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
};
