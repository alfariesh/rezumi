import type { PersonaDefinition, PersonaId } from "../persona";
import { localeSlug } from "@rezumi/utils/locale";
import { personas } from "../../templates/personas";
import { cityMapName } from "../city-map";

const slots = {
	nadia: { theme: "lugas", resume: "meridian", accent: "#165ed1" },
	anindya: { theme: "prima", resume: "purnama", accent: "#826740" },
	bayu: { theme: "kanvas", resume: "senja", accent: "#ad523c" },
	citra: { theme: "mozaik", resume: "kirana", accent: "#006e68" },
	raka: { theme: "sintaks", resume: "horizon", accent: "#2b805a" },
	laras: { theme: "warta", resume: "aksara", accent: "#b42318" },
} as const satisfies Record<PersonaId, Pick<PersonaDefinition, "theme" | "resume" | "accent">>;

type Locale = Exclude<keyof typeof personas, "en-US" | "id-ID">;
type Project = readonly [slug: string, title: string, summary: string, metric: string, value: number | string];
/** A service: its title, what the client gets (its own words, not a work's summary), and a local price. */
type Service = readonly [title: string, description: string, price: string];
/** A testimonial; `company` defaults to the person's current employer. */
type Recommendation = readonly [name: string, role: string, quote: string, company?: string];

type Profile = {
	greeting: string;
	point: readonly [lat: number, lng: number];
	timezone: string;
	recommendations: readonly [Recommendation, Recommendation, Recommendation];
	services: readonly [Service, Service, Service];
	projects: readonly [Project, Project, Project, Project, Project, Project];
};

type Labels = {
	available: string;
	contact: string;
	resume: string;
	projectNotes: string;
	gallery: string;
};

const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const paragraph = (value: string) => `<p>${escape(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`;

export function localizedPersonas(locale: Locale, labels: Labels, profiles: Record<PersonaId, Profile>) {
	const lang = localeSlug(locale);

	const build = (id: PersonaId): PersonaDefinition => {
		const slot = slots[id];
		const cv = personas[locale][slot.resume];
		const profile = profiles[id];
		const employer = cv.experience?.[0]?.company ?? "";
		const username = cv.email.slice(0, cv.email.indexOf("@")).replaceAll(".", "-");
		const [lat, lng] = profile.point;

		return {
			id,
			...slot,
			username,
			photo: cv.photo ?? `${lang}-${slot.resume}.webp`,
			profiles: [{ network: "LinkedIn", username, url: "https://example.com", icon: "linkedin-02" }],
			minimal: profile.greeting,
			long: { name: `${cv.name} ${cv.name.replaceAll(" ", "-")}`, headline: `${cv.headline} · ${profile.greeting}` },
			arabic: {
				headline: "أعمال مختارة",
				greeting: "أشارك هنا أعمالي ونتائجها وما تعلمته منها.",
				availability: "متاح للتعاون",
			},
			portfolio: ({ cover, metric, pdf, picture, text, work }) => ({
				hero: {
					greeting: profile.greeting,
					showPicture: true,
					availability: { show: true, text: labels.available, types: ["full-time", "freelance"] },
					highlights: profile.projects
						.slice(0, 3)
						.map(([, , , label, value], index) => metric(`hl-${index}`, label, value)),
					buttons: [
						{ kind: "contact", label: labels.contact },
						{ kind: "resume", label: labels.resume },
					],
				},
				about: { content: paragraph(cv.summary) },
				works: {
					items: profile.projects.map(([slug, title, summary, label, value], index) => {
						const workId = `work-${index + 1}`;
						const date = String(2025 - Math.floor(index / 2));
						const isLead = index === 0;
						const blocks = [text(`${workId}-text`, paragraph(summary))];
						if (isLead) {
							const filename = `${slot.theme}-pdf.webp`;
							blocks.push(
								{
									id: `${workId}-gallery`,
									type: "images",
									layout: "grid",
									images: [1, 2, 3].map((number) => picture(`${slot.theme}-g${number}.webp`, labels.gallery)),
								},
								{
									id: `${workId}-pdf`,
									type: "pdf",
									file: pdf(slug, title, 1),
									title: labels.projectNotes,
									pages: 1,
									preview: cover(filename, { label: labels.projectNotes, title, subtitle: employer }, title),
								},
							);
						}
						return work({
							id: workId,
							slug,
							title,
							summary,
							role: cv.experience?.[0]?.position ?? cv.headline,
							date,
							cover: `${slot.theme}-${index + 1}.webp`,
							metrics: [metric(`${workId}-result`, label, value)],
							blocks,
							featured: isLead,
						});
					}),
				},
				services: {
					items: profile.services.map(([title, description, price], index) => ({
						id: `service-${index}`,
						title,
						description,
						price,
						cta: { kind: "contact", label: labels.contact },
					})),
				},
				testimonials: {
					items: profile.recommendations.map(([name, role, quote, company = employer], index) => ({
						id: `recommendation-${index}`,
						name,
						role: `${role}, ${company}`,
						quote,
						consent: true,
					})),
				},
				location: {
					label: cv.location,
					point: { lat, lng, precision: "city" },
					showMap: true,
					map: {
						light: picture(cityMapName({ lat, lng }, "light"), cv.location, { width: 800, height: 480 }),
						dark: picture(cityMapName({ lat, lng }, "dark"), cv.location, { width: 800, height: 480 }),
					},
					workModes: ["hybrid", "remote"],
					timezone: profile.timezone,
					showLocalTime: true,
				},
				contact: { email: true, phone: false, website: true, form: false, profiles: true },
				sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
			}),
		};
	};

	return {
		nadia: build("nadia"),
		anindya: build("anindya"),
		bayu: build("bayu"),
		citra: build("citra"),
		raka: build("raka"),
		laras: build("laras"),
	};
}
