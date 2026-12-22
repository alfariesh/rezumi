import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewImage, PortfolioViewSection, PortfolioViewWork } from "../../view";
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
import { contourRings } from "./rings";

/** The seed of everything drawn on the page: the person's name, so their island and its lines are theirs alone. */
const useSeed = () => useRender().view.basics.name || "Rezumi";

/** The person's contour lines, drawn once; every {@link Rings} shows them again. */
function RingLines() {
	const lines = contourRings(useSeed(), 7, { from: 188, to: 22, wobble: 0.34 });
	return (
		<svg className="kt-lines" aria-hidden="true">
			<symbol id="kt-rings" viewBox="0 0 400 400">
				{lines.map((line) => (
					<path key={line} d={line} vectorEffect="non-scaling-stroke" />
				))}
			</symbol>
		</svg>
	);
}

/** The contour lines printed on a section's sheet, cut off where the sheet is (`css.ts`). */
function Rings() {
	return (
		<span className="kt-layer__lines" aria-hidden="true">
			<svg viewBox="0 0 400 400">
				<use href="#kt-rings" />
			</svg>
		</span>
	);
}

/** The island in CSS 3D: what stands in the scene's place without WebGL. Every sheet is a contour, a step higher. */
function PaperIsland() {
	const sheets = contourRings(useSeed(), 8, { from: 186, to: 26, wobble: 0.34 });
	return (
		<span className="kt-island">
			{sheets.map((sheet) => (
				<svg key={sheet} viewBox="0 0 400 400" aria-hidden="true">
					<path d={sheet} />
				</svg>
			))}
		</span>
	);
}

type CutOutProps = { image: PortfolioViewImage };

/** The photo at the bottom of a paper-cut box: four sheets above it, each with a wider hole than the one below. */
function CutOut({ image }: CutOutProps) {
	const holes = contourRings(`${useSeed()} photo`, 4, { from: 190, to: 158, wobble: 0.1 });
	return (
		<div className="kt-photo">
			<div className="kt-photo__box">
				<Picture image={image} eager sizes="(min-width: 961px) 440px, 80vw" />
				{holes.toReversed().map((hole) => (
					<svg key={hole} viewBox="0 0 400 400" aria-hidden="true">
						<path fillRule="evenodd" d={`M0 0h400v400H0Z${hole}`} />
					</svg>
				))}
			</div>
		</div>
	);
}

/**
 * The intro: the name, then an island cut from paper and stacked sheet by sheet (`scenes/kontur.ts`), its coast and
 * hills made from that name. Every variant holds the same parts and arranges them differently (`css.ts`):
 * - `big-name`: the name across the page, the island rising behind the words below it;
 * - `photo-left`: the photo in its paper-cut box beside the words, the island wide below;
 * - `photo-top`: everything centred, the island wide below.
 */
function Hero() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("kontur", "hero", view.design.variants.hero);
	const location = introLocation(view);
	const { picture } = hero;
	const looking = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	return (
		<section
			className="kt-hero"
			aria-label={messages.intro}
			data-variant={variant}
			data-photo={Boolean(picture)}
			{...useIntroBackground()}
		>
			<RingLines />
			<Scene className="kt-scene" from={useSeed()} />
			<div className="kt-hero__name">
				{(location || hero.availability) && <IntroChips location={location} availability={hero.availability} />}
				<HeroName className="kt-name" />
			</div>
			<div className="kt-hero__copy">
				<HeroHeadline className="kt-headline" />
				{hero.greeting && <p className="kt-greeting">{hero.greeting}</p>}
				<Buttons links={hero.buttons} />
				{looking && <OpenToWork />}
			</div>
			<div className="kt-stage" aria-hidden="true" data-pf-scene-slot="">
				<PaperIsland />
			</div>
			{picture && <CutOut image={picture} />}
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="kt-stats" compact />
			)}
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; lead: boolean; sizes: string };

/** A work as the top sheet of a small pile, which fans out when it is pointed at. */
function WorkCard({ work, lead, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className={`kt-work${lead ? " kt-work--lead" : ""}`} data-image={Boolean(work.cover)}>
			<a className="kt-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				<span className="kt-work__sheet">
					{work.cover && (
						<span className="pf-cover kt-work__cover">
							<Picture image={work.cover} decorative sizes={sizes} />
						</span>
					)}
					<span className="kt-work__text">
						<span className="kt-work__row">
							<h3 className="kt-work__title" id={`${work.anchor}--card-title`}>
								{work.title}
							</h3>
							<span className="kt-go" aria-hidden="true">
								<UiIcon name="arrow-right" flip />
							</span>
						</span>
						{work.summary && <span className="kt-work__summary">{work.summary}</span>}
						{(meta || work.highlight) && (
							<span className="kt-work__meta">
								{meta && <span>{meta}</span>}
								{work.highlight && <WorkMetric metric={work.highlight} />}
							</span>
						)}
					</span>
				</span>
			</a>
		</li>
	);
}

type WorkListProps = { works: readonly PortfolioViewWork[] };

/** Works as piles of paper: two to a row, the first one wide in the featured grid, or one a row beside its cover. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("kontur", "work", view.design.variants.work);
	return (
		<ul className="kt-works" data-variant={variant}>
			{works.map((work, index) => {
				const lead = variant === "featured-grid" && index === 0;
				const sizes = lead
					? "(min-width: 961px) 760px, 100vw"
					: variant === "list"
						? "(min-width: 761px) 320px, 100vw"
						: "(min-width: 961px) 580px, (min-width: 761px) 50vw, 100vw";
				return <WorkCard key={work.id} work={work} lead={lead} sizes={sizes} />;
			})}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "kontur",
	prefix: "kt",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="kt-custom">{body}</div>,
	wrapContact: (body) => <div className="kt-contact">{body}</div>,
};

type KonturSectionProps = { section: PortfolioViewSection; children: ReactNode };

/** A full section on a sheet of its own, with the person's contour lines in a corner of it. */
function KonturSection({ section, children }: KonturSectionProps) {
	return (
		<section
			className={`pf-section kt-layer kt-sec kt-sec--${section.kind}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			<Rings />
			<SectionTitle section={section} className="kt-title" />
			{children}
		</section>
	);
}

type KonturPageProps = { year: number; creditUrl: string };

/**
 * Kontur: a landscape cut from paper. The intro's island is a relief map made from the person's name; below it the page
 * goes on as strata, each section a sheet with a cut edge that lies over the one before and is a shade deeper, down to
 * the sea bed at the contact section and the footer.
 */
export function KonturPage({ year, creditUrl }: KonturPageProps) {
	const { view } = useRender();
	const { pair } = view.design.fonts;
	const contact = view.sections.find((section) => section.kind === "contact");
	return (
		<PageShell
			theme="kontur"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap kt-top"
					brandClassName="kt-brand"
					brandMark={
						<span className="kt-mark" aria-hidden="true">
							<i />
						</span>
					}
					message={contact ? { anchor: contact.anchor, className: "kt-navcta" } : null}
				/>
			}
			mainClassName="kt-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero />
			{groupSections(view.sections).map((group) => {
				const first = group[0] as PortfolioViewSection;
				if (group.length > 1 || EXTRA_KINDS.has(first.kind))
					return (
						<div key={first.key} className="kt-layer kt-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<KonturSection key={first.key} section={first}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</KonturSection>
				);
			})}
		</PageShell>
	);
}
