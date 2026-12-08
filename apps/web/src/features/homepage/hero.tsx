import type { Testimonial } from "./testimonial-list";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { cn } from "@rezumi/utils/style";
import { HeroResume } from "./resume";
import { RotatingText } from "./rotating-text";
import { testimonials } from "./testimonial-list";
import { Totals } from "./totals";
import { CtaLink } from "./ui";

type HeroTestimonialProps = { testimonial: Testimonial };

/** Someone's words in the page's language, over the headline. The hero has none until there is a real one. */
function HeroTestimonial({ testimonial }: HeroTestimonialProps) {
	return (
		<figure className="relative mx-auto max-w-md text-center lg:mx-0 lg:text-start">
			<blockquote lang={testimonial.locale}>
				<p className="text-xl font-medium text-pretty">“{testimonial.quote}”</p>
			</blockquote>
			<figcaption className="mt-2 text-sm text-muted">
				<strong className="font-semibold text-accent">{testimonial.name}</strong>, {testimonial.role}
			</figcaption>
		</figure>
	);
}

/**
 * 00 Hero. The accent panel runs off the start edge of the page with the resume standing on it; beside it, the
 * headline and the call to action, under a short quote once there is a real one in the page's language. Once portfolios are open, the website shows first and turns into its resume and back. The initial content paints from prerendered HTML; the headline rotates after hydration.
 */
type HeroProps = { portfolioEnabled?: boolean };

export function Hero({ portfolioEnabled = false }: HeroProps) {
	const { i18n } = useLingui();
	const testimonial = testimonials.find((item) => item.locale === i18n.locale);

	return (
		<section aria-labelledby="hero-title" className="overflow-hidden bg-surface-secondary lg:bg-transparent lg:px-5">
			<div className="mx-auto grid max-w-6xl grid-cols-1 grid-rows-[auto_1fr] gap-y-16 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-y-20 lg:px-3 lg:pt-20 lg:pb-36 xl:py-32">
				<div className="relative flex items-end lg:col-span-5 lg:row-span-2">
					<div className="absolute start-0 end-1/2 -top-20 -bottom-12 z-10 rounded-ee-[4rem] bg-accent md:bottom-8 lg:-inset-y-32 lg:-start-[100vw] lg:end-full lg:-me-40" />
					<div className="relative z-10 mx-auto w-full px-6 pt-8 sm:w-auto sm:px-0 sm:pt-0 lg:w-full">
						<HeroResume portfolioEnabled={portfolioEnabled} />
					</div>
				</div>

				{testimonial && (
					<div className="relative px-4 sm:px-6 lg:col-span-7 lg:ps-16 lg:pe-0 lg:pb-14 xl:ps-20">
						<div className="hidden lg:absolute lg:-start-[100vw] lg:-end-[100vw] lg:-top-32 lg:bottom-0 lg:block lg:bg-surface-secondary" />
						<HeroTestimonial testimonial={testimonial} />
					</div>
				)}

				<div
					className={cn(
						"bg-background pt-16 pb-16 lg:col-span-7 lg:bg-transparent lg:ps-16 lg:pt-0 lg:pb-0 xl:ps-20",
						!testimonial && "lg:row-span-2 lg:self-center",
					)}
				>
					<div className="mx-auto px-4 sm:px-6 md:max-w-2xl md:px-4 lg:px-0">
						<h1
							id="hero-title"
							className="text-[clamp(2rem,10vw,3rem)] leading-tight font-bold tracking-tight sm:text-4xl xl:text-5xl"
						>
							<span className="sr-only">{t`Make your experience, education, skills, and achievements stand out.`}</span>
							<span aria-hidden="true" dir="auto" className="sm:whitespace-nowrap">
								<Trans>
									Make your
									<br />
									<RotatingText texts={[t`experience`, t`education`, t`skills`, t`achievements`]} />
									<br className="sm:hidden" /> stand out.
								</Trans>
							</span>
						</h1>
						<p className="mt-4 text-xl text-pretty text-muted sm:text-2xl">
							{portfolioEnabled
								? t`Publish a portfolio website, build an ATS-friendly resume from the same details, and track every application in one place.`
								: t`Build an ATS-friendly resume, tailor it to each role, and track every application in one place.`}
						</p>
						<div className="mt-8">
							<CtaLink />
						</div>
						<p className="mt-4 text-sm text-muted">{t`Free plan, no card needed. PDF downloads without a watermark.`}</p>
						<Totals />
					</div>
				</div>
			</div>
		</section>
	);
}
