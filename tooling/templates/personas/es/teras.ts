import type { Persona } from "../persona";

/** Teras: an accounting graduate applying to a graduate programme in Salamanca. */
export const teras: Persona = {
	name: "Marina Pérez Delgado",
	headline: "Graduada en ADE · Candidatura a Programa de Graduados",
	email: "marina.perez@example.com",
	phone: "+34 676 555 032",
	location: "Salamanca",
	details: [
		{
			icon: "",
			label: "Incorporación",
			text: "Enero de 2027",
		},
		{
			icon: "",
			label: "Movilidad",
			text: "Toda España",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/marina-perez-acc",
			link: "https://example.com",
		},
	],
	summary:
		"**Graduada en ADE (nota media 8,6) que quiere entrar en el programa de graduados de una empresa pública.** En seis meses de prácticas en una firma de auditoría revisé documentación, leí estados financieros y llevé los registros a tiempo. Soy meticulosa y me gusta asumir responsabilidades, como la tesorería de la asociación.",
	education: [
		{
			school: "Universidad de Salamanca",
			degree: "Grado",
			area: "Administración y Dirección de Empresas",
			grade: "Nota media: 8,6",
			location: "Salamanca",
			period: "09/2022 – 06/2026",
		},
	],
	experience: [
		{
			company: "Auditores Tamames y Asociados",
			position: "Auditora en prácticas",
			location: "Valladolid",
			period: "02/2025 – 07/2025",
			bullets: [
				"Revisé más de 600 facturas de venta y compra de cinco clientes de hostelería, comercio y agro.",
				"Preparé cuadros de inmovilizado y clientes; detecté amortizaciones sin registrar por 14.000 €.",
			],
		},
		{
			company: "Universidad de Salamanca",
			position: "Alumna Mentora de Contabilidad",
			location: "Salamanca",
			period: "10/2024 – 02/2025",
			bullets: ["Seminarios semanales para 90 alumnos de primero y corrección de 350 ejercicios."],
		},
	],
	volunteer: [
		{
			organization: "Asociación de Estudiantes de Empresa",
			location: "Salamanca",
			period: "2024 – 2025",
			description: "Tesorera: gestioné 18.000 € de presupuesto para 14 actividades, auditoría sin salvedades.",
		},
		{
			organization: "Clínica Fiscal Vecinal",
			location: "Salamanca",
			period: "2024 – 2025",
			description: "Ayudé como voluntaria a 140 autónomos con su declaración de la renta en dos campañas.",
		},
	],
	skills: [
		{
			name: "Contabilidad",
			keywords: ["PGC", "NIIF", "Estados financieros"],
		},
		{
			name: "Fiscalidad",
			keywords: ["IVA", "IRPF", "Modelos AEAT"],
		},
		{
			name: "Herramientas",
			keywords: ["Excel", "A3 Asesor", "Google Sheets"],
		},
	],
	certifications: [
		{
			title: "Fundamentos de IRPF e IVA",
			issuer: "Escuela de Negocios Puente Romano",
			date: "2025",
		},
		{
			title: "Microsoft Office Specialist: Excel Associate",
			issuer: "Microsoft",
			date: "2024",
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
			language: "Francés",
			fluency: "B1",
			level: 3,
		},
	],
	awards: [
		{
			title: "Ganadora, Concurso de Casos de Información Financiera",
			awarder: "Foro de Jóvenes Auditores",
			date: "2025",
		},
		{
			title: "Beca de Excelencia",
			awarder: "Fundación Educativa Valcorza",
			date: "2023 – 2026",
		},
	],
	titles: {
		volunteer: "Participación y Voluntariado",
	},
	columns: {
		volunteer: 2,
		skills: 3,
		certifications: 2,
		languages: 3,
		awards: 2,
	},
	layout: {
		main: ["summary", "education", "experience", "volunteer"],
		sidebar: ["skills", "certifications", "languages", "awards"],
	},
};
