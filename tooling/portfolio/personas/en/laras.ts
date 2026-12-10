import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Warta: Nora Gallagher, a features editor and content strategist in Dublin (the gallery's English Aksara person,
 * `tooling/templates/personas/en/aksara.ts`). The id names the theme slot.
 * Her works read as articles, so each one's first tag is its rubric. Every publication, number and person here is made
 * up; the images are `images/warta-*.webp`.
 */
export const laras: PersonaDefinition = {
	id: "laras",
	theme: "warta",
	resume: "aksara",
	username: "nora",
	accent: "rgba(180, 35, 24, 1)",
	photo: "en-aksara.webp",
	profiles: [
		{
			network: "LinkedIn",
			username: "nora-gallagher",
			url: "https://example.com",
			icon: "linkedin-02",
		},
		{ network: "Medium", username: "noragallagher", url: "https://example.com", icon: "medium" },
	],
	minimal: "Features editor in Dublin.",
	long: {
		name: "Nora Siobhán Gallagher-Fitzmaurice Ó Conchobhair",
		headline:
			"Features editor, content strategist and podcast host for long-form journalism, city reporting and reader-funded newsletters",
	},
	arabic: {
		headline: "محررة تحقيقات واستراتيجية محتوى",
		greeting: "أحرر قصصاً طويلة عن المدن والطعام والناس الذين يحيونها، ثم أخطط لوصولها إلى القرّاء.",
		availability: "متاحة لأدوار مديرة التحرير",
	},
	portfolio: ({ t, picture, cover, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"I edit long-form stories about cities, food and the people who keep them going, then plan how they reach readers.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Open to managing editor roles"),
				roles: ["Managing Editor", "Head of Content"],
				types: ["full-time", "freelance"],
			},
			highlights: [
				metric("hl-1", "Average reading time", "6:15", {
					context: "minutes, up from 2:40",
				}),
				metric("hl-2", "Newsletter subscribers", 18_000, { format: "compact" }),
				metric("hl-3", "Podcast listeners a month", 45_000, { format: "compact" }),
				metric("hl-4", "Features edited a month", 10),
			],
			buttons: [
				{ kind: "contact", label: t("Commission a story") },
				{ kind: "resume", label: t("View resume") },
			],
			effect: {
				phrases: [t("Content strategist"), t("Podcast host")],
			},
		},
		about: {
			content: t(
				"<p><strong>Ten years of stories about cities, food and public services.</strong> I started as a reporter at a daily in Galway, wrote features in Dublin, and now run the features desk of Lantern Quay: six writers, two photographers and ten long reads a month.</p><p>I edit for the reader who has a commute, not an afternoon. Every story earns its length, every number comes with what it means, and every headline is tested before it runs.</p>",
			),
		},
		works: {
			items: [
				{
					...work({
						id: "w-coast",
						slug: "street-that-floods",
						title: "The street that floods twice a year",
						summary:
							"A year on the east coast of Ireland, where spring tides now reach the front doors twice a year and the sea wall keeps rising.",
						role: "Writer and editor",
						date: "2024",
						tags: ["Environment", "Long read", "Award"],
						cover: "warta-1.webp",
						featured: true,
						metrics: [
							// The card's highlight. Time spent on the published story is the magazine's figure, not this page's
							// reading time ("1 min read" counts the portfolio's own text), so it comes second and says so.
							metric("m-shares", "Shares in the first week", 12_400, {
								format: "compact",
								series: [1200, 3900, 6800, 8700, 10_300, 11_600, 12_400],
							}),
							metric("m-read", "Time spent on the magazine's story", "11:40", {
								change: { direction: "up", text: "4× the site", good: true },
								context: "minutes, on a 4,200-word story",
							}),
							metric("m-council", "Cited in council hearings", 2, {
								context: "two county councils",
							}),
						],
						blocks: [
							text(
								"w-coast-t",
								"<p>On parts of Ireland's east coast the sea is rising faster than the towns were built for. On one terrace by the harbour the biggest spring tides now come over the wall twice a year, and families keep sandbags by the door the way others keep umbrellas.</p><p>I spent a year with three of those families, a fisherman, a school principal and the man who runs the only pump that keeps the main street dry, and with the engineers who read the tide gauge in the harbour.</p><h3>Reporting</h3><p>We visited every three months, at the same tide, from the same three spots, so readers could see the water move against the same walls.</p>",
							),
							{
								id: "w-coast-g",
								type: "images",
								layout: "grid",
								images: [
									{
										...picture("warta-g1.webp", "Boats moored by the sea wall"),
										caption: t("The harbour in March: the boats float above the old slipway"),
									},
									{
										...picture("warta-g2.webp", "How far the high tides rose each year"),
										caption: t("How far the high tides rose, 2015–2024"),
									},
									{
										...picture("warta-g3.webp", "Map of the flooding coast"),
										caption: t("The streets that flood first, in red"),
									},
								],
							},
							text(
								"w-coast-p",
								"<h3>Editing</h3><p>The first draft had eleven thousand words. The one we ran had four thousand two hundred, and every number in it came with a picture of what it meant: a step, a doorframe, a classroom floor.</p><blockquote><p>Nobody here says the sea is coming. They say it already calls twice a year.</p></blockquote><p>The feature won Best Long-Form Feature at the 2024 Emerald Magazine Awards, and two county councils cited it in hearings on coastal defences.</p>",
							),
							{
								id: "w-coast-a",
								type: "embed",
								provider: "spotify",
								ref: "episode/4kTq8Rm2LxNw7PbZc3Ve9H",
								title: t("The Waiting Room, episode 31: water at the door"),
								thumbnail: picture("warta-3.webp", "The podcast's cover"),
							},
							{
								id: "w-coast-v",
								type: "video",
								provider: "youtube",
								videoId: "Lk7pQw2NmZr",
								title: t("Short film: three walls, one year"),
								thumbnail: picture("warta-interview.webp", "Video: three walls, one year"),
							},
							{
								id: "w-coast-pdf",
								type: "pdf",
								file: pdf("coast-print", "The street that floods twice a year", 8),
								title: t("The print edition, 8 pages"),
								pages: 8,
								bytes: 3_200_000,
								preview: cover(
									"warta-pdf.webp",
									{
										label: "Field report",
										title: "The street that floods twice a year",
										subtitle: "Nora Gallagher",
									},
									"The feature's opening spread",
								),
							},
							{
								id: "w-coast-l",
								type: "link",
								url: "https://example.com",
								title: t("Notes on reporting a slow story"),
								description: t("How we planned a year of visits around the tide table."),
								siteName: "medium.com",
								brandIcon: "medium",
							},
						],
					}),
					primaryLink: {
						label: t("Read the feature"),
						url: "https://example.com",
					},
				},
				work({
					id: "w-kitchen",
					slug: "corner-bakery",
					title: "Last orders at the corner bakery",
					summary: "A year inside a 70-year-old family bakery, from the 4 a.m. first bake to the last loaf.",
					role: "Writer",
					date: "2023",
					tags: ["Food", "Long read"],
					cover: "warta-2.webp",
					metrics: [metric("m-kitchen", "Readers", 86_000, { format: "compact" })],
					blocks: [
						text(
							"w-kitchen-t",
							"<p>Maura has baked the same soda bread since 1989, in the oven her mother used. The street around her has turned into cafés; her bakery has not moved an inch.</p><p>I wrote it in the order of her day, so the story ends when the last loaf does.</p>",
						),
					],
				}),
				{
					...work({
						id: "w-podcast",
						slug: "the-waiting-room",
						title: "The Waiting Room, a podcast about waiting",
						summary: "A weekly show on public services: the queues, the forms and the people behind the counter.",
						role: "Creator and host",
						date: "2022–2025",
						tags: ["Podcast", "Public services"],
						cover: "warta-3.webp",
						metrics: [metric("m-podcast", "Listeners a month", 45_000, { format: "compact" })],
						blocks: [
							text(
								"w-podcast-t",
								"<p>Every episode starts in a waiting room: a hospital, a housing office, a passport queue. We wait with the people there, then ask the office why.</p>",
							),
							{
								id: "w-podcast-s",
								type: "embed",
								provider: "soundcloud",
								ref: "noragallagher/sets/the-waiting-room",
								title: t("The Waiting Room, season two"),
								thumbnail: picture("warta-3.webp", "The podcast's cover"),
							},
						],
					}),
					primaryLink: { label: t("Listen"), url: "https://example.com" },
				},
				work({
					id: "w-newsletter",
					slug: "lantern-quay-weekly",
					title: "Lantern Quay Weekly, a paid newsletter",
					summary: "Eighteen thousand subscribers in the first year, with an open rate that never fell below 52%.",
					role: "Editor",
					date: "2023",
					tags: ["Newsletter", "Audience"],
					cover: "warta-4.webp",
					metrics: [metric("m-newsletter", "Subscribers", 18_000, { format: "compact" })],
					blocks: [
						text(
							"w-newsletter-t",
							"<p>One long read, three short notes and one recommendation, every Friday at six in the morning.</p>",
						),
					],
				}),
				work({
					id: "w-calendar",
					slug: "editorial-calendar",
					title: "An editorial calendar built on reading",
					summary:
						"Planning around what readers finish, not what they click: reading time rose from 2:40 to 6:15 minutes.",
					role: "Content strategist",
					date: "2022",
					tags: ["Strategy", "Analytics"],
					cover: "warta-5.webp",
					metrics: [
						metric("m-calendar", "Reading time", "6:15", {
							change: { direction: "up", text: "from 2:40", good: true },
						}),
					],
					blocks: [
						text(
							"w-calendar-t",
							"<p>Fewer stories, longer lead times, and a Monday meeting that starts with last week's finished reads.</p>",
						),
					],
				}),
				work({
					id: "w-headlines",
					slug: "headline-testing",
					title: "Headline testing for a newsroom",
					summary: "A one-page guide and a weekly test: search traffic to features doubled in a year.",
					role: "Author",
					date: "2019",
					tags: ["SEO", "Guide"],
					cover: "warta-6.webp",
					metrics: [metric("m-headlines", "Search traffic", 2, { format: "multiplier" })],
					blocks: [
						text(
							"w-headlines-t",
							"<p>Two headlines per story, one week of traffic, and a rule: the winner says what the story is about.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Long-form features"),
					description: t("Reported features on cities, food and public services, from pitch to final edit."),
					price: t("From €1,500 / story"),
					cta: { kind: "contact", label: t("Pitch me a story") },
				},
				{
					id: "sv-2",
					title: t("Editorial strategy"),
					description: t("A calendar and newsletter plan built on what your readers actually finish."),
					price: t("From €5,000"),
					cta: { kind: "contact", label: t("Ask through the form") },
				},
				{
					id: "sv-3",
					title: t("Writing workshops"),
					description: t("One-day workshops for newsrooms and communications teams: structure, numbers and headlines."),
					price: t("€1,200 / day"),
					cta: { kind: "contact", label: t("Ask for a date") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Nora edits the way a good reporter interviews: she listens first, then asks the one question that changes the story.",
					),
					name: "Declan Byrne",
					role: t("Editor-in-chief, Lantern Quay"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Her calendar turned our site from clicks into reading."),
					name: "Aoife Kelly",
					role: "Audience Director, The City Ledger",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Our team still follows the rule from her workshop: say the number, then say what it means."),
					name: "Conor Walsh",
					role: t("Head of Communications, Liffey Streets Trust"),
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "teaching",
				title: t("Teaching"),
				content: t(
					"<p>Guest lecturer in feature writing at the University of Galway since 2023. Each term, my students report one story from start to finish; the best three run in Lantern Quay.</p>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Dublin, Ireland",
			point: { lat: 53.35, lng: -6.26, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: 53.35, lng: -6.26 }, "light"), "Map around Dublin", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: 53.35, lng: -6.26 }, "dark"), "Map around Dublin", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["hybrid", "remote"],
			relocate: true,
			timezone: "Europe/Dublin",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Pitching a story, or need an editor for one? Write to me; I reply within two working days."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
