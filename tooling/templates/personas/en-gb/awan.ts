import type { Persona } from "../persona";

/** Awan: a social media and community manager in Newquay. */
export const awan: Persona = {
	name: "Tamsin Pascoe",
	headline: "Social Media & Community Manager",
	email: "tamsin.pascoe@example.com",
	phone: "07700 900437",
	location: "Newquay, Cornwall",
	details: [
		{
			icon: "instagram",
			text: "@tamsin.pascoe.social",
			link: "https://example.com",
		},
		{
			icon: "linkedin-02",
			text: "linkedin.com/in/tamsin-pascoe",
			link: "https://example.com",
		},
	],
	summary:
		"**Social media and community manager with three years in lifestyle brands.** I plan content people save and share, look after the community behind it, from group chats to monthly meet-ups, and read the numbers to see what works. At Driftstone I built a community of 38,000 members.",
	experience: [
		{
			company: "Driftstone",
			position: "Social Media & Community Manager",
			location: "Newquay",
			period: "Feb 2025 – Present",
			bullets: [
				"Instagram, TikTok and community for a shoe and bag label; 64,000 to 210,000 followers in 18 months.",
				"Founded the Footprint Club: 38,000 members who reorder 2.4 times as often.",
				"120 small creators a year on a fixed £35,000 budget; cost per sale down 41%.",
			],
		},
		{
			company: "Saltwhistle Stays",
			position: "Social Media Manager",
			location: "St Ives",
			period: "Sep 2023 – Jan 2025",
			bullets: [
				"Content for four boutique hotels; direct bookings via Instagram up from 6% to 15%.",
				"Cut message response time from three hours to 20 minutes.",
			],
		},
		{
			company: "Kernow Plate Stories",
			position: "Content Intern",
			location: "Truro",
			period: "Feb 2023 – Jul 2023",
			bullets: ["Wrote and edited 90 short videos on local food; one series passed 2 million views."],
		},
	],
	education: [
		{
			school: "Bath Spa University",
			degree: "BA (Hons)",
			area: "Media Communications",
			grade: "2:1",
			location: "Bath",
			period: "2020 – 2023",
		},
	],
	projects: [
		{
			name: "Slow Walks Newquay",
			period: "2025 – Present",
			description: "Monthly walks for club members; 1,600 people so far.",
		},
		{
			name: "#OutAndAbout Photo Campaign",
			period: "2025",
			description: "4,300 customer posts; the best became the annual catalogue.",
		},
	],
	skills: [
		{
			name: "Social Media",
			keywords: ["Content planning", "Short-form video", "Copywriting"],
		},
		{
			name: "Community",
			keywords: ["Community building", "Events", "Creator partnerships"],
		},
		{
			name: "Analysis",
			keywords: ["Meta Business Suite", "TikTok Analytics", "Google Analytics 4"],
		},
	],
	languages: [
		{
			language: "English",
			fluency: "Native",
			level: 5,
		},
		{
			language: "Portuguese",
			fluency: "Fluent",
			level: 4,
		},
		{
			language: "Cornish",
			fluency: "Good",
			level: 3,
		},
	],
	interests: [
		{
			name: "Film photography",
		},
		{
			name: "Surfing",
		},
	],
	certifications: [
		{
			title: "Meta Certified Community Manager",
			issuer: "Meta",
			date: "2024",
		},
		{
			title: "Google Digital Marketing & E-commerce Certificate",
			issuer: "Google",
			date: "2023",
		},
	],
	layout: {
		main: ["summary", "experience", "education", "projects"],
		sidebar: ["skills", "languages", "interests", "certifications"],
	},
};
