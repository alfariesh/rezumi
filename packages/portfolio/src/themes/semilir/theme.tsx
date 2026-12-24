import type { SectionBodyStyle } from "../../shared/section-body";
import type { PortfolioViewSection } from "../../view";
import type { PageProps } from "../illustrated";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { useIntroBackground } from "../../shared/intro";
import { MetricGroup } from "../../shared/metric";
import { Picture, Section, vars } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";
import { Introduction, Projects, Scenery } from "../illustrated";

const style: SectionBodyStyle = {
	theme: "semilir",
	prefix: "art",
	work: (works) => <Projects theme="semilir" works={works} />,
};

/** What the breeze carries across the intro: seeds and petals by day, fireflies by night. */
const DRIFT = Array.from({ length: 9 }, (_, index) => index);

function Drift() {
	return (
		<div className="sm-drift" aria-hidden="true">
			{DRIFT.map((index) => (
				<i key={index} style={vars({ "--i": index })} />
			))}
		</div>
	);
}

/** The painting behind the sections that sit in the open air: the hero's sky, then the end of the day. */
function Backdrop({ kind }: { kind: PortfolioViewSection["kind"] }) {
	if (kind === "testimonials")
		return <Scenery className="sm-sky" light="semilir.webp" dark="semilir-night.webp" width={2400} height={1350} />;
	if (kind === "contact")
		return <Scenery className="sm-dusk" light="semilir-dusk.webp" dark="semilir-dusk.webp" width={2100} height={900} />;
	if (kind === "about")
		return (
			<Scenery className="sm-grass" light="semilir-grass.webp" dark="semilir-grass.webp" width={1400} height={594} />
		);
	return null;
}

export function SemilirPage(props: PageProps) {
	const { view, messages, page } = useRender();
	const variant = themeVariant("semilir", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	const painted = background["data-bg"] === "plain";
	return (
		<PageShell
			theme="semilir"
			{...props}
			navigation={
				<Navigation
					className={`pf-wrap sm-nav${painted && page.kind === "home" ? " sm-nav--sky" : ""}`}
					brandClassName="art-brand"
				/>
			}
			mainClassName="art-main"
		>
			<section className="sm-hero" data-variant={variant} aria-label={messages.intro} {...background}>
				{painted && (
					<>
						<Scenery
							className="sm-scene"
							light="semilir.webp"
							dark="semilir-night.webp"
							width={2400}
							height={1350}
							eager
						/>
						<Drift />
					</>
				)}
				{view.hero.picture && (
					<div className="sm-cel">
						<Picture image={view.hero.picture} eager sizes="(min-width: 860px) 300px, 150px" />
					</div>
				)}
				<Introduction />
			</section>
			{view.hero.highlights.length > 0 && (
				<MetricGroup metrics={view.hero.highlights} variant="big" className="art-stats" compact />
			)}
			{groupSections(view.sections).map((group) => (
				<div key={group[0]?.key} className={group.length > 1 ? "sm-notes" : "sm-chapter"}>
					{group.map((section) => (
						<Section key={section.key} section={section} className={`pf-section art-section sm-${section.kind}`}>
							<Backdrop kind={section.kind} />
							<div className="sm-body">
								<SectionBody style={style} section={section} />
							</div>
						</Section>
					))}
				</div>
			))}
		</PageShell>
	);
}
