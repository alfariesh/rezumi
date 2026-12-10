import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Mozaik (and Brutal): Chloe Nguyen, a brand and visual designer in Melbourne, the gallery's English Kirana person
 * (`tooling/templates/personas/en/kirana.ts`). The id names the theme slot.
 */
export const citra: PersonaDefinition = {
	id: "citra",
	theme: "mozaik",
	resume: "kirana",
	username: "chloe",
	accent: "rgba(29, 111, 115, 1)",
	photo: "en-kirana.webp",
	profiles: [
		{ network: "Behance", username: "chloenguyen", url: "https://example.com", icon: "behance-01" },
		{ network: "Dribbble", username: "chloenguyen", url: "https://example.com", icon: "dribbble" },
		{
			network: "Instagram",
			username: "chloe.nguyen.studio",
			url: "https://example.com",
			icon: "instagram",
		},
	],
	minimal: "Brand designer in Melbourne.",
	long: {
		name: "Chloe Thi Minh Nguyen-Featherstonhaugh",
		headline:
			"Brand & Visual Designer for brand identity, packaging, brand guidelines and wayfinding for businesses in Melbourne",
	},
	arabic: {
		headline: "مصممة علامات تجارية وهوية بصرية",
		greeting: "مصممة علامات تجارية في بالي، أساعد الفلل والمقاهي والحرفيين على امتلاك هوية سهلة التذكر ومتّسقة.",
		availability: "تتوفر مواعيد لمشاريع يناير 2026",
	},
	portfolio: ({ t, picture, cover, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Brand designer in Melbourne. I help boutique hotels, coffee shops and makers get an identity that is easy to remember and stays consistent.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Project slots open for January 2026"),
				roles: ["Brand Designer", "Packaging Designer"],
				types: ["freelance", "part-time"],
			},
			highlights: [
				metric("hl-1", "identity clients", 25, { suffix: "+" }),
				metric("hl-2", "skincare stockists", 85, {
					change: { direction: "up", text: "from 12", good: true },
					before: 12,
				}),
			],
			buttons: [{ kind: "contact", label: t("Send a brief") }, { kind: "pdf" }],
			effect: {
				phrases: [t("Packaging designer"), t("Wayfinding designer")],
			},
		},
		about: {
			content: t(
				"<p><strong>Brand designer with nine years of identity work for hospitality, food and lifestyle.</strong></p><p>I turn a brief into a clear visual system, from logo and type to packaging and signage, then keep it consistent as the brand grows.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-tenun",
					slug: "loom-and-field",
					title: "Loom & Field identity",
					summary: "Identity, packaging and a pop-up store for a cooperative of 120 weavers.",
					role: "Lead brand designer",
					date: "2024",
					tags: ["Identity", "Packaging", "Pop-up"],
					cover: "mozaik-1.webp",
					featured: true,
					metrics: [
						metric("m-fair", "Fair sales", 2, {
							format: "multiplier",
							change: { direction: "up", text: "vs last fair", good: true },
							context: "first Melbourne fair",
						}),
						metric("m-repeat", "Repeat buyers", 38, {
							format: "percent",
							change: { direction: "up", text: "+21 pts", good: true },
							before: 17,
							series: [17, 21, 26, 30, 34, 38],
							context: "6 months after the fair",
						}),
						metric("m-weavers", "Active weavers", 120, {
							change: { direction: "up", text: "+34", good: true },
							before: 86,
							context: "cooperative members",
						}),
					],
					blocks: [
						text(
							"w-tenun-t",
							"<h3>Problem</h3><p>A cooperative of 120 weavers in country Victoria makes the finest blankets and throws, yet at design fairs it stood out less than city brands. Packaging and signs were improvised.</p><h3>My role</h3><ul><li>Researched motifs with 12 senior weavers.</li><li>Designed the logo, colour system, cloth labels and boxes.</li><li>Directed the pop-up store for the Melbourne fair.</li></ul>",
						),
						{
							id: "w-tenun-g",
							type: "images",
							layout: "carousel",
							images: [
								{
									...picture("mozaik-g1.webp", "Base motif from the oldest blanket"),
									caption: t("Base motif from the oldest blanket"),
								},
								{
									...picture("mozaik-g2.webp", "Labels and cloth boxes"),
									caption: t("Labels and cloth boxes"),
								},
								{
									...picture("mozaik-g3.webp", "The pop-up store in Melbourne"),
									caption: t("The pop-up store in Melbourne"),
								},
							],
						},
						text(
							"w-tenun-p",
							"<h3>Process</h3><p>The logo comes from the base pattern of the cooperative's oldest blanket, simplified to four shapes. Every weaver gets a label with her name and town.</p><p>The boxes use recycled card and one print colour, so each costs under A$1.</p><blockquote><p>Buyers want to know who wove their cloth. That label is now the most photographed part.</p></blockquote>",
						),
						{
							id: "w-tenun-v",
							type: "video",
							provider: "youtube",
							videoId: "Vq7nLm3RkTe",
							title: t("Process: from motif to logo"),
							thumbnail: picture("mozaik-g1.webp", "Video: from motif to logo"),
						},
						{
							id: "w-motif-figma",
							type: "embed",
							provider: "figma",
							ref: "board/Mt4Vq9Lc2Rk7Pz8Xw3Nb?node-id=4-120",
							title: t("Motif board in Figma"),
							thumbnail: picture("mozaik-2.webp", "Figma: the motif board"),
						},
						{
							id: "w-tenun-pdf",
							type: "pdf",
							file: pdf("brand-guide", "Loom & Field brand guidelines", 32),
							title: t("Loom & Field brand guidelines"),
							pages: 32,
							bytes: 6_200_000,
							preview: cover(
								"mozaik-pdf.webp",
								{ label: "Loom & Field", title: "Identity guidelines", subtitle: "Studio reference" },
								"The guidelines' cover",
							),
						},
						{
							id: "w-tenun-l",
							type: "link",
							url: "https://example.com",
							title: t("Loom & Field — identity & packaging"),
							description: t("The full case study with mockups and pop-up photos."),
							siteName: "behance.net",
							brandIcon: "behance-01",
						},
						text(
							"w-tenun-r",
							"<h3>Result</h3><p>Sales at the first Melbourne fair doubled on the fair before, and 38% of buyers came back within six months.</p>",
						),
					],
				}),
				work({
					id: "w-ubud",
					slug: "harbor-food-walk",
					title: "Harbor Food Walk wayfinding",
					summary: "Maps, signs and an icon set for a 3 km food trail.",
					role: "Wayfinding designer",
					date: "2023",
					tags: ["Signage", "Icons"],
					cover: "mozaik-2.webp",
					metrics: [metric("m-ubud", "Visitors a month", 9000, { format: "compact" })],
					blocks: [
						text("w-ubud-t", "<p>Twelve stops, one colour per street, and icons a tourist reads without words.</p>"),
					],
				}),
				work({
					id: "w-segara",
					slug: "brineleaf",
					title: "Brineleaf rebrand",
					summary: "A Tasmanian skincare label in new packaging; stockists grew from 12 to 85.",
					role: "Senior brand designer",
					date: "2023",
					tags: ["Packaging", "Rebranding"],
					cover: "mozaik-3.webp",
					metrics: [
						metric("m-segara", "Stockists", 85, {
							change: { direction: "up", text: "from 12", good: true },
							before: 12,
						}),
					],
					blocks: [
						text("w-segara-t", "<p>Sea-glass bottles, a wave mark and labels that survive a wet bathroom shelf.</p>"),
					],
				}),
				work({
					id: "w-sanur",
					slug: "early-tram-coffee",
					title: "Early Tram Coffee identity system",
					summary: "One brand guide for 40 outlets, from cups to menu boards.",
					role: "Brand designer",
					date: "2022",
					tags: ["Brand guidelines"],
					cover: "mozaik-4.webp",
					metrics: [metric("m-sanur", "Outlets", 40)],
					blocks: [
						text("w-sanur-t", "<p>Every outlet manager got the same 24-page guide and a box of ready files.</p>"),
					],
				}),
				work({
					id: "w-library",
					slug: "illustration-library",
					title: "A shared illustration library",
					summary: "Modular illustrations for 10 retail brands; content production time halved.",
					role: "Visual designer · Tidewater Digital",
					date: "2021",
					tags: ["Illustration", "System"],
					cover: "mozaik-5.webp",
					metrics: [
						metric("m-library", "Production time", -50, {
							format: "percent",
							change: { direction: "down", text: "−50%", good: true },
						}),
					],
					blocks: [
						text("w-library-t", "<p>Two hundred shapes that combine into scenes, each brand with its own palette.</p>"),
					],
				}),
				work({
					id: "w-homecoming",
					slug: "long-way-home",
					title: "“The Long Way Home” campaign",
					summary: "A holiday campaign for a retail chain that reached 6 million people.",
					role: "Visual designer",
					date: "2020",
					tags: ["Campaign", "Social"],
					cover: "mozaik-6.webp",
					metrics: [metric("m-homecoming", "Reach", 6_000_000, { format: "compact" })],
					blocks: [text("w-homecoming-t", "<p>Stories of the trip home, drawn as postcards from twelve towns.</p>")],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Complete brand identity"),
					description: t("Logo, colour, type and the main applications in six weeks."),
					price: t("From A$9,000"),
					cta: { kind: "contact", label: t("Send a brief") },
				},
				{
					id: "sv-2",
					title: t("Packaging design"),
					description: t("Print-ready packaging, with mockups and help at the printer's."),
					price: t("From A$2,800 / SKU"),
					cta: { kind: "contact", label: t("Book through the form") },
				},
				{
					id: "sv-3",
					title: t("Brand guidelines"),
					description: t("A guide your team and vendors use without having to ask."),
					price: t("From A$3,500"),
					cta: { kind: "contact", label: t("Book through the form") },
				},
				{
					id: "sv-4",
					title: "Signage & wayfinding",
					description: t("Signs, maps and icons for public spaces or a business."),
					price: t("Priced by scope"),
					cta: { kind: "contact", label: t("Book through the form") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t("Chloe made our cooperative look like a boutique without losing the weavers' story."),
					name: "Ruth Callaghan",
					role: t("Chair, Loom & Field Cooperative"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Her brand guide is so tidy. Our team at 40 outlets finally uses the same logo."),
					name: "Liam Fraser",
					role: t("Operations, Early Tram Coffee"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Fast, careful, and always arrives with three truly different directions."),
					name: "Laura Bennett",
					role: "Marketing Lead, Brineleaf",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "process",
				title: t("How I work"),
				content: t(
					"<ol><li><strong>Brief.</strong> An hour's talk about the business, its customers and its competitors.</li><li><strong>Directions.</strong> Three truly different visual directions to choose from.</li><li><strong>System.</strong> Logo, colour, type and the main applications.</li><li><strong>Handover.</strong> Ready-to-use files and a brand guide.</li></ol>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Melbourne, Australia",
			point: { lat: -37.81, lng: 144.96, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: -37.81, lng: 144.96 }, "light"), "Map around Melbourne", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: -37.81, lng: 144.96 }, "dark"), "Map around Melbourne", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["remote", "onsite"],
			relocate: true,
			timezone: "Australia/Melbourne",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Got a business that needs a new identity? Send your brief and I'll reply within 24 hours."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
