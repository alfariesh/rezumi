import type { Persona } from "../persona";

/** Cerah: a computer science graduate in Málaga. */
export const cerah: Persona = {
	name: "Paula Navas Romero",
	headline: "Graduada en Informática · Desarrolladora Frontend",
	email: "paula.navas@example.com",
	phone: "+34 688 555 028",
	location: "Málaga",
	website: {
		url: "https://example.com",
		label: "paulanavas.example",
	},
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/paula-navas-dev",
			link: "https://example.com",
		},
		{
			icon: "github",
			text: "github.com/paula-navas-dev",
			link: "https://example.com",
		},
	],
	summary:
		"**Recién graduada en Ingeniería Informática que busca su primer puesto como desarrolladora frontend.** Las prácticas, un trabajo a media jornada y un bootcamp de 16 semanas me enseñaron a construir interfaces React accesibles, a probar antes de entregar y a pedir feedback pronto.",
	education: [
		{
			school: "Universidad de Málaga",
			degree: "Grado",
			area: "Ingeniería Informática",
			grade: "Nota media: 8,3",
			location: "Málaga",
			period: "2022 – 2026",
		},
		{
			school: "Escuela de Código Malagueta",
			degree: "Bootcamp de Frontend",
			area: "16 semanas, a tiempo parcial",
			grade: "Mejor proyecto de 40",
			location: "En línea",
			period: "10/2024 – 01/2025",
		},
	],
	experience: [
		{
			company: "Tiza Digital",
			position: "Desarrolladora Frontend a media jornada",
			location: "Málaga (remoto)",
			period: "10/2025 – 03/2026",
			bullets: ["14 componentes en React y TypeScript para el panel docente de 2.100 colegios."],
		},
		{
			company: "Estudio Web Zarzalera",
			position: "Desarrolladora Web en prácticas",
			location: "Málaga",
			period: "03/2025 – 08/2025",
			bullets: ["Rehíce en Vue el formulario de citas de una clínica; un 30 % más de reservas completas en móvil."],
		},
	],
	projects: [
		{
			name: "Notas de Consulta",
			period: "2026",
			description: "App web sin conexión para datos de crecimiento infantil; 18 voluntarios registraron 1.300 visitas.",
		},
		{
			name: "Horarios del Campus",
			period: "2024",
			description: "App en Next.js para horarios sin solapamientos; 2.300 estudiantes el primer cuatrimestre.",
		},
	],
	skills: [
		{
			name: "Frontend",
			keywords: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
		},
		{
			name: "Calidad",
			keywords: ["Vitest", "Playwright", "Accesibilidad (WCAG)"],
		},
		{
			name: "Herramientas",
			keywords: ["Git", "Figma", "API REST", "Vite"],
		},
	],
	certifications: [
		{
			title: "Meta Front-End Developer Professional Certificate",
			issuer: "Meta",
			date: "2025",
		},
		{
			title: "AWS Certified Cloud Practitioner",
			issuer: "Amazon Web Services",
			date: "2026",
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
			fluency: "B2",
			level: 4,
		},
		{
			language: "Japonés",
			fluency: "A2",
			level: 2,
		},
	],
	columns: {
		projects: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
	},
	layout: {
		main: ["summary", "education", "experience", "projects"],
		sidebar: ["skills", "certifications", "languages"],
	},
};
