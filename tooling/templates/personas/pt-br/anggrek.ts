import type { Persona } from "../persona";

/** Anggrek: a hospitality leader in Fernando de Noronha. */
export const anggrek: Persona = {
	name: "Renata Albuquerque Cavalcanti",
	headline: "Diretora de Experiência do Hóspede · Hotéis Boutique",
	email: "renata.cavalcanti@example.com",
	phone: "+55 81 95555-7024",
	location: "Fernando de Noronha, PE",
	details: [
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/renata-cavalcanti-hotelaria",
			link: "https://example.com",
		},
	],
	summary:
		"**Gestora hoteleira com catorze anos de experiência em hotéis de luxo e boutique em Noronha, Recife e na Serra Gaúcha.** Respondo pela experiência do hóspede em cinco hotéis e transformei a hospitalidade calorosa num padrão de serviço consistente. Meus resultados aparecem nas avaliações, nos hóspedes que voltam e na equipe que fica.",
	experience: [
		{
			company: "Grupo Pousadas Baía Serena",
			position: "Diretora de Experiência do Hóspede",
			location: "Fernando de Noronha",
			period: "04/2021 – Atual",
			bullets: [
				"Experiência do hóspede em cinco hotéis com 212 quartos e suítes; 9 gerentes e 140 colaboradores.",
				"Nota do grupo subiu de 9,1 para 9,6 e hóspedes recorrentes de 18% para 31%.",
			],
		},
		{
			company: "Hotel Neblina da Serra",
			position: "Chefe de Recepção & Relacionamento",
			location: "Gramado",
			period: "01/2016 – 03/2021",
			bullets: ["Abertura de hotel com 64 quartos; 82% de ocupação e nota 4,8 de 5 no primeiro ano cheio."],
		},
		{
			company: "Casarão Hotel Bairro do Recife",
			position: "Gerente de Relacionamento com Hóspedes",
			location: "Recife",
			period: "08/2012 – 12/2015",
			bullets: ["Mais de 300 grupos VIP e casamentos por ano; treinei 25 novos colaboradores."],
		},
	],
	education: [
		{
			school: "Universidade de Caxias do Sul",
			degree: "MBA",
			area: "Gestão Hoteleira (meio período)",
			grade: "CR 9,1",
			location: "Caxias do Sul",
			period: "2018 – 2020",
		},
		{
			school: "Universidade Federal de Pernambuco",
			degree: "Bacharelado",
			area: "Turismo",
			grade: "CR 8,4",
			location: "Recife",
			period: "2009 – 2012",
		},
	],
	skills: [
		{
			name: "Experiência do Hóspede",
			keywords: ["Desenho de Serviço", "Padrões de Luxo", "Gestão de Reclamações"],
		},
		{
			name: "Liderança",
			keywords: ["Treinamento", "Multipropriedade", "Orçamento"],
		},
		{
			name: "Sistemas",
			keywords: ["Opera PMS", "Revinate", "ReviewPro"],
		},
	],
	languages: [
		{
			language: "Português",
			fluency: "Nativo",
			level: 5,
		},
		{
			language: "Inglês",
			fluency: "Fluente",
			level: 5,
		},
		{
			language: "Francês",
			fluency: "Intermediário",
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
			title: "Formação de Instrutores",
			issuer: "Senac",
			date: "2019",
		},
	],
	awards: [
		{
			title: "Melhor Experiência do Hóspede, Hotel Boutique",
			awarder: "Prêmio Hospitalidade Costa Nordeste",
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
