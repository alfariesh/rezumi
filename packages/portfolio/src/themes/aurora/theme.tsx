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
import { SectionBody } from "../../shared/section-body";
import { EXTRA_KINDS, groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/**
 * The intro, one set of parts that each variant arranges differently (`css.ts`):
 * - `photo-right`: the name and its words on the left, a glass profile card on the right with the photo, where the
 *   person is, what they look for and their numbers;
 * - `photo-top`: everything centred under a round photo, the card a glass strip below;
 * - `big-name`: the name across the whole width, a small photo beside the availability line above it, and the card
 *   beside the greeting.
 * Availability is the glowing line above the name in every variant.
 */
function Hero() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("aurora", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	const location = introLocation(view);
	const { picture } = hero;
	const portrait = variant === "photo-right" ? picture : null;
	const avatar = variant === "photo-right" ? null : picture;
	const lookingFor = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	// The card needs more than a place to be worth drawing; alone, the place joins the availability line.
	const card = Boolean(portrait || lookingFor || hero.highlights.length);
	const ledePlace = card ? "" : location;
	return (
		<section
			className="au-hero"
			aria-label={messages.intro}
			data-variant={variant}
			{...(card ? {} : { "data-solo": "" })}
			{...background}
		>
			{(avatar || hero.availability || ledePlace) && (
				<div className="au-hero__lede">
					{avatar && (
						<Picture image={avatar} className="au-avatar" eager sizes={variant === "photo-top" ? "120px" : "48px"} />
					)}
					<IntroChips location={ledePlace} availability={hero.availability} />
				</div>
			)}
			<div className="au-hero__name">
				<HeroName className="au-name" />
			</div>
			<div className="au-hero__copy">
				<HeroHeadline className="au-headline" />
				{hero.greeting && <p className="au-greeting">{hero.greeting}</p>}
				<Buttons links={hero.buttons} />
			</div>
			{card && (
				<div className="au-card">
					{portrait ? (
						<div className="au-card__photo">
							<Picture image={portrait} eager sizes="(min-width: 961px) 440px, 100vw" />
							<IntroChips location={location} availability={null} />
						</div>
					) : (
						<IntroChips location={location} availability={null} />
					)}
					<OpenToWork />
					{hero.highlights.length > 0 && (
						<MetricGroup metrics={hero.highlights} variant="big" className="au-stats" compact />
					)}
				</div>
			)}
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; lead: boolean; sizes: string };

/** A work as a glass card: its cover in a frame with its first tags on it, the title with an arrow, then the details. */
function WorkCard({ work, lead, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	const tags = work.tags.slice(0, 2);
	return (
		<li className={`au-work${lead ? " au-work--lead" : ""}`} data-image={Boolean(work.cover)}>
			<a className="au-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="au-work__frame">
						<span className="pf-cover au-work__cover">
							<Picture image={work.cover} decorative sizes={sizes} />
						</span>
						{tags.length > 0 && (
							<span className="au-work__tags">
								{tags.map((tag) => (
									<span key={tag}>{tag}</span>
								))}
							</span>
						)}
					</span>
				)}
				<span className="au-work__text">
					<span className="au-work__row">
						<h3 className="au-work__title" id={`${work.anchor}--card-title`}>
							{work.title}
						</h3>
						<span className="au-go" aria-hidden="true">
							<UiIcon name="arrow-right" flip />
						</span>
					</span>
					{work.summary && <span className="au-work__summary">{work.summary}</span>}
					{(meta || work.highlight) && (
						<span className="au-work__meta">
							{meta && <span>{meta}</span>}
							{work.highlight && <WorkMetric metric={work.highlight} />}
						</span>
					)}
				</span>
			</a>
		</li>
	);
}

type WorkListProps = { works: readonly PortfolioViewWork[] };

/** Works as showcase cards: the first one wide in the featured grid, or two or three to a row. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("aurora", "work", view.design.variants.work);
	return (
		<ul className="au-works" data-variant={variant}>
			{works.map((work, index) => {
				const lead = variant === "featured-grid" && index === 0;
				const sizes = lead
					? "(min-width: 961px) 700px, 100vw"
					: variant === "grid-3"
						? "(min-width: 961px) 380px, (min-width: 641px) 50vw, 100vw"
						: "(min-width: 961px) 580px, (min-width: 641px) 50vw, 100vw";
				return <WorkCard key={work.id} work={work} lead={lead} sizes={sizes} />;
			})}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "aurora",
	prefix: "au",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="au-panel au-custom">{body}</div>,
	wrapContact: (body) => <div className="au-contact">{body}</div>,
};

type AuroraSectionProps = { section: PortfolioViewSection; number: number; children: ReactNode };

/** A full section: a small glowing number over a large title, then its content. */
function AuroraSection({ section, number, children }: AuroraSectionProps) {
	return (
		<section
			className={`pf-section au-sec au-sec--${section.kind}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			<div className="au-head">
				<span className="au-eyebrow" aria-hidden="true">
					{String(number).padStart(2, "0")}
				</span>
				<SectionTitle section={section} />
			</div>
			{children}
		</section>
	);
}

type AuroraPageProps = { year: number; creditUrl: string };

/**
 * Aurora: frosted glass over light. A quiet dark field (or a milky light one) lit by blooms of the accent that stay
 * put while the page scrolls, so the glass panels pick up their colour as they pass. A large name in a gradient, a
 * glass profile card, works as showcase cards that glow underneath, and short lists gathered in one glass panel.
 */
export function AuroraPage({ year, creditUrl }: AuroraPageProps) {
	const { view } = useRender();
	const { pair } = view.design.fonts;
	const contact = view.sections.find((section) => section.kind === "contact");
	const groups = groupSections(view.sections);
	// Full sections are numbered in order; the grouped short lists aren't counted.
	const numbers = new Map<string, number>();
	for (const group of groups) {
		const first = group[0] as PortfolioViewSection;
		if (group.length === 1 && !EXTRA_KINDS.has(first.kind)) numbers.set(first.key, numbers.size + 1);
	}
	return (
		<PageShell
			theme="aurora"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap au-top"
					brandClassName="au-brand"
					brandMark={
						<span className="au-orb" aria-hidden="true">
							{view.basics.initials}
						</span>
					}
					// The contact link becomes a luminous button at the end of the bar (`css.ts` hides the plain link).
					message={contact ? { anchor: contact.anchor, className: "au-navcta" } : null}
				/>
			}
			mainClassName="au-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero />
			{groups.map((group) => {
				const first = group[0] as PortfolioViewSection;
				const number = numbers.get(first.key);
				if (number === undefined)
					return (
						<div key={first.key} className="au-panel au-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<AuroraSection key={first.key} section={first} number={number}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</AuroraSection>
				);
			})}
		</PageShell>
	);
}
