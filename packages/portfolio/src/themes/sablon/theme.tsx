import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewSection, PortfolioViewWork } from "../../view";
import type { ReactNode } from "react";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { HeroHeadline, HeroName } from "../../shared/hero-text";
import { UiIcon } from "../../shared/icons";
import { introLocation, IntroChips, OpenToWork, useIntroBackground } from "../../shared/intro";
import { MetricGroup, WorkMetric } from "../../shared/metric";
import { Buttons, ExtraSection, headingId, Picture, SectionTitle } from "../../shared/parts";
import { vars } from "../../shared/primitives";
import { Scene } from "../../shared/scene";
import { SectionBody } from "../../shared/section-body";
import { EXTRA_KINDS, groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/** The letters a poster line holds before the name goes on to another line, and at most how many lines it takes. */
const LINE_LETTERS = 17;
const MOST_LINES = 3;

/** Letters in each part of a name that a line can end after: its words, and the halves of a hyphenated one. */
const nameParts = (name: string) => name.match(/[^\s-]+-?/g)?.map((part) => [...part].length) ?? [1];

/** Letters in the longest line of the name, set in as few lines as the poster allows: the name is sized by it. */
export function posterLine(name: string): number {
	const words = nameParts(name);
	const all = words.reduce((sum, length) => sum + length + 1, -1);
	const lines = Math.min(MOST_LINES, Math.ceil(all / LINE_LETTERS));
	for (let limit = Math.max(1, ...words); limit < all; limit++) {
		let used = 1;
		let line = -1;
		for (const length of words) {
			if (line + 1 + length > limit) {
				used++;
				line = -1;
			}
			line += 1 + length;
		}
		if (used <= lines) return limit;
	}
	return Math.max(1, all);
}

/** Rows of a halftone fade, 7px apart, and the dots' sizes: from a pinprick to dots that have grown together. */
const FADE_ROWS = [0.7, 1.3, 2, 2.7, 3.5, 4.3, 5.1, 6, 7.2].map((size, row) => ({ size, y: row * 7 + 3.5, row }));
const FADE_INKS = ["accent", "key"] as const;
type FadeInk = (typeof FADE_INKS)[number];

/** What the page prints with: the fades of both inks, and the register mark. */
function Plates() {
	return (
		<svg className="sb-plates" aria-hidden="true">
			<defs>
				{FADE_INKS.map((ink) => (
					<pattern key={ink} id={`sb-fade-${ink}`} patternUnits="userSpaceOnUse" width="14" height="63">
						{FADE_ROWS.map(({ size, y, row }) => (
							<g key={row} className={`sb-ink-${ink}`}>
								<circle cx={row % 2 ? 0 : 7} cy={y} r={size} />
								{row % 2 === 1 && <circle cx="14" cy={y} r={size} />}
							</g>
						))}
					</pattern>
				))}
			</defs>
			<symbol id="sb-register" viewBox="0 0 24 24">
				<path d="M12 0v24M0 12h24M12 5.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z" />
			</symbol>
		</svg>
	);
}

type FadeProps = { ink: FadeInk; end?: boolean };

/** Where the paper turns into a field of ink: halftone dots that grow until they close. */
function Fade({ ink, end = false }: FadeProps) {
	return (
		<svg className={`sb-fade${end ? " sb-fade--end" : ""}`} aria-hidden="true">
			<rect width="100%" height="100%" fill={`url(#sb-fade-${ink})`} />
		</svg>
	);
}

const CORNERS = ["start-top", "end-top", "start-bottom", "end-bottom"] as const;
const PATCHES = ["accent", "key", "both", "half", "light"] as const;

/**
 * The intro: a poster in one flat ink, with the photo screen printed on a paper disc (`scenes/sablon.ts`) and the name
 * as large as the sheet is wide. Every variant holds the same parts and arranges them differently (`css.ts`):
 * - `big-name`: the name across the foot of the poster, over the print;
 * - `photo-right` and `photo-left`: the words beside the print.
 */
function Hero() {
	const { view, messages } = useRender();
	const { hero, basics } = view;
	const variant = themeVariant("sablon", "hero", view.design.variants.hero);
	const location = introLocation(view);
	const { picture } = hero;
	const looking = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	return (
		<section className="sb-hero" aria-label={messages.intro} data-variant={variant} data-photo={Boolean(picture)}>
			<Plates />
			<div className="sb-poster" {...useIntroBackground()}>
				<Scene className="sb-scene" from={basics.name || "Rezumi"} />
				<div className="sb-print">
					<div
						className="sb-disc-box"
						aria-hidden="true"
						data-pf-scene-slot=""
						data-initials={picture ? "" : basics.initials || "R"}
					>
						<span className="sb-disc" data-disc="">
							{picture ? null : <b className="sb-initials">{basics.initials || "R"}</b>}
						</span>
					</div>
					{picture && (
						<div className="sb-photo">
							<span className="sb-photo__screen">
								<Picture image={picture} eager sizes="(min-width: 961px) 640px, 100vw" />
							</span>
						</div>
					)}
				</div>
				{CORNERS.map((corner) => (
					<svg key={corner} className={`sb-register sb-register--${corner}`} aria-hidden="true">
						<use href="#sb-register" />
					</svg>
				))}
				<div className="sb-hero__copy">
					{(location || hero.availability) && <IntroChips location={location} availability={hero.availability} />}
					<HeroHeadline className="sb-headline" />
					{hero.greeting && <p className="sb-greeting">{hero.greeting}</p>}
					<Buttons links={hero.buttons} />
					{looking && <OpenToWork />}
				</div>
				<div
					className="sb-hero__name"
					style={vars({ "--sb-line": posterLine(basics.name), "--sb-word": Math.max(...nameParts(basics.name)) })}
				>
					<HeroName className="sb-name" />
				</div>
				<span className="sb-patches" aria-hidden="true">
					{PATCHES.map((patch) => (
						<i key={patch} className={`sb-patch-${patch}`} />
					))}
				</span>
			</div>
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="sb-stats" compact />
			)}
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; sizes: string };

/** A work: its cover with a halftone plate printed out of register behind it, and its words. */
function WorkCard({ work, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className="sb-work" data-image={Boolean(work.cover)}>
			<a className="sb-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="sb-work__picture">
						<span className="pf-cover sb-work__cover">
							<Picture image={work.cover} decorative sizes={sizes} />
						</span>
					</span>
				)}
				<span className="sb-work__text">
					<h3 className="sb-work__title" id={`${work.anchor}--card-title`}>
						{work.title}
					</h3>
					{work.summary && <span className="sb-work__summary">{work.summary}</span>}
					{(meta || work.highlight) && (
						<span className="sb-work__meta">
							{meta && <span>{meta}</span>}
							{work.highlight && <WorkMetric metric={work.highlight} />}
						</span>
					)}
				</span>
				<span className="sb-go" aria-hidden="true">
					<UiIcon name="arrow-right" flip />
				</span>
			</a>
		</li>
	);
}

type WorkListProps = { works: readonly PortfolioViewWork[] };

/** Works as a wide print and pairs under it, in two columns, or as rows of type. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("sablon", "work", view.design.variants.work);
	return (
		<ul className="sb-works" data-variant={variant}>
			{works.map((work, index) => (
				<WorkCard
					key={work.id}
					work={work}
					sizes={
						variant === "list"
							? "(min-width: 761px) 280px, 100vw"
							: variant === "featured-grid" && (index === 0 || (index === works.length - 1 && index % 2 === 1))
								? "(min-width: 961px) 1240px, 100vw"
								: "(min-width: 761px) 50vw, 100vw"
					}
				/>
			))}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "sablon",
	prefix: "sb",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="sb-custom">{body}</div>,
	wrapContact: (body) => <div className="sb-contact">{body}</div>,
};

/** Sections printed on a full field of ink, and which one. */
const FIELDS: Partial<Record<PortfolioViewSection["kind"], FadeInk>> = { services: "key", contact: "accent" };

type SablonSectionProps = { section: PortfolioViewSection; children: ReactNode };

function SablonSection({ section, children }: SablonSectionProps) {
	const ink = FIELDS[section.kind];
	return (
		<section
			className={`pf-section sb-sec sb-sec--${section.kind}${ink ? ` sb-field sb-field--${ink}` : ""}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			{ink && <Fade ink={ink} />}
			{ink && section.kind !== "contact" && <Fade ink={ink} end />}
			<SectionTitle section={section} className="sb-title" />
			{children}
		</section>
	);
}

type SablonPageProps = { year: number; creditUrl: string };

/**
 * Sablon: a page that comes off a print table. Two inks do everything, the accent and one mixed from it (`--sb-key`):
 * the poster at the top, the fields behind the services and the contact section, the plates behind the works, and
 * the halftone in between. Type is as large as the sheet lets it be.
 */
export function SablonPage({ year, creditUrl }: SablonPageProps) {
	const { view } = useRender();
	const { pair } = view.design.fonts;
	const contact = view.sections.find((section) => section.kind === "contact");
	return (
		<PageShell
			theme="sablon"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap sb-top"
					brandClassName="sb-brand"
					brandMark={<span className="sb-mark" aria-hidden="true" />}
					message={contact ? { anchor: contact.anchor, className: "sb-navcta" } : null}
				/>
			}
			mainClassName="sb-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero />
			{groupSections(view.sections).map((group) => {
				const first = group[0] as PortfolioViewSection;
				if (group.length > 1 || EXTRA_KINDS.has(first.kind))
					return (
						<div key={first.key} className="sb-sec sb-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<SablonSection key={first.key} section={first}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</SablonSection>
				);
			})}
		</PageShell>
	);
}
