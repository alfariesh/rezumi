import type { PersonaDefinition } from "../../persona";
import { cityMapName } from "../../city-map";

/**
 * Prima: Sophia Marchetti, a private banker in Boston, the gallery's English Purnama person
 * (`tooling/templates/personas/en/purnama.ts`). Client names are disguised. The id names the theme slot.
 */
export const anindya: PersonaDefinition = {
	id: "anindya",
	theme: "prima",
	resume: "purnama",
	username: "sophia",
	accent: "rgba(22, 30, 52, 1)",
	photo: "en-purnama.webp",
	profiles: [
		{
			network: "LinkedIn",
			username: "sophia-marchetti",
			url: "https://example.com",
			icon: "linkedin-02",
		},
	],
	minimal: "Private banker in Boston.",
	long: {
		name: "Sophia Isabella Marchetti-Vanderhoeven",
		headline: "Senior Relationship Manager for private banking, family succession planning and fixed-income portfolios",
	},
	arabic: {
		headline: "مديرة علاقات أولى · الخدمات المصرفية الخاصة",
		greeting: "أرافق العائلات في إدارة ثرواتها عبر الأجيال، من خلافة الأعمال إلى تعليم الأبناء في الخارج.",
		availability: "متاحة لمنصب رئيسة الخدمات المصرفية الخاصة",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"I help families manage their wealth across generations, from business succession to children's education abroad.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Open to Head of Private Banking roles"),
				roles: ["Head of Private Banking", "Wealth Advisory Lead"],
				types: ["full-time"],
			},
			highlights: [
				metric("hl-1", "Assets managed", 1_400_000_000, {
					format: "currency",
					currency: "USD",
					context: "48 families",
				}),
				metric("hl-2", "Portfolio growth", 38, {
					format: "percent",
					prefix: "+",
					context: "over 3 years",
				}),
				metric("hl-3", "New money 2025", 210_000_000, {
					format: "currency",
					currency: "USD",
					context: "highest of 26 bankers",
				}),
				metric("hl-4", "Top client retention", 100, {
					format: "percent",
					context: "last 5 years",
				}),
			],
			buttons: [
				{ kind: "pdf", label: t("Download CV (PDF)") },
				{ kind: "contact", label: t("Schedule an intro") },
			],
			effect: {
				phrases: [t("Wealth adviser"), t("Succession planner")],
			},
		},
		about: {
			content: t(
				"<p><strong>Private banker with fourteen years in wealth management.</strong> I now advise 48 families with combined assets of $1.4 billion.</p><p>I build portfolios around a family's goals and keep relationships for the long term: none of my top 20 clients has left in the last five years.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-succession",
					slug: "family-succession",
					title: "Second-generation family business succession",
					summary:
						"Restructured $68 million of assets so three siblings could carry on the business without a dispute.",
					role: "Lead relationship manager",
					date: "2024",
					tags: ["Succession", "Family office"],
					cover: "prima-1.webp",
					featured: true,
					metrics: [
						metric("m-assets", "Assets restructured", 68_000_000, {
							format: "currency",
							currency: "USD",
							change: { direction: "up", text: "+77%", good: true },
							before: 38_000_000,
							series: [38, 42, 47, 52, 57, 63, 68],
							context: "business, property and portfolio",
						}),
						metric("m-meetings", "Family meetings to agree", 3, {
							change: { direction: "down", text: "from 11", good: true },
							before: 11,
							context: "per major decision",
						}),
						metric("m-tax", "Transfer tax cost", -18, {
							format: "percent",
							change: { direction: "down", text: "−18%", good: true },
							context: "against the first scenario",
						}),
					],
					blocks: [
						text(
							"w-succession-t",
							"<h3>Problem</h3><p>Three siblings inherited a distribution business and property. Without a written plan, every family meeting ended without a decision.</p><h3>My role</h3><ul><li>Led 14 family meetings with the tax adviser and the estate attorney.</li><li>Mapped the assets and a five-year transfer scenario.</li><li>Kept one decision document all three heirs signed off.</li></ul>",
						),
						{
							id: "w-succession-g",
							type: "images",
							layout: "grid",
							images: [
								{
									...picture("prima-g1.webp", "Asset map before the plan"),
									caption: t("Asset map before the plan"),
								},
								{
									...picture("prima-g2.webp", "The new ownership structure"),
									caption: t("The new ownership structure"),
								},
								{
									...picture("prima-g3.webp", "Five-year transfer schedule"),
									caption: t("Five-year transfer schedule"),
								},
							],
						},
						text(
							"w-succession-p",
							"<h3>Process</h3><p>We started from questions, not products: who wants to run the business, who wants out, and what the parents consider fair.</p><p>Every scenario was written with its tax, its risk and its effect on the business, then discussed one by one.</p><blockquote><p>Families don't need a new product. They need one document they all understand.</p></blockquote>",
						),
						{
							id: "w-succession-v",
							type: "video",
							provider: "youtube",
							videoId: "Hq4mTt9WbZe",
							title: t("Interview: preparing the next generation"),
							thumbnail: picture("prima-g1.webp", "Video: preparing the next generation"),
						},
						{
							id: "w-fam-slides",
							type: "embed",
							provider: "google-slides",
							ref: "1Kq8ZtR4mVn2Lc7Pw9Xb3Hy6Jd0Fs5Ga1Te",
							title: t("Family succession workshop slides"),
						},
						{
							id: "w-succession-pdf",
							type: "pdf",
							file: pdf("family-review", "Family review framework", 9),
							title: t("Family review framework (sample without client data)"),
							pages: 9,
							bytes: 1_100_000,
							preview: picture("prima-pdf.webp", "First page of the framework", {
								width: 640,
								height: 905,
							}),
						},
						{
							id: "w-succession-l",
							type: "link",
							url: "https://example.com",
							title: t("Five questions before drafting a succession plan"),
							description: t("Written for the client newsletter, now part of RM training."),
							siteName: "linkedin.com",
							brandIcon: "linkedin-02",
						},
						text(
							"w-succession-r",
							"<h3>Result</h3><p>The three siblings signed the succession plan in seven months. The business kept running without disruption, and the restructured assets now stand at $68 million.</p>",
						),
					],
				}),
				work({
					id: "w-education",
					slug: "education-funds",
					title: "Education funds for three children abroad",
					summary: "A 12-year plan with laddered bonds; the target was reached two years early.",
					role: "Portfolio planner",
					date: "2021–2025",
					tags: ["Education", "Bonds"],
					cover: "prima-2.webp",
					metrics: [
						metric("m-education", "Ahead of plan", "2 years", {
							change: { direction: "up", text: "vs plan", good: true },
						}),
					],
					blocks: [
						text(
							"w-education-t",
							"<p>Each child's tuition date got its own bond, so no payment ever depended on the market that month.</p>",
						),
					],
				}),
				work({
					id: "w-review",
					slug: "quarterly-reviews",
					title: "Quarterly family reviews",
					summary: "A meeting format with tax and legal advisers, adopted by the whole private banking team.",
					role: "Initiator",
					date: "2021",
					tags: ["Process", "Team"],
					cover: "prima-3.webp",
					metrics: [metric("m-review", "Bankers using it", 26)],
					blocks: [
						text(
							"w-review-t",
							"<p>One agenda, one page of numbers and one list of decisions, sent to the family the next day.</p>",
						),
					],
				}),
				work({
					id: "w-audit",
					slug: "bond-audits",
					title: "A bond portfolio with no audit findings",
					summary: "Four audits in a row without a finding for a $130 million fixed-income portfolio.",
					role: "Relationship manager",
					date: "2018–2021",
					tags: ["Compliance", "Fixed income"],
					cover: "prima-4.webp",
					metrics: [metric("m-audit", "Audit findings", 0, { context: "4 audits" })],
					blocks: [
						text(
							"w-audit-t",
							"<p>Every trade carried its suitability note and the client's signature before it went out.</p>",
						),
					],
				}),
				work({
					id: "w-coaching",
					slug: "rm-coaching",
					title: "Coaching junior RMs",
					summary: "Six months of coaching; two of three RMs were promoted within 18 months.",
					role: "Mentor",
					date: "2023–2025",
					tags: ["Leadership"],
					cover: "prima-5.webp",
					metrics: [metric("m-coaching", "Promoted", "2 of 3")],
					blocks: [text("w-coaching-t", "<p>Weekly client calls together, then one written lesson after each.</p>")],
				}),
				work({
					id: "w-priority",
					slug: "priority-clients",
					title: "Plans for each premier client segment",
					summary: "Reorganized 220 premier clients holding $340 million; fee income rose 52%.",
					role: "Relationship manager",
					date: "2014–2018",
					tags: ["Segmentation", "Sales"],
					cover: "prima-6.webp",
					metrics: [
						metric("m-priority", "Fee income", 52, {
							format: "percent",
							prefix: "+",
							change: { direction: "up", text: "+52%", good: true },
						}),
					],
					blocks: [text("w-priority-t", "<p>Four segments, each with its own call rhythm and product shelf.</p>")],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Seminar speaker"),
					description: t("Topics: family succession planning, fixed-income investing and an adviser's ethics."),
					cta: { kind: "contact", label: t("Book through the form") },
				},
				{
					id: "sv-2",
					title: t("Relationship manager training"),
					description: t("A two-day class for new RMs: reading a family's needs, KYC and regular reviews."),
					price: t("From $2,400 / class"),
					cta: { kind: "contact", label: t("Book through the form") },
				},
				{
					id: "sv-3",
					title: t("Banking career mentoring"),
					description: t("Four sessions for graduates and young officers who want to move into private banking."),
					price: t("$150 / session"),
					cta: { kind: "whatsapp", label: t("Ask on WhatsApp") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t("Sophia is the reason many families stay with us. She listens first, then advises."),
					name: "Margaret Ellison",
					role: "Head of Private Banking, Beacon & Thorne Private Bank",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("The quarterly review she designed is now the team standard. Shorter meetings, clearer decisions."),
					name: "Robert Kaplan",
					role: t("Family tax adviser"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Mentoring with Sophia got me ready to hold my first portfolio."),
					name: "Olivia Chen",
					role: "Relationship Manager, Beacon & Thorne Private Bank",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "principles",
				title: t("How I work"),
				content: t(
					"<ol><li>The family's interest comes before sales targets.</li><li>Every recommendation is written down, with its risks.</li><li>Regular reviews, not only when markets fall.</li></ol>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Boston, Massachusetts",
			point: { lat: 42.36, lng: -71.06, precision: "city" },
			showMap: true,
			map: {
				light: picture(cityMapName({ lat: 42.36, lng: -71.06 }, "light"), "Map around Boston", {
					width: 800,
					height: 480,
				}),
				dark: picture(cityMapName({ lat: 42.36, lng: -71.06 }, "dark"), "Map around Boston", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["onsite", "hybrid"],
			relocate: false,
			timezone: "America/New_York",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: false,
			whatsapp: { show: false, number: "" },
			form: false,
			profiles: true,
			note: t("Want to talk about a role or a speaking invitation? I reply within two working days."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
