import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewImage, PortfolioViewSection, PortfolioViewWork } from "../../view";
import type { Band, Motif } from "./motif";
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
import { HALF, motifPaths, motifText, weave } from "./motif";

/** What the cloth is woven from: the person's name. */
const useSeed = () => useRender().view.basics.name || "Rezumi";

/** Bands of the cloth used again on the page, each with the size of one crossing in px. */
const RIBBONS = [
	["letters", 4],
	["teeth", 4],
	["lattice", 4],
] as const satisfies readonly (readonly [Band, number])[];
type Ribbon = (typeof RIBBONS)[number][0];

/** The yarns' colours, by their number in the motif. On the shapes themselves: a rule can't reach what `<use>` copies. */
const YARN_FILLS = ["ground", "cotton", "gold", "dark", "bright"].map((name) => ({ fill: `var(--tn-${name})` }));

const REPEAT_WIDTH = HALF * 2;
/** One crossing of the cloth drawn without WebGL, in px. */
const CROSSING = 6;
/** Half the width and the height of that cloth: more than any screen shows of it. */
const CLOTH = [3000, 1200] as const;

/** The fringe's knotted cords over 48px, each with its place and its yarn. */
const CORDS = [
	[0, 0],
	[12, 1],
	[24, 0],
	[36, 2],
] as const;

/** The person's cloth, drawn once: the whole repeat, and patterns of it for the cloth, its bands and the fringe. */
function Yarn({ motif }: { motif: Motif }) {
	const tall = motif.rows.length;
	const paths = [...motifPaths(motif, { from: 0, size: tall })];
	const { from, size } = motif.bands.field;
	return (
		<svg className="tn-yarn" aria-hidden="true">
			<defs>
				<g id="tn-half" shapeRendering="crispEdges">
					<path style={YARN_FILLS[0]} d={`M0 0h${HALF}v${tall}H0z`} />
					{paths.map(([yarn, path]) => (
						<path key={yarn} style={YARN_FILLS[yarn]} d={path} />
					))}
				</g>
				<g id="tn-repeat">
					<use href="#tn-half" />
					<use href="#tn-half" transform={`matrix(-1 0 0 1 ${REPEAT_WIDTH} 0)`} />
				</g>
				<pattern
					id="tn-cloth"
					patternUnits="userSpaceOnUse"
					width={REPEAT_WIDTH * CROSSING}
					height={tall * CROSSING}
					patternTransform={`translate(${-HALF * CROSSING} 0)`}
				>
					<use href="#tn-repeat" transform={`scale(${CROSSING})`} />
				</pattern>
				{RIBBONS.map(([band, crossing]) => {
					const place = motif.bands[band];
					return (
						<pattern
							key={band}
							id={`tn-${band}`}
							patternUnits="userSpaceOnUse"
							width={REPEAT_WIDTH * crossing}
							height={place.size * crossing}
						>
							<use href="#tn-repeat" transform={`scale(${crossing}) translate(0 ${place.from + place.size - tall})`} />
						</pattern>
					);
				})}
				<pattern id="tn-fringe" patternUnits="userSpaceOnUse" width="48" height="64">
					{CORDS.map(([at, yarn]) => (
						<path
							key={at}
							style={YARN_FILLS[yarn]}
							d="M4 0h4l-.6 7q3 2.6 1.6 5.4L11 60l-2.6-3-1.6 5-1.6-5L2.4 60 3 12.4Q1.6 9.6 4.6 7z"
							transform={`translate(${at} 0)`}
						/>
					))}
				</pattern>
			</defs>
			<symbol id="tn-figure" viewBox={`0 ${tall - from - size} ${REPEAT_WIDTH} ${size}`}>
				<use href="#tn-repeat" />
			</symbol>
		</svg>
	);
}

/** A woven ribbon: one band of the cloth, for as long as its box is. */
function WovenBand({ band, className }: { band: Ribbon | "fringe"; className: string }) {
	return (
		<span className={className} aria-hidden="true">
			<svg width="100%" height="100%">
				<rect width="100%" height="100%" fill={`url(#tn-${band})`} />
			</svg>
		</span>
	);
}

type LabelProps = { image: PortfolioViewImage };

/** The photo as a label sewn onto the cloth. */
function Label({ image }: LabelProps) {
	return (
		<div className="tn-photo">
			<span className="tn-photo__frame">
				<Picture image={image} eager sizes="(min-width: 961px) 320px, 60vw" />
			</span>
		</div>
	);
}

/**
 * The intro: a cloth on the loom's bar, woven from the person's name (`motif.ts`, `scenes/tenun.ts`), and the name.
 * Every variant holds the same parts and arranges them differently (`css.ts`):
 * - `big-name`: the cloth from edge to edge, the name across the page below its fringe;
 * - `photo-right`: the words beside a tall cloth, the photo sewn onto the middle of it;
 * - `photo-top`: everything centred, the photo sewn onto the hem.
 */
function Hero({ motif }: { motif: Motif }) {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("tenun", "hero", view.design.variants.hero);
	const location = introLocation(view);
	const { picture } = hero;
	const looking = Boolean(hero.openTo && (hero.openTo.roles.length || hero.openTo.types.length));
	return (
		<section
			className="tn-hero"
			aria-label={messages.intro}
			data-variant={variant}
			data-photo={Boolean(picture)}
			{...useIntroBackground()}
		>
			<Yarn motif={motif} />
			<Scene className="tn-scene" from={useSeed()} />
			<div className="tn-loom" aria-hidden="true" data-pf-scene-slot="" data-motif={motifText(motif)}>
				<span className="tn-cloth">
					<svg width="100%" height="100%">
						{/* A pattern starts where its shape's own drawing does: here, in the middle of the hem. */}
						<svg x="50%" y="100%" overflow="visible">
							<rect x={-CLOTH[0]} y={-CLOTH[1]} width={CLOTH[0] * 2} height={CLOTH[1]} fill="url(#tn-cloth)" />
						</svg>
					</svg>
					<WovenBand band="fringe" className="tn-fringe" />
				</span>
				<i className="tn-bar" />
			</div>
			{picture && <Label image={picture} />}
			<div className="tn-hero__name">
				{(location || hero.availability) && <IntroChips location={location} availability={hero.availability} />}
				<HeroName className="tn-name" />
			</div>
			<div className="tn-hero__copy">
				<div className="tn-hero__words">
					<HeroHeadline className="tn-headline" />
					{hero.greeting && <p className="tn-greeting">{hero.greeting}</p>}
				</div>
				<div className="tn-hero__act">
					<Buttons links={hero.buttons} />
					{looking && <OpenToWork />}
				</div>
			</div>
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="tn-stats" compact />
			)}
		</section>
	);
}

type WorkCardProps = { work: PortfolioViewWork; sizes: string };

/** A work: its cover with a woven tab sewn into the seam, and its words. */
function WorkCard({ work, sizes }: WorkCardProps) {
	const meta = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className="tn-work" data-image={Boolean(work.cover)}>
			<a className="tn-work__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="tn-work__picture">
						<span className="pf-cover tn-work__cover">
							<Picture image={work.cover} decorative sizes={sizes} />
						</span>
						<WovenBand band="lattice" className="tn-tab" />
					</span>
				)}
				<span className="tn-work__text">
					<h3 className="tn-work__title" id={`${work.anchor}--card-title`}>
						{work.title}
					</h3>
					{work.summary && <span className="tn-work__summary">{work.summary}</span>}
					{(meta || work.highlight) && (
						<span className="tn-work__meta">
							{meta && <span>{meta}</span>}
							{work.highlight && <WorkMetric metric={work.highlight} />}
						</span>
					)}
					<span className="tn-go" aria-hidden="true">
						<UiIcon name="arrow-right" flip />
					</span>
				</span>
			</a>
		</li>
	);
}

type WorkListProps = { works: readonly PortfolioViewWork[] };

/** Works on one thread that runs back and forth like the shuttle, in two columns, or as rows. */
function WorkList({ works }: WorkListProps) {
	const { view } = useRender();
	const variant = themeVariant("tenun", "work", view.design.variants.work);
	const sizes =
		variant === "featured-grid"
			? "(min-width: 961px) 640px, 100vw"
			: variant === "list"
				? "(min-width: 761px) 300px, 100vw"
				: "(min-width: 761px) 50vw, 100vw";
	return (
		<ul className="tn-works" data-variant={variant}>
			{works.map((work) => (
				<WorkCard key={work.id} work={work} sizes={sizes} />
			))}
		</ul>
	);
}

const SECTION_STYLE: SectionBodyStyle = {
	theme: "tenun",
	prefix: "tn",
	work: (works) => <WorkList works={works} />,
	wrapCustom: (body) => <div className="tn-custom">{body}</div>,
	wrapContact: (body) => <div className="tn-contact">{body}</div>,
};

/** Sections laid on a length of the cloth itself: what others say, and the way to get in touch. */
const ON_CLOTH: ReadonlySet<PortfolioViewSection["kind"]> = new Set(["testimonials", "contact"]);

type TenunSectionProps = { section: PortfolioViewSection; children: ReactNode };

/** A section: its title, then a ribbon that runs from it off the page. */
function TenunSection({ section, children }: TenunSectionProps) {
	const cloth = ON_CLOTH.has(section.kind);
	return (
		<section
			className={`pf-section tn-sec tn-sec--${section.kind}${cloth ? " tn-sec--cloth" : ""}`}
			id={section.anchor}
			aria-labelledby={headingId(section.anchor)}
		>
			{cloth && (
				<>
					<WovenBand band="teeth" className="tn-edge" />
					<WovenBand band="fringe" className="tn-fringe" />
				</>
			)}
			{section.kind === "contact" && (
				<svg className="tn-figure" viewBox="0 0 48 48" aria-hidden="true">
					<use href="#tn-figure" />
				</svg>
			)}
			<div className="tn-head">
				<SectionTitle section={section} className="tn-title" />
				{!cloth && <WovenBand band="letters" className="tn-ribbon" />}
			</div>
			{children}
		</section>
	);
}

type TenunPageProps = { year: number; creditUrl: string };

/**
 * Tenun: a page around one cloth. Its figures come from the person's name, so nobody else has the same one, and bands
 * of it come back all the way down: ribbons beside the titles, tabs in the seams of the works, and whole lengths of it
 * under the testimonials and the contact section.
 */
export function TenunPage({ year, creditUrl }: TenunPageProps) {
	const { view } = useRender();
	const motif = weave(useSeed());
	const { pair } = view.design.fonts;
	const contact = view.sections.find((section) => section.kind === "contact");
	return (
		<PageShell
			theme="tenun"
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className="pf-wrap tn-top"
					brandClassName="tn-brand"
					brandMark={<span className="tn-mark" aria-hidden="true" />}
					message={contact ? { anchor: contact.anchor, className: "tn-navcta" } : null}
				/>
			}
			mainClassName="tn-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero motif={motif} />
			{groupSections(view.sections).map((group) => {
				const first = group[0] as PortfolioViewSection;
				if (group.length > 1 || EXTRA_KINDS.has(first.kind))
					return (
						<div key={first.key} className="tn-sec tn-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section}>
									<SectionBody section={section} style={SECTION_STYLE} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<TenunSection key={first.key} section={first}>
						<SectionBody section={first} style={SECTION_STYLE} />
					</TenunSection>
				);
			})}
		</PageShell>
	);
}
