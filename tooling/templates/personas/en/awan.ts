import type { Persona } from "../persona";

/** Awan, the soft rounded panel: a social media and community specialist at a lifestyle brand in Brighton. */
export const awan: Persona = {
	name: "Poppy Sinclair",
	headline: "Social Media & Community Specialist",
	email: "poppy.sinclair@example.com",
	phone: "+44 7700 900318",
	location: "Brighton, United Kingdom",
	details: [
		{ icon: "instagram", text: "@poppy.sinclair.social", link: "https://example.com" },
		{ icon: "linkedin-02", text: "linkedin.com/in/poppy-sinclair-social", link: "https://example.com" },
	],
	summary:
		"**Social media and community specialist with three years growing lifestyle brands in Brighton.** I plan content people save and share, run the community behind it, from WhatsApp groups to monthly meet-ups, and read the numbers to see what works. At Pebble & Stride I grew a community of 38,000 members who now drive a quarter of online sales.",
	experience: [
		{
			company: "Pebble & Stride",
			position: "Social Media & Community Specialist",
			location: "Brighton",
			period: "Feb 2025 – Present",
			bullets: [
				"Run Instagram, TikTok and the community for a local sandal and bag label; followers grew from 64,000 to 210,000 in 18 months.",
				"Started Stride Club, now 38,000 members who buy again 2.4 times as often as other customers.",
				"Partner with 120 micro-creators a year on a fixed £45,000 budget; cost per sale fell by 41%.",
			],
		},
		{
			company: "Quiet Harbor Hotels",
			position: "Social Media Officer",
			location: "Brighton",
			period: "Sep 2023 – Jan 2025",
			bullets: [
				"Managed content for four boutique hotels; direct bookings from Instagram rose from 6% to 15%.",
				"Cut the average reply time to guest messages from three hours to 20 minutes.",
			],
		},
		{
			company: "Seafront Stories",
			position: "Content Intern",
			location: "Brighton",
			period: "Feb 2023 – Jul 2023",
			bullets: ["Wrote and edited 90 short videos on local food spots; one series passed 2 million views."],
		},
	],
	education: [
		{
			school: "University of Sussex",
			degree: "Bachelor of Arts",
			area: "Media and Communications",
			grade: "First-class honors",
			location: "Brighton",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "“Slow Down, Brighton” city walks",
			period: "2025 – Present",
			description: "Monthly walks with local guides for Stride Club members; 1,600 people so far.",
		},
		{
			name: "#StepOutLocal photo campaign",
			period: "2025",
			description: "Customer photo challenge that collected 4,300 posts; the best ones became the year-end catalog.",
		},
	],
	skills: [
		{ name: "Social media", keywords: ["Content planning", "Short-form video", "Copywriting"] },
		{ name: "Community", keywords: ["Community building", "Events", "Creator partnerships"] },
		{ name: "Analytics", keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"] },
	],
	languages: [
		{ language: "English", fluency: "Native", level: 5 },
		{ language: "Spanish", fluency: "Professional", level: 4 },
		{ language: "Italian", fluency: "Conversational", level: 3 },
	],
	interests: [{ name: "Film photography" }, { name: "Sea swimming" }],
	certifications: [
		{ title: "Meta Certified Community Manager", issuer: "Meta", date: "2024" },
		{ title: "Google Digital Marketing & E-commerce Certificate", issuer: "Google", date: "2023" },
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
