import type { SampleReading } from "@rezumi/resume/template-sample";
import { Typography } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import readings from "./examples/readings.json";

/** "4 of 9", in the page's language. */
function useWholeOf() {
	const { i18n } = useLingui();
	return ({ sentences, whole }: SampleReading) => {
		const passed = i18n.number(whole);
		const total = i18n.number(sentences);
		return t`${passed} of ${total}`;
	};
}

type SampleReadingNoteProps = { reading: SampleReading };

/** What came out of this template's sample PDF: a real result, whatever it says about the template. */
export function SampleReadingNote(props: SampleReadingNoteProps) {
	const { reading } = props;
	const whole = useWholeOf()(reading);
	return (
		<section aria-labelledby="ats-reading" className="my-10 border-y border-separator py-6">
			<Typography type="h2" id="ats-reading" className="text-3xl">{t`How hiring software reads it`}</Typography>
			{reading.whole === reading.sentences ? (
				<p className="mt-3 max-w-3xl text-body text-muted">
					{t`We tested this sample PDF. Every sentence comes out whole, even when software reads straight across the page.`}
				</p>
			) : (
				<>
					<p className="mt-3 max-w-3xl text-body text-muted">
						{t`We tested this sample PDF. Every sentence comes out whole when software follows the file’s own order, but the two columns mix when it reads straight across the page. For online applications, a one-column template is the safer choice.`}
					</p>
					<p className="mt-3 text-body tabular-nums">{t`Sentences that stay whole when read straight across: ${whole}`}</p>
				</>
			)}
			<Link to="/ats-checker" className="mt-3 inline-block text-link underline underline-offset-4">
				{t`Check your resume’s ATS readability`}
			</Link>
			<p className="mt-2 text-body-sm text-muted">{t`Readability does not guarantee an interview or a particular ATS result.`}</p>
		</section>
	);
}

/**
 * One column against two, measured over every sample PDF (`templates:examples` in the tooling writes the counts).
 * Labels and numbers rather than a sentence, so no language has to inflect them.
 */
export function ColumnReadings() {
	const wholeOf = useWholeOf();
	return (
		<div className="grid gap-3">
			<p className="text-pretty text-muted">{t`We read the sample PDF of every Rezumi template straight across the page, as our ATS checker does, in each language that has its own samples. This is how many sentences stayed whole.`}</p>
			<dl className="grid gap-3 sm:grid-cols-2">
				<div className="border-t border-separator pt-3">
					<dt className="text-sm text-muted">{t`One column`}</dt>
					<dd className="mt-1 text-2xl font-semibold tabular-nums">{wholeOf(readings.oneColumn)}</dd>
				</div>
				<div className="border-t border-separator pt-3">
					<dt className="text-sm text-muted">{t`Two columns`}</dt>
					<dd className="mt-1 text-2xl font-semibold tabular-nums">{wholeOf(readings.twoColumn)}</dd>
				</div>
			</dl>
		</div>
	);
}
