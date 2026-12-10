import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Lugas (and Paper): Maya Thompson, a payments product manager in Toronto, the gallery's English Meridian person
 * (`tooling/templates/personas/en/meridian.ts`). The id names the theme slot, not the person.
 */
export const nadia: PersonaDefinition = {
	id: "nadia",
	theme: "lugas",
	resume: "meridian",
	username: "maya",
	accent: "rgba(31, 58, 104, 1)",
	photo: "en-meridian.webp",
	profiles: [
		{
			network: "LinkedIn",
			username: "maya-thompson-pm",
			url: "https://example.com",
			icon: "linkedin-02",
		},
	],
	minimal: "Payments product manager in Toronto.",
	long: {
		name: "Maya Alexandra Thompson-Wolstenholme Fairweather",
		headline: "Senior Product Manager for digital payments, merchants and large-scale product experiments",
	},
	arabic: {
		headline: "مديرة منتجات أولى · المدفوعات",
		greeting: "أبني منتجات دفع يستخدمها الملايين كل يوم، وأحرص على أن يكون كل إصدار قابلاً للقياس.",
		availability: "متاحة لدور قائدة منتجات",
	},
	portfolio: ({ t, picture, cover, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"I build payment products millions of people use every day, and make sure every release can be measured.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Open to Lead PM roles"),
				roles: ["Lead Product Manager", "Head of Payments Product"],
				types: ["full-time"],
			},
			highlights: [
				metric("hl-1", "QR users a month", 4_000_000, { format: "compact" }),
				metric("hl-2", "payments succeed", 97.5, { format: "percent" }),
				metric("hl-3", "A/B tests a year", 40, { suffix: "+" }),
			],
			buttons: [{ kind: "resume" }, { kind: "pdf" }, { kind: "contact" }],
			effect: {
				phrases: [t("Payments product lead"), t("Experiment coach")],
			},
		},
		about: {
			content: t(
				"<p><strong>Product manager with eight years in digital payments</strong>, from merchant onboarding to a checkout used by 4 million people a month.</p><p>I turn research and data into roadmaps engineering trusts, then ship in small, measured steps. Outside work I mentor new PMs and write product notes every Friday.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-qr",
					slug: "qr-checkout",
					title: "QR checkout that rarely fails",
					summary: "Reworked QR payment for 4 million users: from 91% to 97.5% successful payments in four quarters.",
					role: "Senior PM · team of 11",
					date: "2022–2024",
					tags: ["Payments", "Experiments", "Mobile"],
					cover: "lugas-1.webp",
					featured: true,
					metrics: [
						metric("m-qr", "Successful payments", 97.5, {
							format: "percent",
							change: { direction: "up", text: "+6.5 pts", good: true },
							before: 91,
							series: [91, 92.4, 93.1, 95, 95.9, 97.2, 97.5],
							context: "4 quarters after launch",
						}),
					],
					blocks: [
						text(
							"w-qr-t",
							"<h3>Problem</h3><p>One in eleven QR payments failed on the last screen. People tried again, then gave up and paid cash.</p><h3>My role</h3><ul><li>Led discovery with 2 designers and 1 researcher.</li><li>Wrote the spec and experiment plan for 9 engineers.</li><li>Reported results weekly to the risk team and the board.</li></ul>",
						),
						{
							id: "w-qr-g",
							type: "images",
							layout: "grid",
							images: [
								{
									...picture("lugas-g1.webp", "QR screen before the change"),
									caption: t("QR screen before the change"),
								},
								{
									...picture("lugas-g2.webp", "A clearer amount confirmation"),
									caption: t("A clearer amount confirmation"),
								},
								picture("lugas-g3.webp", "Instant receipt after paying"),
							],
						},
						{
							id: "w-qr-m2",
							type: "metrics",
							items: [
								metric("m-qr-2", "Average time to pay", 38, {
									suffix: " s",
									change: { direction: "down", text: "−42%", good: true },
									before: 66,
									series: [66, 61, 55, 49, 44, 40, 38],
									context: "from scan to receipt",
								}),
								metric("m-qr-3", "QR support tickets", 1200, {
									format: "compact",
									suffix: "/mo",
									change: { direction: "down", text: "−58%", good: true },
									before: 2860,
								}),
							],
						},
						text(
							"w-qr-p",
							"<h3>Process</h3><p>We recorded 60 payment sessions in corner stores and cafés and found two main causes: mistyped amounts and connections dropping on the confirmation screen.</p><p>Every change went to 5% of users first. Only changes that raised success without adding time to pay went to everyone.</p><blockquote><p>If a change can't be measured in two weeks, we split it again until it can.</p></blockquote>",
						),
						{
							id: "w-qr-v",
							type: "video",
							provider: "youtube",
							videoId: "nRzPq7Lk2Xa",
							title: t("Demo of the new QR checkout"),
							thumbnail: picture("lugas-1.webp", "Video: the new QR checkout"),
						},
						{
							id: "w-qr-figma",
							type: "embed",
							provider: "figma",
							ref: "design/Qx7RkP2mVt9LcN4wZb8H?node-id=12-408",
							title: t("QR checkout flow in Figma"),
							thumbnail: picture("lugas-2.webp", "Figma: the QR checkout flow"),
						},
						{
							id: "w-qr-loom",
							type: "embed",
							provider: "loom",
							ref: "5f2c8a71d04e4b93a6e1c07d8b25f3a9",
							title: t("Walkthrough for the risk team"),
						},
						{
							id: "w-qr-pdf",
							type: "pdf",
							file: pdf("qr-case-study", "QR checkout case study", 12),
							title: t("QR checkout case study (public version)"),
							pages: 12,
							bytes: 2_400_000,
							preview: cover(
								"lugas-pdf.webp",
								{ label: "Coppertill", title: "QR checkout", subtitle: "Product case study" },
								"First page of the case study",
							),
						},
						{
							id: "w-qr-l",
							type: "link",
							url: "https://example.com",
							title: t("How we cut failed payments without adding a step"),
							description: t("Product notes on the three experiments that mattered most."),
							siteName: "medium.com",
							brandIcon: "medium",
						},
						text(
							"w-qr-r",
							"<h3>Result</h3><p>In four quarters successful payments rose from 91% to 97.5% and failed-payment complaints fell by 58%. Three other teams now release the same way.</p>",
						),
					],
				}),
				work({
					id: "w-split",
					slug: "split-bills",
					title: "Split bills and saved cards",
					summary: "Two features that now carry 18% of monthly transaction volume.",
					role: "Senior PM",
					date: "2023",
					tags: ["Payments"],
					cover: "lugas-2.webp",
					metrics: [metric("m-split", "Transaction volume", 18, { format: "percent" })],
					blocks: [
						text(
							"w-split-t",
							"<p>Interviews showed friends paying each other back by e-Transfer after every dinner. Split bills turned that into one tap.</p>",
						),
					],
				}),
				work({
					id: "w-merchant",
					slug: "merchant-signup",
					title: "Merchant sign-up in under an hour",
					summary: "Automatic document checks cut sign-up from five days to 52 minutes.",
					role: "PM, Merchant Platform",
					date: "2020",
					tags: ["Onboarding"],
					cover: "lugas-3.webp",
					metrics: [metric("m-merchant", "Time to sign up", "52 min")],
					blocks: [
						text(
							"w-merchant-t",
							"<p>Most of the five days went to someone reading ID photos. A model now checks them, and people only see the doubtful ones.</p>",
						),
					],
				}),
				work({
					id: "w-dashboard",
					slug: "merchant-dashboard",
					title: "A self-service dashboard for small merchants",
					summary: "An English and French dashboard that grew active merchants from 60,000 to 310,000.",
					role: "PM, Merchant Platform",
					date: "2019–2021",
					tags: ["Dashboard"],
					cover: "lugas-4.webp",
					metrics: [
						metric("m-dashboard", "Active merchants", 310_000, {
							format: "compact",
							before: 60_000,
						}),
					],
					blocks: [
						text("w-dashboard-t", "<p>Sales, payouts and refunds on one screen, readable on a cheap phone.</p>"),
					],
				}),
				work({
					id: "w-experiments",
					slug: "experiment-rhythm",
					title: "A weekly experiment rhythm",
					summary: "A review with data science: more than 40 A/B tests a year, each with a written decision.",
					role: "Senior PM",
					date: "2022–now",
					tags: ["Experiments"],
					cover: "lugas-5.webp",
					metrics: [metric("m-experiments", "A/B tests a year", 40, { suffix: "+" })],
					blocks: [
						text(
							"w-experiments-t",
							"<p>Thirty minutes every Tuesday: what we tested, what we learned, what we decided.</p>",
						),
					],
				}),
				work({
					id: "w-courier",
					slug: "courier-tracking",
					title: "Live courier tracking",
					summary: "A courier map for 1,200 drivers; “where is my parcel” calls fell by a third.",
					role: "Associate PM · Mapleline Freight",
					date: "2017",
					tags: ["Logistics"],
					cover: "lugas-6.webp",
					metrics: [
						metric("m-courier", "Calls to support", -33, {
							format: "percent",
							change: { direction: "down", text: "−33%", good: true },
						}),
					],
					blocks: [
						text(
							"w-courier-t",
							"<p>My first product: a map that refreshes every 30 seconds and a message when the courier is near.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Payment flow audit"),
					description: t("I walk through your checkout, mark where it fails, and give you an ordered list of fixes."),
					price: t("From CA$4,500"),
					cta: { kind: "contact", label: t("Book an audit") },
				},
				{
					id: "sv-2",
					title: t("PM mentoring"),
					description: t("Four 60-minute sessions for PMs with 0–3 years: discovery, priorities and writing specs."),
					price: t("CA$220 / session"),
					cta: { kind: "contact", label: t("Send a message") },
				},
				{
					id: "sv-3",
					title: t("Talks & workshops"),
					description: t("Topics: product experiments, digital payments, and PM work with data."),
					cta: { kind: "contact", label: t("Send a message") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Maya makes priority meetings short: the data is clear, the decision is written down, and the team knows why.",
					),
					name: "Ethan Caldwell",
					role: "Engineering Manager, Coppertill",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Maya's specs raise the fewest follow-up questions. We can start building right away."),
					name: "Priya Raman",
					role: "Lead Designer, Coppertill",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("A patient mentor who is strict about data. After four sessions I ran my first A/B test."),
					name: "Lucas Bergeron",
					role: "Product Manager, Quillmere Labs",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "notes",
				title: t("Product notes"),
				content: t(
					"<p>Every Friday I write down one lesson from that week's experiments: what we tested, what failed and what we decided. 86 notes since 2024.</p>",
				),
				button: {
					kind: "link",
					label: t("Read the notes"),
					url: "https://example.com",
				},
				hidden: false,
			},
		],
		location: {
			label: "Toronto, Canada",
			point: { lat: 43.65, lng: -79.38, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: 43.65, lng: -79.38 }, "light"), "Map around Toronto", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: 43.65, lng: -79.38 }, "dark"), "Map around Toronto", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["hybrid", "remote"],
			relocate: false,
			timezone: "America/Toronto",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Looking for a PM for a payments product? Let's talk."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
