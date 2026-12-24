import type { ReactNode } from "react";
import { buttonVariants, Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { FREE_PORTFOLIO_THEMES, PLANS } from "@rezumi/schema/billing";
import { portfolioThemeLineup } from "@rezumi/schema/portfolio/themes";
import { Icon } from "@rezumi/ui/components/icon";
import { BentoCard } from "@/features/homepage/bento-card";
import { Closing } from "@/features/homepage/closing";
import { getPortfolioQuestion } from "@/features/homepage/faq";
import { LandingFooter } from "@/features/homepage/footer";
import { currencyForLocale } from "@/features/homepage/plans";
import {
	AddressGraphic,
	MiniBrowser,
	PortfolioGuideLink,
	PrivateGraphic,
	ThemeGrid,
	WorkGraphic,
} from "@/features/homepage/portfolio";
import { useFormattedPrice } from "@/features/homepage/pricing";
import { Container, CtaLink, LandingSectionsProvider } from "@/features/homepage/ui";
import { themePicture } from "@/features/portfolio/themes";
import { serializeJsonLd } from "@/libs/seo";
import { renderAsH2, renderAsH3 } from "@/libs/typography";

type Item = { title: string; body: string };

const getSteps = (): Item[] => [
	{
		title: t`Start from what you have`,
		body: t`Use your Rezumi profile or a resume. You can import one from a PDF or LinkedIn. Your name, experience, education and skills fill in and stay up to date.`,
	},
	{
		title: t`Add your work`,
		body: t`Paste a link from Behance, GitHub, Figma, YouTube or any public page, and its title, summary and picture fill in. Or upload pictures and write the story yourself.`,
	},
	{
		title: t`Choose a theme and publish`,
		body: t`Switch themes whenever you like without losing content. Then share one address, or link straight to a single project.`,
	},
];

/** Plain text answers: they are also the structured data's answers, which have to match what the page shows. */
const getQuestions = (): Item[] => {
	const { question, answer } = getPortfolioQuestion();
	return [
		{ title: question, body: answer },
		{
			title: t`Do I need to code or design?`,
			body: t`No. You fill in fields and choose a theme, and the page adapts to phones and computers. You can still change the colors, fonts, corners, menu and order of sections.`,
		},
		{
			title: t`Can I make a portfolio without a resume?`,
			body: t`Yes. Start from your profile, type your name and headline, and add your work. You can switch to a resume later.`,
		},
		{
			title: t`What can I show if I have no work experience?`,
			body: t`Class assignments, a final project, volunteering, competitions, or something you made for practice. For each one, say what the task was, what you did yourself and how it turned out.`,
		},
		{
			title: t`Can I use my own domain?`,
			body: t`Yes, with Plus or Pro AI. Connect a domain you own by adding two DNS records, and Rezumi sets up HTTPS. On the free plan, your address is rezumi.app/your-name.`,
		},
		{
			title: t`Who can see my portfolio?`,
			body: t`Nobody until you publish it. After that, anyone with the link can open it, unless you protect it with a password. You choose whether search engines may list it; a new account's portfolio stays out of them for the first seven days.`,
		},
		{
			title: t`When is another website builder a better fit?`,
			body: t`When you need an online shop, a blog or a page you lay out freely. Rezumi makes one personal portfolio from a theme, with a separate page for each project.`,
		},
	];
};

type SectionProps = { id: string; title: string; intro?: string; children: ReactNode };

function Section({ id, title, intro, children }: SectionProps) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 pt-20 sm:pt-28">
			<Container>
				<Typography type="h2" render={renderAsH2} id={`${id}-title`} className="max-w-3xl text-balance sm:text-4xl">
					{title}
				</Typography>
				{intro && <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
				{children}
			</Container>
		</section>
	);
}

type HasProps = { included: boolean };

function Has({ included }: HasProps) {
	return (
		<span className={included ? "text-success" : "text-muted"}>
			<Icon name={included ? "check" : "x"} size={20} className="align-middle" />
			<span className="sr-only">{included ? t`Included` : t`Not included`}</span>
		</span>
	);
}

/**
 * What the free plan and Plus give a portfolio, as a table: the plans' own limits and prices (@rezumi/schema/billing),
 * in the currency of the page's language. Pro AI has the same portfolio as Plus, so it has no column.
 */
function PlanTable() {
	const { i18n } = useLingui();
	const currency = currencyForLocale(i18n.locale);
	const { free, plus } = PLANS;
	const monthly = useFormattedPrice(plus.prices.month[currency], currency);
	const yearly = useFormattedPrice(plus.prices.year[currency], currency);
	const nothing = useFormattedPrice(0, currency);
	const storage = (bytes: number) => {
		const megabytes = bytes / 1024 ** 2;
		const large = megabytes >= 1024;
		return i18n.number(large ? megabytes / 1024 : megabytes, {
			style: "unit",
			unit: large ? "gigabyte" : "megabyte",
		});
	};
	const both = <Has included />;
	const rows: { label: string; free: ReactNode; plus: ReactNode }[] = [
		{
			label: t`Portfolio themes`,
			free: i18n.number(FREE_PORTFOLIO_THEMES.length),
			plus: i18n.number(portfolioThemeLineup.length),
		},
		{
			label: t`Works`,
			free: i18n.number(free.limits.portfolioWorks),
			plus: i18n.number(plus.limits.portfolioWorks),
		},
		{
			label: t`Pictures and PDFs`,
			free: storage(free.limits.portfolioStorageBytes),
			plus: storage(plus.limits.portfolioStorageBytes),
		},
		{ label: t`Contact form`, free: both, plus: both },
		{ label: t`Password protection`, free: both, plus: both },
		{ label: t`Business card with a QR code`, free: both, plus: both },
		{ label: t`Visitor statistics`, free: both, plus: both },
		{
			label: t`Visitors by country and device`,
			free: <Has included={free.features.detailedPortfolioStats} />,
			plus: <Has included={plus.features.detailedPortfolioStats} />,
		},
		{
			label: t`Your own domain`,
			free: <Has included={free.features.customDomain} />,
			plus: <Has included={plus.features.customDomain} />,
		},
		{
			label: t`Hide the Made with Rezumi badge`,
			free: <Has included={free.features.hidePortfolioCredit} />,
			plus: <Has included={plus.features.hidePortfolioCredit} />,
		},
	];

	return (
		<table className="mt-10 w-full max-w-3xl table-fixed border-collapse text-start">
			<thead>
				<tr className="border-b border-separator align-top">
					<td className="w-1/2" />
					<th scope="col" className="px-3 pb-4 text-start font-normal">
						<span className="block text-lg font-semibold">{t`Free`}</span>
						<span className="mt-1 block font-medium tabular-nums">{nothing}</span>
						<span className="block text-body-sm text-muted">{t`No card needed`}</span>
					</th>
					<th scope="col" className="px-3 pb-4 text-start font-normal">
						<span className="block text-lg font-semibold">Plus</span>
						<span className="mt-1 block font-medium tabular-nums">{monthly}</span>
						<span className="block text-body-sm text-muted">
							{currency === "idr" ? t`for 30 days, or ${yearly} a year` : t`per month, or ${yearly} a year`}
						</span>
					</th>
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr key={row.label} className="border-b border-separator">
						<th scope="row" className="py-3 pe-3 text-start font-medium">
							{row.label}
						</th>
						<td className="px-3 py-3 tabular-nums">{row.free}</td>
						<td className="px-3 py-3 tabular-nums">{row.plus}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}

type PortfolioLandingProps = {
	/** Plans apply to accounts: without them every theme is open, so no plan is named. */
	billingEnabled: boolean;
};

/**
 * The portfolio builder's own page (`/portfolio`), for people who search for a portfolio website and for assistants that
 * need one page to quote: what it is in the first paragraph, how it works, every theme and whom it suits, what is free,
 * and the questions people ask, which also go out as FAQPage structured data. The homepage's portfolio section is the
 * short version. Prerendered in every language (features/homepage/prerender.tsx).
 */
export function PortfolioLandingPage({ billingEnabled }: PortfolioLandingProps) {
	const { i18n } = useLingui();
	const total = i18n.number(portfolioThemeLineup.length);
	const intro = t`Rezumi is a free portfolio website builder for job seekers and freelancers. Your experience, education and skills fill in from your resume; you add the projects behind them and publish at rezumi.app/your-name.`;
	// The address as the sentence beside the picture writes it, which differs by language.
	const address = intro.match(/rezumi\.app\/[a-z-]+/)?.[0] ?? "rezumi.app";
	const questions = getQuestions();
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: questions.map((item) => ({
			"@type": "Question",
			name: item.title,
			acceptedAnswer: { "@type": "Answer", text: item.body },
		})),
	};

	return (
		<LandingSectionsProvider portfolioEnabled>
			<div className="overflow-x-clip bg-background text-foreground">
				<main id="main-content" className="pt-28 wrap-break-word sm:pt-32">
					<Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
						<div>
							<Typography type="h1" className="text-balance sm:text-5xl">
								{t`Make a free portfolio website from your resume`}
							</Typography>
							<p className="mt-5 text-lg text-pretty text-muted">{intro}</p>
							<div className="mt-8 flex flex-wrap gap-3">
								<CtaLink toPortfolio />
								<a href="#themes" className={buttonVariants({ size: "lg", variant: "secondary" })}>
									{t`See the themes`}
								</a>
							</div>
							<p className="mt-4 text-body-sm text-muted">{t`Free plan, no card and no code.`}</p>
						</div>
						<MiniBrowser address={address}>
							<img
								{...themePicture("lugas", i18n.locale)}
								alt={t`${"Lugas"} portfolio theme preview`}
								width={1200}
								height={750}
								sizes="(min-width: 1024px) 512px, 92vw"
								fetchPriority="high"
								decoding="async"
								className="aspect-[1200/750] w-full object-cover"
							/>
						</MiniBrowser>
					</Container>

					<Section id="how" title={t`Three steps to a page you can send`}>
						<ol className="mt-10 grid gap-8 md:grid-cols-3">
							{getSteps().map((step, index) => (
								<li key={step.title} className="border-t border-separator pt-5">
									<span aria-hidden="true" className="font-mono text-sm text-accent tabular-nums">
										{index + 1}
									</span>
									<Typography type="h5" render={renderAsH3} className="mt-2">
										{step.title}
									</Typography>
									<p className="mt-2 text-pretty text-muted">{step.body}</p>
								</li>
							))}
						</ol>
						<div className="mt-8">
							<PortfolioGuideLink />
						</div>
					</Section>

					<Section id="work" title={t`Your projects, and what came of them`}>
						<div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
							<BentoCard
								eyebrow={t`Show the work`}
								title={t`Case studies with results`}
								description={t`Add pictures, video, PDFs and the numbers that changed.`}
								graphic={<WorkGraphic />}
								className="max-lg:rounded-t-[2rem] lg:rounded-s-[2rem]"
							/>
							<BentoCard
								eyebrow={t`Get found`}
								title={t`Visitors and messages`}
								description={t`See how many people visited, and read what they sent through your contact form.`}
								graphic={<AddressGraphic />}
							/>
							<BentoCard
								eyebrow={t`Share it your way`}
								title={t`A page for every project, a password when you need one`}
								description={t`Send a link straight to one case study, or lock the whole portfolio while it isn't for everyone.`}
								graphic={<PrivateGraphic />}
								fade={["bottom"]}
								className="max-lg:rounded-b-[2rem] lg:rounded-e-[2rem]"
							/>
						</div>
					</Section>

					<Section
						id="themes"
						title={t`${total} themes for every field`}
						intro={t`Open any theme to scroll through a whole sample page. Switch themes at any time; your content stays the same.`}
					>
						<ThemeGrid billingEnabled={billingEnabled} showAudience />
					</Section>

					{billingEnabled && (
						<Section id="plans" title={t`What is free, and what Plus adds`}>
							<PlanTable />
						</Section>
					)}

					<Section id="questions" title={t`Questions about the portfolio builder`}>
						<div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
							{questions.map((item) => (
								<div key={item.title} className="grid content-start gap-2 border-t border-separator pt-5">
									<Typography type="h6" render={renderAsH3}>
										{item.title}
									</Typography>
									<p className="text-pretty text-muted">{item.body}</p>
								</div>
							))}
						</div>
					</Section>

					<div className="pt-20 sm:pt-28">
						<Closing toPortfolio />
					</div>
				</main>
				<LandingFooter />
			</div>

			{/* oxlint-disable-next-line react/no-danger -- structured data, serialized so no answer can close the script. */}
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
		</LandingSectionsProvider>
	);
}
