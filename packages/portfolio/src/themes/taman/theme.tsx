import type { SectionBodyStyle } from "../../shared/section-body";
import type { PageProps } from "../illustrated";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../../shared/context";
import { useIntroBackground } from "../../shared/intro";
import { MetricGroup } from "../../shared/metric";
import { Section, Picture } from "../../shared/parts";
import { SectionBody } from "../../shared/section-body";
import { groupSections } from "../../shared/sections";
import { Navigation, PageShell } from "../../shared/shell";
import { Projects, Introduction } from "../illustrated";

const style: SectionBodyStyle = {
	theme: "taman",
	prefix: "art",
	work: (works) => <Projects theme="taman" works={works} />,
};

export function TamanPage(props: PageProps) {
	const { view, messages, themeArtBase } = useRender();
	const variant = themeVariant("taman", "hero", view.design.variants.hero);
	const background = useIntroBackground();
	return (
		<PageShell
			theme="taman"
			{...props}
			navigation={<Navigation className="pf-wrap tm-nav" brandClassName="art-brand" />}
			mainClassName="art-main"
		>
			<section className="tm-hero" data-variant={variant} aria-label={messages.intro} {...background}>
				{background["data-bg"] === "plain" && (
					<img
						className="tm-garden"
						src={themeArtBase + "taman.webp"}
						alt=""
						width="2172"
						height="724"
						fetchPriority="high"
					/>
				)}
				{view.hero.picture && <Picture image={view.hero.picture} className="tm-photo" eager sizes="120px" />}
				<Introduction />
			</section>
			{view.hero.highlights.length > 0 && (
				<MetricGroup metrics={view.hero.highlights} variant="big" className="art-stats" compact />
			)}
			{groupSections(view.sections).map((group) => (
				<div key={group[0]?.key} className={group.length > 1 ? "tm-notes" : "tm-chapter"}>
					{group.map((section) => (
						<Section key={section.key} section={section} className={`pf-section art-section tm-${section.kind}`}>
							{(section.kind === "about" || section.kind === "contact") && (
								<img
									className="tm-bloom"
									src={themeArtBase + "taman-detail.webp"}
									width="720"
									height="1080"
									loading="lazy"
									alt=""
								/>
							)}
							<div className="tm-body">
								<SectionBody style={style} section={section} />
							</div>
						</Section>
					))}
				</div>
			))}
		</PageShell>
	);
}
