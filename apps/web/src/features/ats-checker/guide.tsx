import { Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useId } from "react";
import { ColumnReadings } from "@/features/templates/reading";
import { serializeJsonLd } from "@/libs/seo";
import { renderAsH2, renderAsH3 } from "@/libs/typography";

type Item = { title: string; body: string };

/** What most often stops software reading a resume, each matching checks the engine runs (packages/resume/src/ats-pdf). */
const getProblems = (): Item[] => [
	{
		title: t`A scan or a picture of text`,
		body: t`If the page is an image, there is no text to extract. Export from the original document instead of scanning it or taking a screenshot.`,
	},
	{
		title: t`Columns and sidebars`,
		body: t`Text is often extracted in the order it was stored, not the order it reads, so two columns can come out interleaved. Keep your work history in a single column; a side column suits short lists.`,
	},
	{
		title: t`Tables and text boxes`,
		body: t`Cells and boxes are read in storage order, which can separate a role from its dates. Use plain paragraphs and bullet lists instead.`,
	},
	{
		title: t`Details in the header or footer`,
		body: t`Some systems discard the page margins. Put your name, email address and phone number in the body of the first page.`,
	},
	{
		title: t`Unusual section headings`,
		body: t`Software looks for headings such as Experience, Education and Skills. A creative heading can leave a whole section unrecognized.`,
	},
	{
		title: t`Dates in mixed formats`,
		body: t`Your timeline is rebuilt from your dates. Write them one way throughout, such as "01/2020 - 03/2022", and use "Present" for your current role.`,
	},
	{
		title: t`Icon fonts and decorative characters`,
		body: t`Icons, ligatures and unusual bullet symbols can turn into stray or missing characters. Write contact details as plain text and use your editor's normal bullets.`,
	},
	{
		title: t`Hidden keywords`,
		body: t`White or invisible text is read by the software and seen by recruiters as an attempt to game the search. The checker flags it.`,
	},
];

const getSteps = () => [
	t`Check the exact PDF you plan to send, exported from your resume editor.`,
	t`Read the extracted text: everything should be there, in the order you wrote it.`,
	t`Fix the issues at the top of the list first, then export again and check the new file.`,
	t`Paste the job posting to see which of its terms your resume already uses. Add a missing term only where it truly describes your experience.`,
];

/** Plain text answers: they are also the structured data's answers, which have to match what the page shows. */
const getQuestions = (): Item[] => [
	{
		title: t`Is the ATS checker free?`,
		body: t`Yes. It's free, needs no account and checks as many files as you like.`,
	},
	{
		title: t`Is my resume uploaded anywhere?`,
		body: t`No. The PDF is read in your browser with the PDF.js library, and the file never leaves your device. A job posting you paste is compared in your browser too.`,
	},
	{
		title: t`What does the score mean?`,
		body: t`The score, from 0 to 100, measures how reliably software can read your resume: 80 and above reads cleanly, 50 to 79 is mostly readable, and below 50 is hard for software to read. It doesn't predict whether you'll be shortlisted.`,
	},
	{
		title: t`Which applicant tracking systems does it imitate?`,
		body: t`None in particular. Workday, Greenhouse, Lever, Taleo and other systems each read files their own way, so the checker reads your PDF the way PDF software does and looks for the problems that commonly break parsing in all of them.`,
	},
	{
		title: t`Is PDF or Word better for applicant tracking systems?`,
		body: t`Most systems read a text-based PDF well, and a PDF keeps your layout. Some older systems and application forms ask for Word; when a posting names a format, use it.`,
	},
	{
		title: t`Can it check a Word file?`,
		body: t`It checks PDFs. Save a Word resume as a PDF to check it, then send whichever format the job posting asks for.`,
	},
	{
		title: t`Does it work for resumes in other languages?`,
		body: t`Yes. The checks for readability, layout and contact details work in any language, and dates written with numbers, such as 03/2022, are read in every language. The section heading checks only run on resumes written in English.`,
	},
	{
		title: t`How do I fix the problems it finds?`,
		body: t`Each issue comes with a fix to make in the program you wrote your resume in. You can also import the file into a free Rezumi account, where the same checks run as you edit.`,
	},
];

/**
 * The reading under the checker: how applicant tracking systems read a resume, what usually goes wrong, how to use the
 * result, and the questions people ask. It is prerendered with the page in every language, so search engines and
 * assistants can read and quote it; the questions also go out as FAQPage structured data.
 */
export function AtsCheckerGuide() {
	const id = useId();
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
		<div className="mx-auto grid w-full max-w-[640px] gap-14 px-4 pb-16">
			<section aria-labelledby={`${id}-how`} className="grid gap-3">
				<Typography type="h3" render={renderAsH2} id={`${id}-how`}>
					{t`How applicant tracking systems read a resume`}
				</Typography>
				<p className="text-pretty text-muted">
					{t`When you apply online, the employer's applicant tracking system (ATS) stores your file, converts it to plain text and sorts that text into fields: name, contact details, job titles, employers, dates, education and skills. Recruiters then search and filter those fields.`}
				</p>
				<p className="text-pretty text-muted">
					{t`Anything the conversion drops or scrambles can't be found, however well it's written. Most problems come from how the file was made, not from the words in it, which is why the checker reads the text out of your PDF exactly as it is stored.`}
				</p>
			</section>

			<section aria-labelledby={`${id}-problems`} className="grid gap-5">
				<Typography type="h3" render={renderAsH2} id={`${id}-problems`}>
					{t`Common reasons a resume reads badly`}
				</Typography>
				<div className="grid gap-5 sm:grid-cols-2">
					{getProblems().map((item) => (
						<div key={item.title} className="grid content-start gap-1">
							<Typography type="h6" render={renderAsH3}>
								{item.title}
							</Typography>
							<p className="text-body-sm text-pretty text-muted">{item.body}</p>
						</div>
					))}
				</div>
			</section>

			<section aria-labelledby={`${id}-columns`} className="grid gap-5">
				<Typography type="h3" render={renderAsH2} id={`${id}-columns`}>
					{t`One column or two?`}
				</Typography>
				<ColumnReadings />
			</section>

			<section aria-labelledby={`${id}-steps`} className="grid gap-3">
				<Typography type="h3" render={renderAsH2} id={`${id}-steps`}>
					{t`How to use your result`}
				</Typography>
				<ol className="grid list-decimal gap-2 ps-5 text-pretty text-muted marker:text-foreground">
					{getSteps().map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
			</section>

			<section aria-labelledby={`${id}-faq`} className="grid gap-5">
				<Typography type="h3" render={renderAsH2} id={`${id}-faq`}>
					{t`Questions about the ATS checker`}
				</Typography>
				<div className="grid gap-5">
					{questions.map((item) => (
						<div key={item.title} className="grid gap-1 border-t border-separator pt-5">
							<Typography type="h6" render={renderAsH3}>
								{item.title}
							</Typography>
							<p className="text-pretty text-muted">{item.body}</p>
						</div>
					))}
				</div>
			</section>

			{/* oxlint-disable-next-line react/no-danger -- structured data, serialized so no answer can close the script. */}
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
		</div>
	);
}
