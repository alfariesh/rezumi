import type { Locale } from "@rezumi/utils/locale";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import { LEGAL_URLS } from "@rezumi/schema/billing";
import { BrandIcon } from "@rezumi/ui/components/brand-icon";
import { hreflangFor, localizedPath } from "@rezumi/utils/locale";
import { Container, usePortfolioLanding } from "./ui";
import { nativeLocaleName, sortedLocales } from "@/features/locale/locale-options";
import { blogUrl } from "@/libs/links";

type FooterLink =
	| { label: string; href: string }
	| { label: string; to: "/ats-checker" | "/portfolio" | "/resume-templates" }
	// A section of the homepage, from any page that has this footer.
	| { label: string; to: "/"; hash: string };

const getColumns = (locale: string, portfolio: boolean): { id: string; title: string; links: FooterLink[] }[] => [
	{
		id: "product",
		title: t`Product`,
		links: [
			{ label: t`Features`, to: "/", hash: "features" },
			...(portfolio ? [{ label: t`Portfolio`, to: "/portfolio" } as const] : []),
			{ label: t`Templates`, to: "/resume-templates" },
			{ label: t`ATS checker`, to: "/ats-checker" },
			{ label: t`Pricing`, to: "/", hash: "pricing" },
		],
	},
	{
		id: "help",
		title: t`Help`,
		links: [
			{ label: t`Guides`, href: "/docs" },
			{ label: t`Blog`, href: blogUrl(locale) },
			{ label: t`Contact`, href: LEGAL_URLS.contact },
		],
	},
	{
		id: "legal",
		title: t`Legal`,
		links: [
			{ label: t`Privacy policy`, href: LEGAL_URLS.privacy },
			{ label: t`Terms of service`, href: LEGAL_URLS.terms },
			{ label: t`Refund policy`, href: LEGAL_URLS.refund },
			{ label: t`Licenses`, href: LEGAL_URLS.license },
		],
	},
];

const linkClass = "text-muted transition-colors hover:text-foreground";

// Read once at module load, so rendering stays pure.
const year = new Date().getFullYear();

type FooterLinkItemProps = { link: FooterLink };

// Links to the marketing pages get the page language's prefix from the router (libs/locale.ts → `localeRewrite`), so
// each language's pages link to each other for crawlers.
function FooterLinkItem({ link }: FooterLinkItemProps) {
	if ("to" in link) {
		return (
			<Link to={link.to} {...("hash" in link ? { hash: link.hash } : {})} className={linkClass}>
				{link.label}
			</Link>
		);
	}
	return (
		<a href={link.href} className={linkClass}>
			{link.label}
		</a>
	);
}

/**
 * The home page in every language, as plain links: the language menu is a script, so without these a crawler reaches
 * the other languages only through the sitemap and hreflang tags. Folded by default to keep the footer short, and not
 * laid out until opened: some browsers measure a folded list, which downloads a font file for each of its scripts.
 */
function FooterLanguages() {
	const { i18n } = useLingui();
	return (
		<details className="group">
			<summary className="cursor-(--cursor-interactive) list-none hover:text-foreground">
				{t`Language`}: {nativeLocaleName(i18n.locale as Locale)}
			</summary>
			<ul className="mt-3 hidden flex-wrap gap-x-4 gap-y-2 group-open:flex">
				{sortedLocales().map((locale) => (
					<li key={locale}>
						<a
							href={localizedPath("/", locale)}
							hrefLang={hreflangFor(locale)}
							lang={locale}
							aria-current={locale === i18n.locale ? "page" : undefined}
							className={linkClass}
						>
							{nativeLocaleName(locale)}
						</a>
					</li>
				))}
			</ul>
		</details>
	);
}

/** The footer: the brand and its promise, the links, the languages, and the build. */
export function LandingFooter() {
	const { i18n } = useLingui();
	const portfolio = usePortfolioLanding();
	return (
		<footer className="border-t border-separator">
			<Container className="grid gap-12 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<div className="flex flex-col items-start gap-4">
					<span className="flex items-center gap-2.5">
						<BrandIcon variant="icon" className="size-8" alt="" />
						<span className="text-lg font-semibold tracking-tight">Rezumi</span>
					</span>
					<p className="max-w-xs text-sm text-pretty text-muted">
						{t`The resume builder that stays with you until the offer.`}
					</p>
				</div>

				<div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
					{getColumns(i18n.locale, portfolio).map((column) => (
						<nav key={column.id} aria-labelledby={`footer-${column.id}`} className="flex flex-col gap-3 text-sm">
							<h2 id={`footer-${column.id}`} className="font-semibold">
								{column.title}
							</h2>
							<ul className="flex flex-col gap-2.5">
								{column.links.map((link) => (
									<li key={link.label}>
										<FooterLinkItem link={link} />
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>
			</Container>

			<Container className="border-t border-separator py-6 text-xs text-muted">
				<FooterLanguages />
			</Container>

			<Container className="flex flex-wrap items-center justify-between gap-2 border-t border-separator py-6 text-xs text-muted">
				<p>© {year} Rezumi</p>
				<p className="font-mono">v{__APP_VERSION__}</p>
			</Container>
		</footer>
	);
}
