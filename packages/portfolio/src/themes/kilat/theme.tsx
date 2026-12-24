import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewSection, PortfolioViewWork } from "../../view";
import type { PageProps } from "../illustrated";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { useIntroBackground } from "../../shared/intro";
import { MetricGroup, WorkMetric } from "../../shared/metric";
import { Picture, Section } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";
import { Introduction, Scenery } from "../illustrated";

type PanelsProps = { works: readonly PortfolioViewWork[] };

/**
 * The works as the panels of a comic page: two to a row with a slanted gutter between them, or one wide frame each
 * (`list`). A work without a cover gets speed lines in the accent instead.
 */
function Panels({ works }: PanelsProps) {
	const { view } = useRender();
	const variant = themeVariant("kilat", "work", view.design.variants.work);
	return (
		<ol className="kl-panels" data-variant={variant}>
			{works.map((work) => (
				<li key={work.id}>
					<a className="kl-panel" href={work.href} aria-labelledby={work.anchor + "--card-title"}>
						<div className="kl-panel__art">
							{work.cover ? (
								<Picture
									image={work.cover}
									decorative
									sizes={variant === "list" ? "(min-width: 1240px) 1200px, 100vw" : "(min-width: 760px) 700px, 100vw"}
								/>
							) : (
								<span className="kl-lines" aria-hidden="true" />
							)}
						</div>
						<div className="kl-panel__text">
							{(work.role || work.date) && (
								<p className="kl-panel__meta">{[work.role, work.date].filter(Boolean).join(" · ")}</p>
							)}
							<h3 id={work.anchor + "--card-title"}>{work.title}</h3>
							{work.summary && <p className="kl-panel__summary">{work.summary}</p>}
							{work.highlight && <WorkMetric metric={work.highlight} />}
						</div>
					</a>
				</li>
			))}
		</ol>
	);
}

const style: SectionBodyStyle = {
	theme: "kilat",
	prefix: "art",
	work: (works) => <Panels works={works} />,
};

function Backdrop({ kind }: { kind: PortfolioViewSection["kind"] }) {
	if (kind === "testimonials") return <span className="kl-lines" aria-hidden="true" />;
	if (kind === "contact")
		return <Scenery className="kl-alley" light="kilat-alley.webp" dark="kilat-alley.webp" width={2100} height={900} />;
	return null;
}

export function KilatPage(props: PageProps) {
	const { view, messages, page } = useRender();
	const variant = themeVariant("kilat", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	const painted = background["data-bg"] === "plain";
	const { pair } = view.design.fonts;
	return (
		<PageShell
			theme="kilat"
			{...props}
			{...(pair ? { attributes: { "data-font-pair": pair } } : {})}
			navigation={
				<Navigation
					className={`pf-wrap kl-nav${painted && page.kind === "home" ? " kl-nav--night" : ""}`}
					brandClassName="kl-brand"
				/>
			}
			mainClassName="art-main"
		>
			<section className="kl-hero" data-variant={variant} aria-label={messages.intro} {...background}>
				{painted && (
					<div className="kl-scene" aria-hidden="true">
						<Scenery className="kl-city" light="kilat-dawn.webp" dark="kilat.webp" width={2400} height={1350} eager />
						<span className="kl-glow" />
						<span className="kl-rain" />
					</div>
				)}
				<Introduction />
				{view.hero.picture && (
					<div className="kl-shard">
						<Picture image={view.hero.picture} eager sizes="(min-width: 860px) 360px, 60vw" />
					</div>
				)}
			</section>
			{view.hero.highlights.length > 0 && (
				<MetricGroup metrics={view.hero.highlights} variant="big" className="art-stats" compact />
			)}
			{groupSections(view.sections).map((group) => (
				<div key={group[0]?.key} className={group.length > 1 ? "kl-notes" : "kl-chapter"}>
					{group.map((section) => (
						<Section key={section.key} section={section} className={`pf-section art-section kl-${section.kind}`}>
							<Backdrop kind={section.kind} />
							<div className="kl-body">
								<SectionBody style={style} section={section} />
							</div>
						</Section>
					))}
				</div>
			))}
		</PageShell>
	);
}
