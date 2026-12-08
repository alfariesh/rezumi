import type { Locale } from "@rezumi/utils/locale";

export type Testimonial = {
	name: string;
	role: string;
	/** In the words the person wrote, not translated. */
	quote: string;
	/** The language the quote is in: the hero shows one on that language's page. */
	locale: Locale;
	/** The person agreed to be quoted here by name. Without that, the quote can't be listed. */
	consent: true;
};

/**
 * Real quotes only: invented ones are unlawful in the US and the EU (multibahasa-seo plan, K5). While the list is empty
 * the page has no testimonials section, no link to it and no quote in the hero; adding one brings them back.
 */
export const testimonials: readonly Testimonial[] = [];
