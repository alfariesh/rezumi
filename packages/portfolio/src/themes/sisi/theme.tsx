import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewSection, PortfolioViewWork } from "../../view";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { HeroHeadline, HeroName } from "../../shared/hero-text";
import { UiIcon } from "../../shared/icons";
import { introLocation, IntroChips, OpenToWork, useIntroBackground } from "../../shared/intro";
import { MetricGroup, WorkMetric } from "../../shared/metric";
import { Buttons, ExtraSection, Picture, Section, vars } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { EXTRA_KINDS, groupSections, navSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/**
 * The side panel: who the person is, in one column that stays on screen beside the content on wide screens and opens
 * the page on phones. On wide screens the navigation's links sit at the panel's foot (they are the header's, laid
 * over the panel by CSS), so the panel keeps room for them from their number (`--ss-links`). The buttons stand
 * outside the panel's body: on a short screen the body scrolls on its own and the main actions stay in sight.
 */
function Side() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("sisi", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	const location = introLocation(view);
	return (
		<section
			className="ss-side"
			aria-label={messages.intro}
			data-variant={variant}
			{...(hero.picture ? { "data-photo": "" } : {})}
			data-bg={background["data-bg"]}
			style={{ ...background.style, ...vars({ "--ss-links": navSections(view.sections).length }) }}
		>
			<div className="ss-side__body">
				<div className="ss-id">
					{hero.picture && (
						<Picture image={hero.picture} className="ss-photo" eager sizes={variant === "big-name" ? "44px" : "96px"} />
					)}
					<HeroName className="ss-name" />
					<HeroHeadline className="ss-headline" />
				</div>
				{hero.greeting && <p className="ss-greeting">{hero.greeting}</p>}
				{(location || hero.availability || hero.openTo) && (
					<div className="ss-status">
						<IntroChips location={location} availability={hero.availability} availabilityFirst />
						<OpenToWork />
					</div>
				)}
			</div>
			<Buttons links={hero.buttons} />
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; sizes: string };

/** A work as a row or a card: picture, year and role, the title with an arrow, summary, tools and its metric. */
function WorkCard({ work, sizes }: WorkCardProps) {
	const meta = [work.date, work.role].filter(Boolean).join(" · ");
	return (
		<li className="ss-work" data-image={Boolean(work.cover)}>
			<a className="ss-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="pf-cover ss-work__cover">
						<Picture image={work.cover} decorative sizes={sizes} />
					</span>
				)}
				<div className="ss-work__text">
					{meta && <span className="ss-work__meta">{meta}</span>}
					<h3 className="ss-work__title" id={`${work.anchor}--card-title`}>
						{work.title}
						<UiIcon name="arrow-right" flip className="pf-icon ss-arrow" />
					</h3>
					{work.summary && <span className="ss-work__summary">{work.summary}</span>}
					{work.tags.length > 0 && (
						<span className="ss-work__tags">
							{work.tags.map((tag) => (
								<span key={tag}>{tag}</span>
							))}
						</span>
					)}
					{work.highlight && <WorkMetric metric={work.highlight} />}
				</div>
			</a>
		</li>
	);
}

type WorksProps = { works: readonly PortfolioViewWork[] };

/** Works as rich rows (the pointer lights one and dims the rest), two columns of cards, or a lead card over them. */
function Works({ works }: WorksProps) {
	const { view } = useRender();
	const variant = themeVariant("sisi", "work", view.design.variants.work);
	return (
		<ul className="ss-works" data-variant={variant}>
			{works.map((work, index) => (
				<WorkCard
					key={work.id}
					work={work}
					sizes={
						variant === "list"
							? "180px"
							: variant === "featured-grid" && index === 0
								? "(min-width: 1024px) 680px, 100vw"
								: "(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
					}
				/>
			))}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "sisi",
	prefix: "ss",
	work: (works) => <Works works={works} />,
	wrapContact: (body) => <div className="ss-contact">{body}</div>,
};

type SisiPageProps = { year: number; creditUrl: string };

/**
 * Sisi, for consultants, engineers and anyone with a track record: a split screen. On wide screens the side panel
 * (photo, name, headline, greeting, status and buttons, with the section links at its foot marking the section on
 * screen) stays put while the content scrolls beside it: the figures at a glance, then numbered sections under
 * hairline rules, works as rows that light up under the pointer, and experience as a dated timeline. Tablets and
 * phones get one column that opens with the panel. A work's own page keeps the split: its title and facts stay beside
 * its story.
 */
export function SisiPage({ year, creditUrl }: SisiPageProps) {
	const { view, page } = useRender();
	const groups = groupSections(view.sections);
	const extras = (group: readonly PortfolioViewSection[]) => group.length > 1 || EXTRA_KINDS.has(group[0]?.kind ?? "");
	return (
		<PageShell
			theme="sisi"
			// The split layout is the home page's; a work's page lays itself out.
			{...(page.kind === "home" ? { attributes: { "data-split": "" } } : {})}
			navigation={
				<Navigation
					className="pf-wrap ss-head"
					brandClassName="ss-brand"
					brandMark={
						<span className="ss-mono" aria-hidden="true">
							{view.basics.initials}
						</span>
					}
				/>
			}
			mainClassName="ss-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Side />
			<div className="ss-flow">
				{view.hero.highlights.length > 0 && (
					<MetricGroup metrics={view.hero.highlights} variant="big" className="ss-glance" compact />
				)}
				{groups.map((group, index) => {
					const first = group[0] as PortfolioViewSection;
					if (extras(group))
						return (
							<div key={first.key} className="pf-extras ss-extras">
								{group.map((section) => (
									<ExtraSection key={section.key} section={section}>
										<SectionBody section={section} style={SECTION_STYLE} />
									</ExtraSection>
								))}
							</div>
						);
					// The section's number among the full sections (decoration: the heading names the section).
					const number = groups.slice(0, index + 1).filter((earlier) => !extras(earlier)).length;
					return (
						<Section key={first.key} section={first} className={`pf-section ss-sec ss-sec--${first.kind}`}>
							<span className="ss-num" aria-hidden="true">
								{String(number).padStart(2, "0")}
							</span>
							<div className="ss-body">
								<SectionBody section={first} style={SECTION_STYLE} />
							</div>
						</Section>
					);
				})}
			</div>
		</PageShell>
	);
}
