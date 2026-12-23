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
import { Scene } from "../../shared/scene";
import { SectionBody } from "../../shared/section-body";
import { EXTRA_KINDS, groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/**
 * The intro: the person's initials as a wall of cubes standing on the page (`scenes/balok.ts`), beside their name.
 * Every variant holds the same parts and arranges them differently (`css.ts`):
 * - `photo-right`: words on the left, the initials on the right with the photo as a small block at their feet;
 * - `photo-top`: everything centred under a photo block, the initials wide below;
 * - `big-name`: the name across the page, then the initials with the photo and the words beside them.
 */
function Hero() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("balok", "hero", view.design.variants.hero);
	const location = introLocation(view);
	const { picture } = hero;
	const looking = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	const mark = view.basics.initials || "R";
	return (
		<section
			className="bl-hero"
			aria-label={messages.intro}
			data-variant={variant}
			data-photo={Boolean(picture)}
			{...useIntroBackground()}
		>
			<Scene className="bl-scene" from={mark} />
			<div className="bl-hero__name">
				{(location || hero.availability) && <IntroChips location={location} availability={hero.availability} />}
				<HeroName className="bl-name" />
			</div>
			<div className="bl-hero__copy">
				<HeroHeadline className="bl-headline" />
				{hero.greeting && <p className="bl-greeting">{hero.greeting}</p>}
				<Buttons links={hero.buttons} />
				{looking && <OpenToWork />}
			</div>
			<div className="bl-stage" aria-hidden="true" data-pf-scene-slot="">
				<span className="bl-stage__mark">{mark}</span>
			</div>
			{picture && (
				<div className="bl-photo">
					<Picture image={picture} eager sizes="(min-width: 961px) 220px, 140px" />
				</div>
			)}
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="bl-stats" compact />
			)}
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; lead: boolean; sizes: string };

/** A work as a thick block: its cover on top, then the title with an arrow key and the details. */
function WorkCard({ work, lead, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className={`bl-work${lead ? " bl-work--lead" : ""}`} data-image={Boolean(work.cover)}>
			<a className="bl-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="pf-cover bl-work__cover">
						<Picture image={work.cover} decorative sizes={sizes} />
					</span>
				)}
				<span className="bl-work__text">
					<span className="bl-work__row">
						<h3 className="bl-work__title" id={`${work.anchor}--card-title`}>
							{work.title}
						</h3>
						<span className="bl-key" aria-hidden="true">
							<UiIcon name="arrow-right" flip />
						</span>
					</span>
					{work.summary && <span className="bl-work__summary">{work.summary}</span>}
					{(meta || work.highlight) && (
						<span className="bl-work__meta">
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

/** Works as blocks: the first one wide in the featured grid, or two or three to a row. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("balok", "work", view.design.variants.work);
	return (
		<ul className="bl-works" data-variant={variant}>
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
	theme: "balok",
	prefix: "bl",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="bl-block bl-custom">{body}</div>,
	wrapContact: (body) => <div className="bl-contact">{body}</div>,
};

type CubeProps = { children: string };

/** A small cube drawn in CSS, with a number or letters on its front. */
function Cube({ children }: CubeProps) {
	return (
		<span className="bl-cube" aria-hidden="true">
			<i>{children}</i>
			<i />
			<i />
		</span>
	);
}

type BalokSectionProps = { section: PortfolioViewSection; number: number; children: ReactNode };

/** A full section: a numbered cube that rolls in beside the title, then the content. */
function BalokSection({ section, number, children }: BalokSectionProps) {
	return (
		<section
			className={`pf-section bl-sec bl-sec--${section.kind}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			<div className="bl-head">
				<Cube>{String(number)}</Cube>
				<SectionTitle section={section} />
			</div>
			{children}
		</section>
	);
}

type BalokPageProps = { year: number; creditUrl: string };

/**
 * Balok: a page built from blocks. The initials are cubes that drop onto the page and pile up into letters; cards,
 * buttons and skills are thick blocks lit from above that give when pressed, like keys; sections are numbered on
 * little cubes.
 */
export function BalokPage({ year, creditUrl }: BalokPageProps) {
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
			theme="balok"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap bl-top"
					brandClassName="bl-brand"
					brandMark={<Cube>{view.basics.initials}</Cube>}
					message={contact ? { anchor: contact.anchor, className: "bl-navcta" } : null}
				/>
			}
			mainClassName="bl-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero />
			{groups.map((group) => {
				const first = group[0] as PortfolioViewSection;
				const number = numbers.get(first.key);
				if (number === undefined)
					return (
						<div key={first.key} className="bl-block bl-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<BalokSection key={first.key} section={first} number={number}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</BalokSection>
				);
			})}
		</PageShell>
	);
}
