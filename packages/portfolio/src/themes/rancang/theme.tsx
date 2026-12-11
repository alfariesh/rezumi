import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewEntry, PortfolioViewSection, PortfolioViewWork } from "../../view";
import type { ReactNode } from "react";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { formatMetric } from "../../metric";
import { useRender } from "../../shared/context";
import { HeroHeadline, HeroName } from "../../shared/hero-text";
import { introLocation, IntroChips, OpenToWork, useIntroBackground } from "../../shared/intro";
import { MetricGroup } from "../../shared/metric";
import { Buttons, ExtraSection, linkAttributes, Picture, Prose, Section } from "../../shared/parts";
import { isResumeSection } from "../../shared/resume";
import { SectionBody } from "../../shared/section-body";
import { EXTRA_KINDS, groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";

/** Two digits, the way a drawing numbers its sheets and figures. */
const twoDigits = (value: number) => String(value).padStart(2, "0");

type DimensionProps = { label: string; className?: string };

/**
 * A dimension line: extension ticks at both ends, architectural slashes, and the measurement in the middle. It is
 * decoration only; whatever it measures is already text on the page.
 */
function Dimension({ label, className }: DimensionProps) {
	return (
		<span className={["rc-dim", className].filter(Boolean).join(" ")} aria-hidden="true">
			<span className="rc-dim__label" dir="ltr">
				{label}
			</span>
		</span>
	);
}

/** The registration mark printed in the corner of every sheet: a circle on a cross. */
function RegistrationMark() {
	return (
		<svg
			className="rc-mark"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			aria-hidden="true"
			focusable="false"
		>
			<circle cx="12" cy="12" r="6.5" />
			<path d="M12 1v22M1 12h22" />
		</svg>
	);
}

type HeroProps = { year: number };

/**
 * The intro as the first sheet of a drawing set: the name lettered large under a dimension line that measures it, the
 * photo framed at 1:1 scale, and a title block (initials, where, open to work, year, sheet number) like the table in
 * the corner of every technical drawing. The title block's own marks are decoration; its chips and "Looking for" line
 * are the shared intro parts, so they read the same as in every theme.
 */
function Hero({ year }: HeroProps) {
	const { view, messages } = useRender();
	const { hero, basics } = view;
	const variant = themeVariant("rancang", "hero", view.design.variants.hero);
	const photo = variant === "big-name" ? null : hero.picture;
	const background = useIntroBackground();
	// The name's length in letters, the figure its dimension line shows.
	const letters = Array.from(basics.name.replace(/\s+/g, "")).length;
	return (
		<>
			<section
				className="rc-hero"
				aria-label={messages.intro}
				data-variant={photo ? variant : "big-name"}
				{...background}
			>
				<div className="rc-hero__title">
					{/* As wide as the name (up to the column), so the dimension line measures the name itself. */}
					<div className="rc-hero__measure">
						<Dimension label={twoDigits(letters)} className="rc-dim--name" />
						<HeroName className="rc-name" />
					</div>
					<HeroHeadline className="rc-headline" />
				</div>
				{photo && (
					<div className="rc-photo">
						<span className="rc-photo__frame">
							<Picture
								image={photo}
								className="rc-photo__img"
								eager
								sizes={variant === "photo-left" ? "(min-width: 761px) 340px, 240px" : "(min-width: 761px) 360px, 240px"}
							/>
						</span>
						<Dimension label="1:1" className="rc-dim--v" />
					</div>
				)}
				<div className="rc-tb">
					<span className="rc-tb__mark" aria-hidden="true">
						{basics.initials}
					</span>
					<IntroChips location={introLocation(view)} availability={hero.availability} />
					<span className="rc-tb__cell rc-tb__cell--year" aria-hidden="true" dir="ltr">
						{year}
					</span>
					<span className="rc-tb__cell rc-tb__cell--sheet" aria-hidden="true" dir="ltr">
						{`01 / ${twoDigits(view.sections.length + 1)}`}
					</span>
					<OpenToWork />
				</div>
				{(hero.greeting || hero.buttons.length > 0) && (
					<div className="rc-hero__notes">
						{hero.greeting && <p className="rc-greeting">{hero.greeting}</p>}
						<Buttons links={hero.buttons} />
					</div>
				)}
			</section>
			{hero.highlights.length > 0 && (
				<MetricGroup metrics={hero.highlights} variant="big" className="rc-readouts" compact />
			)}
		</>
	);
}

type FigureProps = { work: PortfolioViewWork; sizes: string };

/**
 * A work as a figure on the sheet: its cover in a frame with registration marks, "FIG. 01" (a CSS counter), the title,
 * the summary, and a spec table of role, year and the highlighted metric. The whole figure links to the work's page.
 */
function Figure({ work, sizes }: FigureProps) {
	const { messages, locale } = useRender();
	const metric = work.highlight ? formatMetric(work.highlight, locale) : "";
	const specs = [
		work.role ? { key: "role", label: messages.role, value: work.role } : null,
		work.date ? { key: "year", label: messages.year, value: work.date } : null,
		work.highlight && metric ? { key: "metric", label: work.highlight.label, value: metric } : null,
	].filter((spec) => spec !== null);
	return (
		<li className="rc-fig" data-image={Boolean(work.cover)}>
			<a className="rc-fig__link" href={work.href} aria-labelledby={`${work.anchor}--card-title`}>
				{work.cover && (
					<span className="rc-fig__frame">
						<span className="pf-cover rc-fig__cover">
							<Picture image={work.cover} decorative sizes={sizes} />
						</span>
					</span>
				)}
				<span className="rc-fig__text">
					<h3 className="rc-fig__title" id={`${work.anchor}--card-title`}>
						{work.title}
					</h3>
					{work.summary && <span className="rc-fig__summary">{work.summary}</span>}
					{specs.length > 0 && (
						<span className="rc-fig__specs">
							{specs.map((spec) => (
								<span key={spec.key} className={`rc-spec rc-spec--${spec.key}`}>
									<span className="rc-spec__label">{spec.label}</span>
									<b className="rc-spec__value">{spec.value}</b>
								</span>
							))}
						</span>
					)}
					{work.tags.length > 0 && (
						<span className="rc-fig__tags">
							{work.tags.map((tag) => (
								<span key={tag}>{tag}</span>
							))}
						</span>
					)}
				</span>
			</a>
		</li>
	);
}

type FiguresProps = { works: readonly PortfolioViewWork[] };

/** Works as numbered figures: two to a sheet, a drawing register (list), or three small plates. */
function Figures({ works }: FiguresProps) {
	const { view } = useRender();
	const variant = themeVariant("rancang", "work", view.design.variants.work);
	const sizes =
		variant === "list"
			? "(min-width: 761px) 260px, 100vw"
			: variant === "grid-3"
				? "(min-width: 961px) 340px, (min-width: 761px) 50vw, 100vw"
				: "(min-width: 761px) 520px, 100vw";
	return (
		<ul className="rc-figs" data-variant={variant}>
			{works.map((work) => (
				<Figure key={work.id} work={work} sizes={sizes} />
			))}
		</ul>
	);
}

type StationProps = { entry: PortfolioViewEntry };

/** One resume entry as a station on the career's axis: when (on the axis side), what and where, text and roles. */
function Station({ entry }: StationProps) {
	const where = entry.url ? <a {...linkAttributes(entry.url)}>{entry.subtitle || entry.url}</a> : entry.subtitle;
	return (
		<li className="rc-stn">
			{entry.when && <span className="rc-stn__when">{entry.when}</span>}
			<div className="rc-stn__body">
				<span className="rc-stn__title">{entry.title}</span>
				{where && <span className="rc-stn__org">{where}</span>}
				{entry.description && <Prose html={entry.description} className="rc-stn__text" />}
				{entry.roles.length > 0 && (
					<ul className="rc-stn__roles">
						{entry.roles.map((role) => (
							<li key={role.id} className="rc-role">
								<span className="rc-role__head">
									<span className="rc-stn__title">{role.title}</span>
									{role.when && <span className="rc-role__when">{role.when}</span>}
								</span>
								{role.description && <Prose html={role.description} className="rc-stn__text" />}
							</li>
						))}
					</ul>
				)}
			</div>
		</li>
	);
}

type AxisProps = { entries: readonly PortfolioViewEntry[]; variant: string; ordered: boolean };

/**
 * Experience, education, volunteering and projects: stations along a ruled axis with tick marks (timeline), or a ruled
 * schedule of dates and entries (compact).
 */
function Axis({ entries, variant, ordered }: AxisProps) {
	const Tag = ordered ? "ol" : "ul";
	return (
		<Tag className="rc-axis" data-variant={variant}>
			{entries
				.filter((entry) => entry.title || entry.description)
				.map((entry) => (
					<Station key={entry.id} entry={entry} />
				))}
		</Tag>
	);
}

type SkillsProps = { entries: readonly PortfolioViewEntry[]; variant: string };

/**
 * Skills as a bill of materials: a numbered row per skill, its keywords as the part's spec and their count as the
 * quantity. The chips variant (and skills without keywords) is a parts bin: every keyword once, each on a hang tag.
 */
function Skills({ entries, variant }: SkillsProps) {
	const skills = entries.filter((skill) => skill.title || skill.keywords.length);
	if (variant === "chips" || skills.every((skill) => !skill.keywords.length)) {
		const parts = [...new Set(skills.flatMap((skill) => (skill.keywords.length ? skill.keywords : [skill.title])))];
		return (
			<ul className="pf-tags rc-parts" data-variant="chips">
				{parts.map((part) => (
					<li key={part}>{part}</li>
				))}
			</ul>
		);
	}
	return (
		<ol className="rc-bom" data-variant="groups">
			{skills.map((skill) => (
				<li key={skill.id} className="rc-bom__row">
					{skill.title && <span className="rc-bom__part">{skill.title}</span>}
					{skill.keywords.length > 0 && (
						<ul className="pf-tags rc-bom__spec">
							{skill.keywords.map((keyword) => (
								<li key={keyword}>{keyword}</li>
							))}
						</ul>
					)}
					<span className="rc-bom__qty" aria-hidden="true" dir="ltr">
						{`×${skill.keywords.length || 1}`}
					</span>
				</li>
			))}
		</ol>
	);
}

/** Resume sections drawn along the axis. */
const AXIS_KINDS = new Set(["experience", "education", "volunteer", "projects"]);

const SECTION_STYLE: SectionBodyStyle = {
	theme: "rancang",
	prefix: "rc",
	work: (works) => <Figures works={works} />,
	wrapContact: (body) => <div className="rc-contact">{body}</div>,
};

type RancangSectionBodyProps = { section: PortfolioViewSection };

/** A section's content: the career along the axis, skills as a bill of materials, the rest through the shared body. */
function RancangSectionBody({ section }: RancangSectionBodyProps): ReactNode {
	const { view } = useRender();
	if (isResumeSection(section)) {
		const kind = section.kind === "resume" ? section.type : section.kind;
		const { variants } = view.design;
		if (kind === "skills")
			return <Skills entries={section.entries} variant={themeVariant("rancang", "skills", variants.skills)} />;
		if (AXIS_KINDS.has(kind)) {
			const variant =
				kind === "education"
					? themeVariant("rancang", "education", variants.education)
					: kind === "projects"
						? "compact"
						: themeVariant("rancang", "experience", variants.experience);
			return <Axis entries={section.entries} variant={variant} ordered={kind === "experience"} />;
		}
	}
	return <SectionBody section={section} style={SECTION_STYLE} />;
}

type RancangPageProps = { year: number; creditUrl: string };

/**
 * Rancang, for architects, engineers, product and industrial designers: the career drawn as a blueprint sheet set. The
 * page is drafting paper with a two-level grid inside a sheet frame; the intro is the first sheet with its title
 * block; sections are numbered callouts; works are figures; the career runs along a measured axis; skills are a bill of
 * materials. Dark mode is the blueprint, light mode ink on drafting paper.
 */
export function RancangPage({ year, creditUrl }: RancangPageProps) {
	const { view } = useRender();
	return (
		<PageShell
			theme="rancang"
			navigation={<Navigation className="pf-wrap rc-top" brandClassName="rc-brand" brandMark={<RegistrationMark />} />}
			mainClassName="rc-main"
			year={year}
			creditUrl={creditUrl}
		>
			<Hero year={year} />
			{groupSections(view.sections).map((group) => {
				const first = group[0] as PortfolioViewSection;
				if (group.length > 1 && EXTRA_KINDS.has(first.kind))
					return (
						<div key={first.key} className="rc-extras">
							{group.map((section) => (
								<ExtraSection key={section.key} section={section} className="pf-section pf-extra rc-extra">
									<RancangSectionBody section={section} />
								</ExtraSection>
							))}
						</div>
					);
				return (
					<Section key={first.key} section={first} className={`pf-section rc-section rc-section--${first.kind}`}>
						<RancangSectionBody section={first} />
					</Section>
				);
			})}
		</PageShell>
	);
}
