import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Sintaks: David Okonkwo, who leads data analytics and analytics engineering at a marketplace in Chicago (the
 * gallery's English Horizon person, `tooling/templates/personas/en/horizon.ts`). The id names the theme slot. His works read as repositories, so their tags are the tools they're built with. Every
 * company, repository, number and person here is made up; the images are `images/sintaks-*.webp`.
 */
export const raka: PersonaDefinition = {
	id: "raka",
	theme: "sintaks",
	resume: "horizon",
	username: "david",
	accent: "rgba(34, 197, 94, 1)",
	photo: "en-horizon.webp",
	profiles: [
		{ network: "GitHub", username: "dokonkwo-data", url: "https://example.com", icon: "github" },
		{
			network: "LinkedIn",
			username: "david-okonkwo",
			url: "https://example.com",
			icon: "linkedin-02",
		},
	],
	minimal: "Analytics engineer in Chicago.",
	long: {
		name: "David Chukwuemeka Okonkwo-Ashworthington",
		headline:
			"Head of Data Analytics and analytics engineering for marketplaces, experimentation platforms and metric layers",
	},
	arabic: {
		headline: "قائد هندسة التحليلات · SQL وPython وdbt",
		greeting: "أبني طبقة بيانات تثق بها الشركة: تعريف واحد لكل مقياس، مُختبَر مثل الشيفرة، وسريع بما يكفي للسؤال التالي.",
		availability: "متاح لأدوار مهندس تحليلات أول",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		basics: {
			headline: t("Analytics engineering lead · SQL, Python, dbt"),
		},
		hero: {
			greeting: t(
				"I build the data layer a company can trust: one definition per metric, tested like code, fast enough for the next question.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Open to staff analytics engineer roles"),
				roles: ["Staff Analytics Engineer", "Head of Data"],
				types: ["full-time", "contract"],
			},
			highlights: [
				metric("hl-1", "Weekly metric users", 1800),
				metric("hl-2", "Warehouse cost", -46, { format: "percent" }),
				metric("hl-3", "Experiments a year", 220),
				metric("hl-4", "Extra GMV in 2025", 31_000_000, {
					format: "currency",
					currency: "USD",
				}),
			],
			buttons: [
				{ kind: "link", url: "https://example.com", label: "GitHub" },
				{ kind: "resume", label: t("View resume") },
				{ kind: "contact", label: t("Get in touch") },
			],
			effect: { phrases: [t("Analytics engineer"), "dbt · BigQuery · Python"] },
		},
		about: {
			content: t(
				"<p><strong>Twelve years turning questions into tested SQL.</strong> I started in credit risk at a bank, moved to logistics, and now lead 24 analysts and analytics engineers at Wickerly, a marketplace with 30 million buyers.</p><p>I care about the boring parts: metric definitions in version control, tests that fail before a dashboard does, and documentation people actually read. That is what lets a team ask the next question instead of arguing about the last one.</p>",
			),
		},
		works: {
			items: [
				{
					...work({
						id: "w-metrics",
						slug: "metrics-layer",
						title: "A shared metrics layer on dbt",
						summary:
							"One tested definition for 340 business metrics, used by 1,800 people a week; warehouse query costs fell 46%.",
						role: "Tech lead",
						date: "2023–2025",
						tags: ["dbt", "SQL", "BigQuery"],
						cover: "sintaks-1.webp",
						featured: true,
						metrics: [
							metric("m-cost", "Warehouse query cost", -46, {
								format: "percent",
								change: { direction: "down", text: "vs 2023", good: true },
								series: [100, 96, 88, 79, 70, 63, 58, 54],
								context: "monthly, against the year before",
							}),
							metric("m-users", "People using it weekly", 1800, {
								change: { direction: "up", text: "from 240", good: true },
								before: 240,
								series: [240, 410, 690, 920, 1240, 1500, 1800],
							}),
							metric("m-tests", "Data tests in CI", 1260, {
								progress: 84,
								context: "84% of models covered",
							}),
						],
						blocks: [
							text(
								"w-metrics-t",
								"<h3>Problem</h3><p>Finance, marketing and product each had their own <strong>GMV</strong>. Three dashboards, three numbers, and a weekly meeting spent deciding which one was right.</p><h3>What I built</h3><ul><li>A dbt project where every metric has one definition, an owner and a test.</li><li>Incremental models and partitioned tables, so a dashboard reads days, not years.</li><li>A short review rule: no metric reaches a dashboard without a pull request.</li></ul>",
							),
							{
								id: "w-metrics-g",
								type: "images",
								layout: "grid",
								images: [
									{
										...picture("sintaks-g1.webp", "The metrics dashboard"),
										caption: t("The dashboard every team now reads"),
									},
									{
										...picture("sintaks-g2.webp", "Lineage from sources to metrics"),
										caption: t("Lineage from raw orders to GMV"),
									},
									{
										...picture("sintaks-g3.webp", "Warehouse cost by month"),
										caption: t("Warehouse cost by month"),
									},
								],
							},
							text(
								"w-metrics-p",
								"<h3>How we rolled it out</h3><p>We moved one metric a week, starting with the one people argued about most. Each move came with a short note: the old number, the new one, and why they differ.</p><blockquote><p>A metric nobody argues about is worth more than ten dashboards.</p></blockquote>",
							),
							{
								id: "w-metrics-v",
								type: "video",
								provider: "youtube",
								videoId: "Rk3mXb7QpLs",
								title: t("Talk: testing metrics like code"),
								thumbnail: picture("sintaks-1.webp", "Video: testing metrics like code"),
							},
							{
								id: "w-raka-loom",
								type: "embed",
								provider: "loom",
								ref: "8c1e4f02b7a94d3e9f6a1b5c2d7e0f48",
								title: t("Walkthrough: the metrics layer in five minutes"),
							},
							{
								id: "w-raka-figma",
								type: "embed",
								provider: "figma",
								ref: "design/Rk4Zq8Lc2Vt7Pm9Xw3Nb?node-id=2-48",
								title: t("Dashboard layout in Figma"),
								thumbnail: picture("sintaks-2.webp", "Figma: the dashboard layout"),
							},
							{
								id: "w-metrics-s",
								type: "embed",
								provider: "google-slides",
								ref: "1sKq9RkM4fJ2tLwPz8VbXn3HcYdQe7UaBm5",
								title: t("Slides: one number per question"),
								thumbnail: picture("sintaks-slides.webp", "The talk's first slide"),
							},
							{
								id: "w-metrics-pdf",
								type: "pdf",
								file: pdf("metric-handbook", "Metric definitions handbook", 14),
								title: t("Metric definitions handbook (public sample)"),
								pages: 14,
								bytes: 1_600_000,
								preview: picture("sintaks-pdf.webp", "The handbook's first page", {
									width: 640,
									height: 905,
								}),
							},
							{
								id: "w-metrics-l",
								type: "link",
								url: "https://example.com",
								title: t("One definition per metric: notes from a dbt migration"),
								description: t("What we moved first, what broke, and the review rule that stuck."),
								siteName: "medium.com",
								brandIcon: "medium",
							},
							text(
								"w-metrics-r",
								"<h3>Result</h3><p>Three GMV numbers became one. The weekly argument turned into a weekly review, and the warehouse bill fell by almost half.</p>",
							),
						],
					}),
					primaryLink: { label: t("Source"), url: "https://example.com" },
				},
				{
					...work({
						id: "w-experiments",
						slug: "experiment-platform",
						title: "An experimentation platform",
						summary: "From six tests a quarter to 220 a year, with results the whole company reads the same way.",
						role: "Product owner",
						date: "2022–2024",
						tags: ["Python", "Airflow", "Statistics"],
						cover: "sintaks-2.webp",
						metrics: [metric("m-exp", "Tests a year", 220)],
						blocks: [
							text(
								"w-experiments-t",
								"<p>A test starts from a template with its metric, its minimum effect and its sample size already worked out. Airflow checks the split every hour and stops a test that drifts.</p><p>Results come with one sentence a product manager can repeat in a meeting.</p>",
							),
						],
					}),
					primaryLink: { label: t("Source"), url: "https://example.com" },
				},
				work({
					id: "w-uplift",
					slug: "coupon-uplift",
					title: "An uplift model for coupons",
					summary: "Coupons go to buyers who would not order without one: the same GMV on 28% less promo spend.",
					role: "Lead analyst",
					date: "2024",
					tags: ["Python", "scikit-learn", "SQL"],
					cover: "sintaks-3.webp",
					metrics: [
						metric("m-uplift", "Promo spend", -28, {
							format: "percent",
							change: { direction: "down", text: "−28%", good: true },
						}),
					],
					blocks: [
						text(
							"w-uplift-t",
							"<p>A two-model uplift approach, checked against a holdout every week. The hard part was not the model: it was agreeing that a buyer who orders anyway is a coupon wasted.</p>",
						),
					],
				}),
				work({
					id: "w-forecast",
					slug: "seller-forecasts",
					title: "Demand forecasts for every seller",
					summary: "Weekly forecasts for 60,000 sellers, sent where they restock; stock-outs fell 23%.",
					role: "Analytics lead",
					date: "2020–2022",
					tags: ["Python", "Time series", "BigQuery"],
					cover: "sintaks-4.webp",
					metrics: [
						metric("m-forecast", "Stock-outs", -23, {
							format: "percent",
							change: { direction: "down", text: "−23%", good: true },
						}),
					],
					blocks: [
						text(
							"w-forecast-t",
							"<p>One model per category, not per seller: small sellers borrow strength from the shelf they sit on.</p>",
						),
					],
				}),
				work({
					id: "w-eta",
					slug: "delivery-eta",
					title: "Delivery times for 140 hubs",
					summary: "A delivery-time model the hubs plan their shifts with; late parcels fell 18%.",
					role: "Senior data analyst",
					date: "2017–2019",
					tags: ["SQL", "Python", "Geospatial"],
					cover: "sintaks-5.webp",
					metrics: [
						metric("m-eta", "Late parcels", -18, {
							format: "percent",
							change: { direction: "down", text: "−18%", good: true },
						}),
					],
					blocks: [
						text(
							"w-eta-t",
							"<p>Each hub got its own morning number: how many parcels will be late today if nothing changes.</p>",
						),
					],
				}),
				work({
					id: "w-academy",
					slug: "analytics-academy",
					title: "Analytics Academy",
					summary:
						"An internal SQL course: 420 people in product, marketing and operations now answer their own questions.",
					role: "Founder and teacher",
					date: "2023–2025",
					tags: ["SQL", "Looker"],
					cover: "sintaks-6.webp",
					metrics: [metric("m-academy", "People certified", 420)],
					blocks: [
						text(
							"w-academy-t",
							"<p>Six weeks, one real question per week, and a final project that ships to a team's own dashboard.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("dbt project review"),
					description: t(
						"Two weeks on your models, tests and warehouse bill, ending with a fix list in order of what it saves.",
					),
					price: t("From $9,000"),
					icon: "source-code",
					cta: { kind: "contact", label: t("Ask through the form") },
				},
				{
					id: "sv-2",
					title: t("Metrics workshop"),
					description: t(
						"One day with your product and finance leads to agree on the ten numbers that matter, and who owns each.",
					),
					price: t("$2,800 / day"),
					icon: "analytics-01",
					cta: { kind: "contact", label: t("Ask through the form") },
				},
				{
					id: "sv-3",
					title: t("Mentoring for data analysts"),
					description: t("Four sessions on SQL, modelling and presenting a result in one sentence."),
					price: t("$180 / session"),
					icon: "teaching",
					cta: { kind: "contact", label: t("Book a session") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"David made our numbers boring in the best way: every team now gets the same answer to the same question.",
					),
					name: "Rachel Lindgren",
					role: "VP Finance, Wickerly",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t(
						"The experiment platform changed how we ship. We stopped arguing about results and started running more tests.",
					),
					name: "Marcus Webb",
					role: "Group Product Manager, Wickerly",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("His dbt review cut our monthly BigQuery bill almost in half within six weeks."),
					name: "Hannah Kowalski",
					role: "CTO, Pantrylane",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "now",
				title: t("Now"),
				content: t(
					"<ul><li>Writing a short guide to testing metrics in dbt.</li><li>Mentoring two analysts moving into analytics engineering.</li><li>Rebuilding the Academy's SQL course for BigQuery's new pipe syntax.</li></ul>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Chicago, Illinois",
			point: { lat: 41.88, lng: -87.63, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: 41.88, lng: -87.63 }, "light"), "Map around Chicago", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: 41.88, lng: -87.63 }, "dark"), "Map around Chicago", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["remote", "hybrid"],
			relocate: false,
			timezone: "America/Chicago",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: false,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Have a data problem that needs a second pair of eyes? I reply within two working days."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
