import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewSection, PortfolioViewWork } from "../../view";
import type { PortfolioVariantValue } from "@rezumi/schema/portfolio/themes";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { HeroHeadline, HeroName } from "../../shared/hero-text";
import { introLocation, IntroChips, OpenToWork, useIntroBackground } from "../../shared/intro";
import { MetricGroup, WorkMetric } from "../../shared/metric";
import { Buttons, ExtraSection, Picture, Section } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/** The portrait's picture sizes per intro: a small framed piece beside the big name, half the wall in the others. */
const PORTRAIT_SIZES: Record<PortfolioVariantValue<"hero">, string> = {
	"big-name": "(min-width: 901px) 300px, 64vw",
	"photo-left": "(min-width: 901px) 520px, 100vw",
	"photo-right": "(min-width: 901px) 520px, 100vw",
	"photo-top": "(min-width: 901px) 520px, 100vw",
	bento: "(min-width: 901px) 520px, 100vw",
};

/**
 * The opening wall: the headline as a quiet italic line, the name set enormous, then a lower register with the
 * statement, where and whether the person works, the buttons and the achievements, and the portrait hung like an
 * artwork on its mat. `photo-left` and `photo-right` make it a diptych, the portrait as large as the words.
 */
function Opening() {
	const { view, messages } = useRender();
	const { hero } = view;
	const variant = themeVariant("galeri", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	const location = introLocation(view);
	const portrait = hero.picture;
	return (
		<section
			className="gl-hero"
			aria-label={messages.intro}
			data-variant={variant}
			{...(portrait ? { "data-photo": "" } : {})}
			{...background}
		>
			<div className="gl-hero__head">
				<HeroHeadline className="gl-headline" />
				<HeroName className="gl-name" />
			</div>
			{portrait && (
				<div className="gl-portrait">
					<Picture image={portrait} eager sizes={PORTRAIT_SIZES[variant]} />
				</div>
			)}
			<div className="gl-hero__body">
				{hero.greeting && <p className="gl-statement">{hero.greeting}</p>}
				<IntroChips location={location} availability={hero.availability} />
				<OpenToWork />
				<Buttons links={hero.buttons} />
			</div>
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="gl-stats" compact />
			)}
		</section>
	);
}

/** A plate's number as a gallery label prints it: "N° 01". Decoration; the list's order already says it. */
const plateNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The picture sizes a plate asks for. The featured hang repeats five slots of different widths (`css.ts`), the pairs
 * are half the wall, the index a thumbnail.
 */
function plateSizes(variant: PortfolioVariantValue<"work">, index: number, count: number): string {
	if (variant === "list") return "(min-width: 761px) 240px, 120px";
	if (variant === "grid-2") return "(min-width: 761px) 620px, 100vw";
	if (count === 1) return "(min-width: 761px) 1280px, 100vw";
	const slot = index % 5;
	const wide = slot === 0 ? 860 : slot === 1 ? 320 : slot === 2 ? 430 : 640;
	return `(min-width: 761px) ${wide}px, 100vw`;
}

type PlateProps = { work: PortfolioViewWork; index: number; sizes: string; eager: boolean };

/**
 * A work as a plate in the exhibition: the picture in its frame (or, without one, a typographic plate with its number),
 * then the label beside it in a gallery: the number, the title in italics as artworks are named, role and year, the
 * highlighted metric, and a line of summary.
 */
function Plate({ work, index, sizes, eager }: PlateProps) {
	const number = plateNumber(index);
	const credit = [work.role, work.date].filter(Boolean).join(" · ");
	return (
		<li className="gl-plate" data-image={work.cover ? "true" : "false"}>
			<a className="gl-plate__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				<span className="pf-cover gl-plate__frame">
					{work.cover ? (
						<Picture image={work.cover} decorative sizes={sizes} {...(eager ? { eager } : {})} />
					) : (
						<span className="gl-plate__blank" aria-hidden="true">
							<span>{number}</span>
						</span>
					)}
				</span>
				<span className="gl-plate__label">
					<span className="gl-plate__no" aria-hidden="true">
						N° {number}
					</span>
					<span className="gl-plate__text">
						<h3 className="gl-plate__title" id={`${work.anchor}--card-title`}>
							<span>{work.title}</span>
						</h3>
						{(credit || work.highlight) && (
							<span className="gl-plate__meta">
								{credit && <span className="gl-plate__credit">{credit}</span>}
								{work.highlight && <WorkMetric metric={work.highlight} />}
							</span>
						)}
						{work.summary && <span className="gl-plate__summary">{work.summary}</span>}
					</span>
				</span>
			</a>
		</li>
	);
}

type PlatesProps = { works: readonly PortfolioViewWork[]; first: boolean };

/**
 * The works as an exhibition: hung in a staggered rhythm of large and small plates (the featured hang), as pairs whose
 * second column sits lower (salon pairs), or as the gallery's index with thumbnails.
 */
function Plates({ works, first }: PlatesProps) {
	const { view } = useRender();
	const variant = themeVariant("galeri", "work", view.design.variants.work);
	return (
		<ol className="gl-plates" data-variant={variant}>
			{works.map((work, index) => (
				<Plate
					key={work.id}
					work={work}
					index={index}
					sizes={plateSizes(variant, index, works.length)}
					eager={first && index === 0 && variant !== "list"}
				/>
			))}
		</ol>
	);
}

/** A room's number in roman numerals, as a gallery numbers its rooms (I to MMMCMXCIX; a page holds a few dozen). */
export function romanNumeral(value: number): string {
	const numerals: [number, string][] = [
		[1000, "M"],
		[900, "CM"],
		[500, "D"],
		[400, "CD"],
		[100, "C"],
		[90, "XC"],
		[50, "L"],
		[40, "XL"],
		[10, "X"],
		[9, "IX"],
		[5, "V"],
		[4, "IV"],
		[1, "I"],
	];
	let rest = Math.max(0, Math.min(3999, Math.floor(value)));
	let result = "";
	for (const [amount, letters] of numerals) {
		while (rest >= amount) {
			result += letters;
			rest -= amount;
		}
	}
	return result;
}

/** The short lists that share one colophon row when two or more follow each other. */
const COLOPHON_KINDS: ReadonlySet<string> = new Set([
	"languages",
	"certifications",
	"awards",
	"publications",
	"interests",
]);

type GaleriPageProps = { year: number; creditUrl: string };

/**
 * Galeri, for photographers, fashion, art and design studios: an exhibition. The opening wall with the name set
 * enormous, then the sections as rooms numbered in roman numerals, works hung as plates with gallery labels, About as
 * a pull quote, testimonials as large quotations, the CV as a catalogue, short lists in a colophon, and Contact as the
 * closing wall. The type whispers so the pictures lead.
 */
export function GaleriPage({ year, creditUrl }: GaleriPageProps) {
	const { view } = useRender();
	const groups = groupSections(view.sections, COLOPHON_KINDS);
	const colophon = (group: readonly PortfolioViewSection[]) =>
		group.length > 1 && COLOPHON_KINDS.has(group[0]?.kind ?? "");
	const style: SectionBodyStyle = {
		theme: "galeri",
		prefix: "gl",
		work: (works) => <Plates works={works} first={view.sections[0]?.kind === "work"} />,
		wrapCustom: (body) => <div className="gl-custom">{body}</div>,
		wrapContact: (body) => <div className="gl-closing">{body}</div>,
	};
	// Rooms count on past the colophon rows, which carry no number of their own.
	const rooms = groups.map((_, index) => groups.slice(0, index + 1).filter((item) => !colophon(item)).length);
	return (
		<PageShell
			theme="galeri"
			navigation={<Navigation className="pf-wrap gl-top" brandClassName="gl-brand" />}
			mainClassName="gl-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Opening />
			{groups.map((group, index) => {
				const first = group[0] as PortfolioViewSection;
				if (colophon(group))
					return (
						<div key={first.key} className="gl-colophon">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section} className="pf-section pf-extra gl-colophon__item">
									<SectionBody section={section} style={style} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<Section
						key={first.key}
						section={first}
						className={`pf-section gl-room gl-room--${first.kind}`}
						titleClassName="gl-room__title"
					>
						<span className="gl-room__no" aria-hidden="true">
							{romanNumeral(rooms[index] ?? 0)}
						</span>
						<div className="gl-room__body">
							<SectionBody section={first} style={style} />
						</div>
					</Section>
				);
			})}
		</PageShell>
	);
}
