import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Kanvas: Jonah Reyes, a creative director and photographer in Portland, the gallery's English Senja person
 * (`tooling/templates/personas/en/senja.ts`). The id names the theme slot. Pictures with an Indonesian story have
 * international twins in `images/intl/`.
 */
export const bayu: PersonaDefinition = {
	id: "bayu",
	theme: "kanvas",
	resume: "senja",
	username: "jonah",
	accent: "rgba(214, 96, 63, 1)",
	photo: "en-senja.webp",
	profiles: [
		{
			network: "Instagram",
			username: "jonahreyes.studio",
			url: "https://example.com",
			icon: "instagram",
		},
		{ network: "Behance", username: "jonahreyes", url: "https://example.com", icon: "behance-01" },
	],
	minimal: "Creative director and photographer in Portland.",
	long: {
		name: "Jonah Emmanuel Reyes-Wetherington Castellanos",
		headline:
			"Creative Director & Photographer for brand campaigns, visual identity, packaging and editorial portraits",
	},
	arabic: {
		headline: "مدير إبداعي ومصوّر",
		greeting: "أبني العلامات التجارية من أول لوحة إلهام حتى آخر تعديل، وما زلت أصوّر حملاتها بنفسي.",
		availability: "أقبل مشاريع حملات 2026",
	},
	portfolio: ({ t, picture, cover, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"I build brands from the first moodboard to the last retouch, and still shoot their campaigns myself.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Taking campaign projects for 2026"),
				roles: ["Creative Director", "Campaign Photographer"],
				types: ["freelance", "contract"],
			},
			highlights: [
				metric("hl-1", "pitches won", "21/36"),
				metric("hl-2", "magazine covers", 14),
				metric("hl-3", "photo clients", 60, { suffix: "+" }),
			],
			buttons: [
				{ kind: "contact", label: t("Work with me") },
				{ kind: "resume", label: t("View CV") },
			],
			effect: {
				phrases: [t("Art director"), t("Commercial photographer")],
			},
		},
		about: {
			content: t(
				"<p><strong>Creative director and photographer who still shoots his own campaigns.</strong> For eight years I have built brands for coffee roasters, wool mills and outdoor labels across the Pacific Northwest.</p><p>I like small teams, honest light, and ideas that are just as strong on a billboard as on a phone screen.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-slopes",
					slug: "from-the-slopes",
					title: "High Ground Coffee · “From the Slopes”",
					summary: "A campaign shot on three farms in Guatemala; 12 million video views.",
					role: "Creative director & photographer",
					date: "2025",
					tags: ["Campaign", "Photography", "Video"],
					cover: "kanvas-1.webp",
					featured: true,
					metrics: [
						metric("m-sales", "Online sales", 40, {
							format: "percent",
							prefix: "+",
							change: { direction: "up", text: "+40%", good: true },
							context: "one quarter",
						}),
						metric("m-views", "Video views", 12_000_000, {
							format: "compact",
							change: { direction: "up", text: "8 weeks", good: true },
							before: 400_000,
							series: [0.4, 1.8, 4.1, 6.6, 8.2, 9.9, 11.2, 12],
							context: "first 8 weeks",
						}),
						metric("m-cost", "Production cost", 38_000, {
							format: "currency",
							currency: "USD",
							change: { direction: "down", text: "−35%", good: true },
							before: 58_000,
							context: "in-house studio",
						}),
					],
					blocks: [
						text(
							"w-slopes-t",
							"<h3>Problem</h3><p>A small Portland roaster buying from three family farms in Guatemala wanted people to see where its beans come from, without looking like a glossy city brand. The brief was one sentence: show the slopes.</p><h3>My role</h3><ul><li>Directed the concept, script and campaign visuals.</li><li>Shot 3 farms over 6 mornings, from dawn to harvest.</li><li>Oversaw the video edit and shop materials.</li></ul>",
						),
						{
							id: "w-slopes-g",
							type: "images",
							layout: "full",
							images: [
								{
									...picture("kanvas-g1.webp", "The first farm, 5.40 am"),
									caption: t("The first farm, 5.40 am"),
								},
								{
									...picture("kanvas-g2.webp", "Pickers on the top plot"),
									caption: t("Pickers on the top plot"),
								},
								{
									...picture("kanvas-g3.webp", "Mist after the harvest"),
									caption: t("Mist after the harvest"),
								},
							],
						},
						text(
							"w-slopes-p",
							"<h3>Process</h3><p>We stayed three days in the highlands and shot before seven, while the mist was still down and the light still blue.</p><p>No models: every face in the campaign is a picker or a farm owner, with written consent.</p><blockquote><p>Six o'clock light did half our work.</p></blockquote>",
						),
						{
							id: "w-slopes-v",
							type: "video",
							provider: "vimeo",
							videoId: "918273645",
							title: t("Behind the scenes: three farms, one morning"),
							thumbnail: picture("kanvas-g1.webp", "Video: behind the scenes"),
						},
						{
							id: "w-kopi-spotify",
							type: "embed",
							provider: "spotify",
							ref: "episode/3Vt8KmQ2xRb7Lp4Nw9Zc1H",
							title: t("Podcast: shooting coffee at dawn"),
							thumbnail: picture("kanvas-g1.webp", "Podcast cover"),
						},
						{
							id: "w-kopi-soundcloud",
							type: "embed",
							provider: "soundcloud",
							ref: "jonah-reyes/sets/from-the-slopes-sound",
							title: t("Campaign sound, three takes"),
						},
						{
							id: "w-slopes-pdf",
							type: "pdf",
							file: pdf("lookbook", "From the Slopes lookbook", 24),
							title: t("“From the Slopes” campaign lookbook"),
							pages: 24,
							bytes: 8_600_000,
							preview: cover(
								"kanvas-pdf.webp",
								{ label: "High Ground Coffee", title: "From the slopes", subtitle: "Photographic lookbook" },
								"The lookbook's cover",
							),
						},
						{
							id: "w-slopes-l",
							type: "link",
							url: "https://example.com",
							title: t("High Ground Coffee — From the Slopes"),
							description: t("The full project with 40 photographs and team credits."),
							siteName: "behance.net",
							brandIcon: "behance-01",
							image: picture("kanvas-g2.webp", "Pickers on the top plot"),
						},
						text(
							"w-slopes-r",
							"<h3>Result</h3><p>The campaign video was watched 12 million times in eight weeks. Online sales rose 40% in a quarter, and production costs fell 35% thanks to the in-house studio.</p>",
						),
					],
				}),
				work({
					id: "w-batik",
					slug: "larkspur-woolen",
					title: "Larkspur Woolen rebrand",
					summary: "Identity, lookbook and store graphics for a 40-year-old wool mill.",
					role: "Creative director",
					date: "2024",
					tags: ["Identity", "Lookbook"],
					cover: "kanvas-2.webp",
					metrics: [metric("m-batik", "Collection sold out", "9 days")],
					blocks: [
						text(
							"w-batik-t",
							"<p>We kept the mill's old stamp and gave it a new typeface, a paper bag and a lookbook shot in the workshop.</p>",
						),
					],
				}),
				work({
					id: "w-rain",
					slug: "city-after-rain",
					title: "“City After Rain” exhibition",
					summary: "28 night photographs of Portland, shown for a month at the Alder Room Gallery.",
					role: "Photographer",
					date: "2022",
					tags: ["Exhibition", "Street"],
					cover: "kanvas-3.webp",
					metrics: [metric("m-rain", "Visitors", 3100)],
					blocks: [
						text("w-rain-t", "<p>Shot over two rainy seasons, always within an hour after the rain stopped.</p>"),
					],
				}),
				work({
					id: "w-renyah",
					slug: "crackleton-packaging",
					title: "Crackleton snack packaging",
					summary: "One packaging range now sold in 1,400 grocery stores.",
					role: "Packaging designer",
					date: "2019",
					tags: ["Packaging"],
					cover: "kanvas-4.webp",
					metrics: [metric("m-renyah", "Grocery stores", 1400)],
					blocks: [
						text(
							"w-renyah-t",
							"<p>Big flavour names and one colour per flavour, readable from the end of the aisle.</p>",
						),
					],
				}),
				work({
					id: "w-north",
					slug: "ridgehollow-winter",
					title: "Ridgehollow · winter",
					summary: "An outdoor label's campaign shot on a mountain ridge at four in the morning.",
					role: "Art director & photographer",
					date: "2023",
					tags: ["Campaign", "Outdoor"],
					cover: "kanvas-5.webp",
					metrics: [
						metric("m-north", "Engagement", 2.4, {
							format: "multiplier",
							change: { direction: "up", text: "2.4×", good: true },
						}),
					],
					blocks: [
						text("w-north-t", "<p>Three climbers, one guide and a single torch for light until the sun came up.</p>"),
					],
				}),
				work({
					id: "w-covers",
					slug: "magazine-covers",
					title: "Portraits for 14 magazine covers",
					summary: "Editorial portraits of the Pacific Northwest's musicians, cooks and craftspeople.",
					role: "Photographer",
					date: "2017–2025",
					tags: ["Editorial", "Portrait"],
					cover: "kanvas-6.webp",
					metrics: [metric("m-covers", "Covers", 14)],
					blocks: [
						text("w-covers-t", "<p>Each portrait made where the person works, with the light that was there.</p>"),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Campaign creative direction"),
					description: t("From the idea and moodboard to the photo, video and shop materials."),
					price: t("From $12,000"),
					cta: { kind: "contact", label: t("Book through the form") },
				},
				{
					id: "sv-2",
					title: t("Product & food photography"),
					description: t("A day's shoot in the studio or on location, with 25 retouched final photos."),
					price: t("From $1,800 / day"),
					cta: { kind: "contact", label: t("Ask for a date") },
				},
				{
					id: "sv-3",
					title: t("Lighting class"),
					description: t("A monthly three-hour class for 15 people, bring your own camera."),
					price: t("$85 / person"),
					cta: { kind: "link", label: t("See details"), url: "https://example.com" },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Jonah photographed our farm like someone who grew up there. The campaign feels honest, and sales went up with it.",
					),
					name: "Elena Duarte",
					role: t("Founder, High Ground Coffee"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("From a one-page brief, Jonah's team gave us an identity that makes our old mill feel young again."),
					name: "Margaret Holloway",
					role: t("Owner, Larkspur Woolen"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("He knows when to wait for the light. Our covers have never looked this good."),
					name: "Sam Whitfield",
					role: t("Photo editor, Rainshadow Quarterly"),
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "exhibition",
				title: t("Next exhibition"),
				content: t(
					"<p>“Before the Market”: 20 photographs of Portland's farmers' markets before sunrise. March 2026, Alder Room Gallery.</p>",
				),
				image: picture("kanvas-g3.webp", "A market before sunrise"),
				button: {
					kind: "link",
					label: t("Ask for an invitation"),
					url: "https://example.com",
				},
				hidden: false,
			},
		],
		location: {
			label: "Portland, Oregon",
			point: { lat: 45.52, lng: -122.68, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: 45.52, lng: -122.68 }, "light"), "Map around Portland", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: 45.52, lng: -122.68 }, "dark"), "Map around Portland", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["onsite", "remote"],
			relocate: false,
			timezone: "America/Los_Angeles",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Got a brand that needs a visual story? Tell me your brief."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
