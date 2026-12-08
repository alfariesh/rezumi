import { Avatar, Card } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { testimonials } from "./testimonial-list";
import { Container, SectionHeading, SectionTitle } from "./ui";

const initials = (name: string) =>
	name
		.split(" ")
		.map((word) => word[0])
		.join("")
		.slice(0, 2);

/** Testimonials: what people say, in three columns that flow like a wall of notes. Shown once there are real ones. */
export function Testimonials() {
	if (testimonials.length === 0) return null;

	return (
		<section
			id="testimonials"
			aria-labelledby="testimonials-title"
			className="scroll-mt-[calc(var(--landing-nav-height,5rem)+1rem)] bg-surface-secondary py-20 sm:py-28"
		>
			<Container>
				<SectionHeading section="testimonials" id="testimonials-title" />
				<SectionTitle>{t`People reaching the interview with Rezumi.`}</SectionTitle>

				<ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
					{testimonials.map((item) => (
						<li key={item.name} className="mb-4 break-inside-avoid">
							<Card className="p-6">
								<figure className="flex flex-col gap-4">
									<blockquote lang={item.locale} className="text-base text-pretty">
										<p>“{item.quote}”</p>
									</blockquote>
									<figcaption className="flex items-center gap-3">
										<Avatar size="sm" color="accent" variant="soft">
											<Avatar.Fallback>{initials(item.name)}</Avatar.Fallback>
										</Avatar>
										<span className="flex flex-col">
											<span className="text-sm font-semibold">{item.name}</span>
											<span className="text-xs text-muted">{item.role}</span>
										</span>
									</figcaption>
								</figure>
							</Card>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
