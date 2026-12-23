import type { PortfolioViewWork } from "../view";
import { themeVariant } from "@rezumi/schema/portfolio/themes";
import { useRender } from "../shared/context";
import { HeroHeadline, HeroName } from "../shared/hero-text";
import { introLocation, IntroChips, OpenToWork } from "../shared/intro";
import { WorkMetric } from "../shared/metric";
import { Buttons, Picture } from "../shared/parts";

export type PageProps = { year: number; creditUrl: string };
type Theme = "irama" | "taman";

export function Introduction() {
	const { view } = useRender();
	const { hero } = view;
	return (
		<div className="art-copy">
			<HeroName className="art-name" />
			<HeroHeadline className="art-role" />
			{hero.greeting && <p className="art-greeting">{hero.greeting}</p>}
			<IntroChips location={introLocation(view)} availability={hero.availability} />
			<OpenToWork />
			<Buttons links={hero.buttons} />
		</div>
	);
}

type ProjectsProps = { theme: Theme; works: readonly PortfolioViewWork[] };
export function Projects({ theme, works }: ProjectsProps) {
	const { view } = useRender();
	const variant = themeVariant(theme, "work", view.design.variants.work);
	return (
		<ol className="art-projects" data-variant={variant}>
			{works.map((work, index) => (
				<li key={work.id}>
					<a href={work.href} aria-labelledby={work.anchor + "--card-title"}>
						{theme === "irama" && (
							<span className="ir-track" aria-hidden="true">
								{String(index + 1).padStart(2, "0")}
							</span>
						)}
						{work.cover && (
							<span className="pf-cover art-cover">
								<Picture
									image={work.cover}
									decorative
									sizes={variant === "list" ? "140px" : "(min-width: 720px) 560px, 100vw"}
								/>
							</span>
						)}
						<div className="art-info">
							<h3 id={work.anchor + "--card-title"}>{work.title}</h3>
							{(work.role || work.date) && <span>{[work.role, work.date].filter(Boolean).join(" · ")}</span>}
							{work.summary && <p>{work.summary}</p>}
							{work.highlight && <WorkMetric metric={work.highlight} />}
						</div>
						{theme === "irama" && (
							<span aria-hidden="true" className="ir-arrow">
								↗
							</span>
						)}
					</a>
				</li>
			))}
		</ol>
	);
}
