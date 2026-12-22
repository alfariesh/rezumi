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
 * The quartz the scene grows (`scenes/kristal.ts`), drawn flat: what a page shows without WebGL. Each facet has one
 * tone (`data-f`, in `css.ts`), so it follows the person's accent.
 */
function Shard() {
	return (
		<svg className="kr-shard" viewBox="0 0 400 560" aria-hidden="true">
			<g transform="rotate(18 200 280)">
				<path data-f="1" d="M200 20 118 150v270l52 26V168Z" />
				<path data-f="2" d="M200 20 170 168v278l78 6V160Z" />
				<path data-f="3" d="m200 20 48 140v292l40-40V146Z" />
				<path data-f="4" d="m118 420 52 26 22 98Z" />
				<path data-f="5" d="m170 446 78 6-56 92Z" />
				<path data-f="6" d="m248 452 40-40-96 132Z" />
			</g>
			<g transform="rotate(-34 76 420)">
				<path data-f="2" d="M76 330 50 376v92l24 8v-94Z" />
				<path data-f="3" d="m76 330-2 52v94l28-12v-90Z" />
				<path data-f="4" d="m50 468 24 8 2 38Z" />
				<path data-f="6" d="m74 476 28-12-26 50Z" />
			</g>
			<g transform="rotate(48 342 120)">
				<path data-f="1" d="m342 62-20 32v56l18 6V98Z" />
				<path data-f="3" d="m342 62-2 36v58l20-8V94Z" />
				<path data-f="5" d="m322 150 18 6 2 28Z" />
				<path data-f="6" d="m340 156 20-8-18 36Z" />
			</g>
		</svg>
	);
}

/** A small octahedron built from eight CSS 3D faces: beside the brand and every section's title. */
function Gem() {
	return (
		<span className="kr-gem" aria-hidden="true">
			{Array.from({ length: 8 }, (_, face) => (
				<i key={face} />
			))}
		</span>
	);
}

/**
 * The intro: the name in large, light type with a quartz crystal lying over its end. The scene bends the real words
 * and the photo behind it, so its box comes last and sits above them. Every variant holds the same parts:
 * - `big-name`: the name as wide as the page allows, the words and the photo below it, the crystal between them;
 * - `photo-right`: words on the left, a tall photo on the right with the crystal across its edge;
 * - `photo-top`: a centred round photo, the crystal leaning on it.
 */
function Hero() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("kristal", "hero", view.design.variants.hero);
	const location = introLocation(view);
	const { picture } = hero;
	const looking = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	return (
		<section
			className="kr-hero"
			aria-label={messages.intro}
			data-variant={variant}
			data-photo={Boolean(picture)}
			{...useIntroBackground()}
		>
			<div className="kr-hero__name">
				{(location || hero.availability) && <IntroChips location={location} availability={hero.availability} />}
				<HeroName className="kr-name" />
			</div>
			<div className="kr-hero__copy">
				<HeroHeadline className="kr-headline" />
				{hero.greeting && <p className="kr-greeting">{hero.greeting}</p>}
				<Buttons links={hero.buttons} />
				{looking && <OpenToWork />}
			</div>
			{picture && (
				<div className="kr-photo">
					<Picture image={picture} eager sizes="(min-width: 961px) 440px, 70vw" />
				</div>
			)}
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="kr-stats" compact />
			)}
			<div className="kr-stone" aria-hidden="true" data-pf-scene-slot={variant === "photo-top" ? "above" : ""}>
				<Shard />
			</div>
			<Scene className="kr-scene" from={view.basics.name || "Rezumi"} />
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; lead: boolean; sizes: string };

/** A work as a pane of glass: the cover floats over it when the pane tilts, and light runs round its edge. */
function WorkCard({ work, lead, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className={`kr-work${lead ? " kr-work--lead" : ""}`} data-image={Boolean(work.cover)}>
			<a className="kr-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="pf-cover kr-work__cover">
						<Picture image={work.cover} decorative sizes={sizes} />
					</span>
				)}
				<span className="kr-work__text">
					<span className="kr-work__row">
						<h3 className="kr-work__title" id={`${work.anchor}--card-title`}>
							{work.title}
						</h3>
						<span className="kr-go" aria-hidden="true">
							<UiIcon name="arrow-right" flip />
						</span>
					</span>
					{work.summary && <span className="kr-work__summary">{work.summary}</span>}
					{(meta || work.highlight) && (
						<span className="kr-work__meta">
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

/** Works as panes: the first one wide in the featured grid, two to a row, or one a row with a small tilted cover. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("kristal", "work", view.design.variants.work);
	return (
		<ul className="kr-works" data-variant={variant}>
			{works.map((work, index) => {
				const lead = variant === "featured-grid" && index === 0;
				const sizes = lead
					? "(min-width: 1240px) 1240px, 100vw"
					: variant === "list"
						? "(min-width: 761px) 280px, 100vw"
						: "(min-width: 961px) 600px, (min-width: 761px) 50vw, 100vw";
				return <WorkCard key={work.id} work={work} lead={lead} sizes={sizes} />;
			})}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "kristal",
	prefix: "kr",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="kr-custom">{body}</div>,
	wrapContact: (body) => <div className="kr-contact">{body}</div>,
};

type KristalSectionProps = { section: PortfolioViewSection; children: ReactNode };

/** A full section: a gem that turns while scrolling and the title beside (or above) the content. */
function KristalSection({ section, children }: KristalSectionProps) {
	return (
		<section
			className={`pf-section kr-sec kr-sec--${section.kind}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			<div className="kr-head">
				<Gem />
				<SectionTitle section={section} />
			</div>
			<div className="kr-body">{children}</div>
		</section>
	);
}

type KristalPageProps = { year: number; creditUrl: string };

/**
 * Kristal: a dark velvet table with a quartz crystal on it. The stone is ray traced and splits the light: the name and
 * the photo behind it bend through its facets. The rest of the page keeps to glass and light: hard-edged planes across
 * the panes, an edge of split light that follows the pointer round, and small gems that turn as the page scrolls.
 */
export function KristalPage({ year, creditUrl }: KristalPageProps) {
	const { view } = useRender();
	const { pair } = view.design.fonts;
	const contact = view.sections.find((section) => section.kind === "contact");
	return (
		<PageShell
			theme="kristal"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap kr-top"
					brandClassName="kr-brand"
					brandMark={<Gem />}
					message={contact ? { anchor: contact.anchor, className: "kr-navcta" } : null}
				/>
			}
			mainClassName="kr-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero />
			{groupSections(view.sections).map((group) => {
				const first = group[0] as PortfolioViewSection;
				if (group.length > 1 || EXTRA_KINDS.has(first.kind))
					return (
						<div key={first.key} className="kr-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<KristalSection key={first.key} section={first}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</KristalSection>
				);
			})}
		</PageShell>
	);
}
