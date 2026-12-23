import type { SectionBodyStyle } from "../../shared/section-body";
import type { PageProps } from "../illustrated";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { useIntroBackground } from "../../shared/intro";
import { MetricGroup } from "../../shared/metric";
import { Section, Picture } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { Navigation, PageShell } from "../../shared/shell";
import { Projects, Introduction } from "../illustrated";

const style: SectionBodyStyle = {
	theme: "irama",
	prefix: "art",
	work: (works) => <Projects theme="irama" works={works} />,
};

export function IramaPage(props: PageProps) {
	const { view, messages, themeArtBase } = useRender();
	const variant = themeVariant("irama", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	return (
		<PageShell
			theme="irama"
			{...props}
			navigation={<Navigation className="pf-wrap ir-nav" brandClassName="art-brand" />}
			mainClassName="art-main"
		>
			<section className="ir-hero" data-variant={variant} aria-label={messages.intro} {...background}>
				<div className="ir-deck">
					<img src={themeArtBase + "irama.webp"} alt="" width="1254" height="1254" fetchPriority="high" />
					{view.hero.picture && <Picture image={view.hero.picture} className="ir-label" eager sizes="160px" />}
				</div>
				<Introduction />
			</section>
			{view.hero.highlights.length > 0 && (
				<MetricGroup metrics={view.hero.highlights} variant="big" className="art-stats" compact />
			)}
			{view.sections.map((section, index) => (
				<Section key={section.key} section={section} className={`pf-section art-section ir-band ir-${section.kind}`}>
					<div className="ir-index" aria-hidden="true">
						<span>{String(index + 1).padStart(2, "0")}</span>
						<i />
					</div>
					{section.kind === "about" && (
						<img
							src={themeArtBase + "irama-detail.webp"}
							className="ir-tape"
							alt=""
							loading="lazy"
							width="720"
							height="480"
						/>
					)}
					<div className="ir-body">
						<SectionBody style={style} section={section} />
					</div>
				</Section>
			))}
		</PageShell>
	);
}
