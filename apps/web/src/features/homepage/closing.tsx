import { t } from "@lingui/core/macro";
import { Container, CtaLink, usePortfolioLanding } from "./ui";

type ClosingProps = {
	/** Signing up from here lands in the portfolio builder. */
	toPortfolio?: boolean;
};

/** The closing call to action: one more invitation on the accent panel. */
export function Closing({ toPortfolio = false }: ClosingProps) {
	const portfolio = usePortfolioLanding();
	return (
		<section aria-labelledby="closing-title" className="pb-20 sm:pb-28">
			<Container>
				<div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-16 text-accent-foreground sm:rounded-[3rem] sm:px-16 sm:py-20">
					<div className="relative max-w-2xl">
						<h2 id="closing-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
							{portfolio
								? t`Your portfolio and resume are a few minutes away.`
								: t`Your next resume is a few minutes away.`}
						</h2>
						<p className="mt-4 text-lg text-pretty text-accent-foreground/80">
							{t`Start from scratch or import the resume you have. The free plan is yours for as long as you need it.`}
						</p>
						<div className="mt-8">
							<CtaLink variant="secondary" toPortfolio={toPortfolio} />
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
