import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { type Glossary, loadGlossary } from "./glossary";
import { type CatalogMessage, readMessages, webLocalesDirectory, writeTranslations } from "./po";
import { validateTranslation } from "./validate";

/**
 * Fills a catalog's empty translations with an AI model (multibahasa-seo plan, 02-teknis.md §5). Every translation is
 * checked (placeholders, ICU plurals, untranslated English, length, writing system) before it's written; one that
 * fails is retried once with the problems named, then left empty and reported. Written ids are listed in
 * `ai-translated/<locale>.json` until a person reviews them.
 */

type ChatRequest = { model: string; system: string; user: string };
type ChatResponse = { content: string; inputTokens: number; outputTokens: number };
/** One chat completion. Tests pass a fake; the CLI an OpenAI-compatible HTTP client. */
export type ChatClient = (request: ChatRequest) => Promise<ChatResponse>;

export type TranslateOptions = {
	locale: string;
	model: string;
	client: ChatClient;
	directory?: string;
	reviewDirectory?: string;
	batchSize?: number;
	concurrency?: number;
	/** Translate at most this many messages (a trial run). */
	limit?: number;
	/** Translate every message again, not only empty ones (en-GB from the US source). */
	redo?: boolean;
	dryRun?: boolean;
	log?: (line: string) => void;
};

type FailedMessage = { id: string; source: string; translation: string; problems: string[] };

export type TranslateResult = {
	locale: string;
	pending: number;
	written: number;
	failed: FailedMessage[];
	inputTokens: number;
	outputTokens: number;
	requests: number;
	/** Dry run only: a rough token estimate for the whole run. */
	estimate?: { inputTokens: number; outputTokens: number; requests: number };
	samples: { source: string; translation: string }[];
};

export const reviewListDirectory = fileURLToPath(new URL("./ai-translated/", import.meta.url));

/**
 * Where the public pages' words come from; translated first, so a run cut short still covers them. Keep in step with
 * apps/web/src/libs/locale-coverage.test.ts.
 */
const publicSources = [
	"src/features/homepage/",
	"src/features/portfolio-landing/",
	"src/features/portfolio/themes.ts",
	"src/features/templates/",
	"src/features/ats-checker/",
	"src/features/auth/",
	"src/features/onboarding/",
	"src/features/locale/",
	"src/features/locale-suggest/",
	"src/routes/_home/",
	"src/routes/auth/",
	"src/routes/onboarding",
	"src/libs/seo.ts",
];

export const isPublicMessage = (message: CatalogMessage) =>
	message.origins.some((origin) => publicSources.some((source) => origin.startsWith(source)));

/** Terms whose existing translation steers the rest: the catalog's own word for "Resume" beats any guess. */
const anchorTerms = [
	"Resume",
	"Resumes",
	"Cover letter",
	"Cover letters",
	"Job posting",
	"Application",
	"Applications",
	"Template",
	"Templates",
	"Portfolio",
	"Profile",
	"Settings",
	"Sign in",
	"Sign up",
	"Interview",
	"Assistant",
	"Credits",
];

const median = (values: number[]) => {
	const sorted = [...values].sort((a, b) => a - b);
	return sorted.length ? (sorted[Math.floor(sorted.length / 2)] ?? 1) : 1;
};

/** How much longer than English this language's existing translations run, typically. */
export function lengthRatioOf(messages: CatalogMessage[]) {
	const ratios = messages
		.filter((message) => message.translation.trim() && message.source.length >= 20)
		.map((message) => message.translation.length / message.source.length);
	return ratios.length >= 20 ? median(ratios) : 1;
}

// A stable pseudo-random order, so the examples (and the cached system prompt) don't change between runs.
const hash = (value: string) => {
	let result = 0;
	for (const char of value) result = (Math.imul(result, 31) + (char.codePointAt(0) ?? 0)) | 0;
	return result >>> 0;
};

function styleExamples(messages: CatalogMessage[], count = 12) {
	return messages
		.filter((message) => message.translation.trim() && message.source.length >= 25 && message.source.length <= 140)
		.sort((a, b) => hash(a.id) - hash(b.id))
		.slice(0, count)
		.map((message) => ({ en: message.source, translation: message.translation }));
}

const languageName = (locale: string) => new Intl.DisplayNames(["en"], { type: "language" }).of(locale) ?? locale;

/** How to translate into a language: rules, glossary, fixed terms and examples of the existing tone. */
export function translationBrief(locale: string, glossary: Glossary, messages: CatalogMessage[]) {
	const anchors = Object.fromEntries(
		anchorTerms.flatMap((term) => {
			const found = messages.find((message) => message.source === term && message.translation.trim());
			return found ? [[term, found.translation]] : [];
		}),
	);
	// The glossary wins over the catalog's existing word (en-GB "CV" over "Resume"), matched without case.
	const chosen = new Set(Object.keys(glossary.terms).map((term) => term.toLowerCase()));
	const terms = {
		...Object.fromEntries(Object.entries(anchors).filter(([term]) => !chosen.has(term.toLowerCase()))),
		...glossary.terms,
	};
	return [
		`You translate the interface of Rezumi, a resume builder and job search app, from English into ${languageName(locale)} (${locale}).`,
		"Write what a native speaker would see in a good, modern app: natural, short and clear, not word for word. Match the tone of the existing translations below.",
		"",
		"Rules:",
		"- Messages use ICU MessageFormat. Keep every {placeholder} exactly as written, untranslated. Keep tags like <0>…</0> and <1/> around the matching words.",
		`- In {n, plural, …} keep the argument and "#", and use the plural categories of ${locale}: ${[...new Intl.PluralRules(locale).resolvedOptions().pluralCategories].join(", ")} (plus any =0 / =1 cases of the source). Translate the words inside every case. Keep select cases as they are.`,
		"- Keep line breaks, punctuation like → and …, keyboard keys and URLs.",
		`- Never translate these terms: ${glossary.keep.join(", ")}.`,
		"- The context, notes and files say where a message appears: a button, a menu, a page title. Keep labels short; buttons must fit.",
		"- Translate every message, even ones that look like code. Leave a message unchanged only when it is a name or term that stays English in this language.",
		...(glossary.style ? [`- Style: ${glossary.style}`] : []),
		...glossary.notes.map((note) => `- ${note}`),
		"",
		`Fixed terms (English → ${locale}): ${JSON.stringify(terms)}`,
		"",
		`Existing translations, for tone and wording: ${JSON.stringify(styleExamples(messages))}`,
	];
}

function systemPrompt(locale: string, glossary: Glossary, messages: CatalogMessage[]) {
	return [
		...translationBrief(locale, glossary, messages),
		"",
		'Reply with JSON only, no prose and no code fences: {"translations": {"<id>": "<translation>", …}} with one entry for every id you were given.',
	].join("\n");
}

type Item = { message: CatalogMessage; problems?: string[]; previous?: string };

/** What a translator sees of one message: id, English, and where it appears. */
export const messagePayload = (message: CatalogMessage) => ({
	id: message.id,
	en: message.source,
	...(message.context ? { context: message.context } : {}),
	...(message.comments.length ? { notes: message.comments } : {}),
	files: message.origins.slice(0, 3).map((origin) => origin.replace(/^src\//, "")),
});

function userPrompt(items: Item[]) {
	return JSON.stringify({
		messages: items.map(({ message, problems, previous }) => ({
			...messagePayload(message),
			...(problems ? { rejected: previous, fix: problems } : {}),
		})),
	});
}

/** The `translations` object of a reply, tolerating code fences or a sentence around the JSON. */
export function parseReply(content: string): Record<string, string> {
	const start = content.indexOf("{");
	const end = content.lastIndexOf("}");
	if (start === -1 || end <= start) throw new Error("the reply has no JSON object");
	const parsed = JSON.parse(content.slice(start, end + 1)) as { translations?: unknown };
	const translations = parsed.translations ?? parsed;
	if (!translations || typeof translations !== "object") throw new Error("the reply has no translations object");
	return Object.fromEntries(
		Object.entries(translations as Record<string, unknown>).filter(
			(entry): entry is [string, string] => typeof entry[1] === "string",
		),
	);
}

export async function readReviewList(locale: string, directory: string): Promise<Record<string, string>> {
	try {
		return JSON.parse(await readFile(`${directory}/${locale}.json`, "utf8")) as Record<string, string>;
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
		throw error;
	}
}

/** Adds ids to `ai-translated/<locale>.json` (id → English source), the list a reviewer works through. */
export async function markMachineTranslated(
	locale: string,
	entries: Record<string, string>,
	directory = reviewListDirectory,
) {
	const list = { ...(await readReviewList(locale, directory)), ...entries };
	const sorted = Object.fromEntries(Object.entries(list).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
	await mkdir(directory, { recursive: true });
	await writeFile(`${directory}/${locale}.json`, `${JSON.stringify(sorted, null, "\t")}\n`);
}

const chunk = <T>(values: T[], size: number) =>
	Array.from({ length: Math.ceil(values.length / size) }, (_, index) => values.slice(index * size, (index + 1) * size));

async function pool<T>(tasks: (() => Promise<T>)[], concurrency: number) {
	const results: T[] = [];
	let next = 0;
	await Promise.all(
		Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
			while (next < tasks.length) {
				const index = next++;
				results[index] = await (tasks[index] as () => Promise<T>)();
			}
		}),
	);
	return results;
}

// Characters per token: about 4 for Latin-script text, fewer for others (rough, for the dry-run estimate only).
const charsPerToken = (locale: string) =>
	/^(en|id|ms|es|pt|de|fr|it|nl|sv|da|no|ca|ro|pl|cs|sk|sl|hu|fi|lt|lv|sq|tr|vi|af|az|uz)-/.test(locale) ? 3.8 : 1.6;

export async function translateLocale(options: TranslateOptions): Promise<TranslateResult> {
	const {
		locale,
		model,
		client,
		directory = webLocalesDirectory,
		reviewDirectory = reviewListDirectory,
		batchSize = 60,
		concurrency = 4,
		limit,
		redo = false,
		dryRun = false,
		log = () => {},
	} = options;

	const messages = await readMessages(locale, directory);
	const glossary = await loadGlossary(locale);
	const lengthRatio = lengthRatioOf(messages);
	const pending = messages
		.filter((message) => redo || !message.translation.trim())
		.sort((a, b) => Number(isPublicMessage(b)) - Number(isPublicMessage(a)))
		.slice(0, limit);
	const system = systemPrompt(locale, glossary, messages);
	const result: TranslateResult = {
		locale,
		pending: pending.length,
		written: 0,
		failed: [],
		inputTokens: 0,
		outputTokens: 0,
		requests: 0,
		samples: [],
	};
	if (!pending.length) return result;

	if (dryRun) {
		const batches = chunk(pending, batchSize);
		const inputChars = batches.reduce(
			(sum, batch) => sum + system.length + userPrompt(batch.map((message) => ({ message }))).length,
			0,
		);
		const sourceChars = pending.reduce((sum, message) => sum + message.source.length, 0);
		result.estimate = {
			// About one batch in ten is retried.
			inputTokens: Math.round((inputChars / 3.5) * 1.1),
			outputTokens: Math.round(
				((sourceChars * Math.max(1, lengthRatio)) / charsPerToken(locale) + pending.length * 6) * 1.1,
			),
			requests: Math.ceil(batches.length * 1.1),
		};
		return result;
	}

	const options_ = { locale, keep: glossary.keep, lengthRatio };
	let writes = Promise.resolve();
	const save = (accepted: Record<string, string>) => {
		writes = writes.then(async () => {
			if (!Object.keys(accepted).length) return;
			result.written += await writeTranslations(locale, accepted, directory);
			const sources = Object.fromEntries(
				Object.keys(accepted).map((id) => [id, pending.find((message) => message.id === id)?.source ?? ""]),
			);
			await markMachineTranslated(locale, sources, reviewDirectory);
		});
		return writes;
	};

	const ask = async (items: Item[]) => {
		for (let attempt = 1; ; attempt++) {
			try {
				const reply = await client({ model, system, user: userPrompt(items) });
				result.requests++;
				result.inputTokens += reply.inputTokens;
				result.outputTokens += reply.outputTokens;
				return parseReply(reply.content);
			} catch (error) {
				if (attempt >= 2) {
					log(`  a batch of ${items.length} failed: ${error instanceof Error ? error.message : String(error)}`);
					return {};
				}
			}
		}
	};

	const retry: Item[] = [];
	const check = (items: Item[], replies: Record<string, string>, final: boolean) => {
		const accepted: Record<string, string> = {};
		for (const item of items) {
			const translation = replies[item.message.id] ?? "";
			const problems = validateTranslation(item.message.source, translation, options_);
			if (!problems.length) {
				accepted[item.message.id] = translation;
				if (result.samples.length < 400) result.samples.push({ source: item.message.source, translation });
			} else if (final) result.failed.push({ id: item.message.id, source: item.message.source, translation, problems });
			else retry.push({ message: item.message, problems, previous: translation });
		}
		return accepted;
	};

	const batches = chunk(
		pending.map((message) => ({ message })),
		batchSize,
	);
	let done = 0;
	await pool(
		batches.map((items) => async () => {
			const accepted = check(items, await ask(items), false);
			await save(accepted);
			done += items.length;
			log(`  ${locale}: ${done}/${pending.length}`);
		}),
		concurrency,
	);
	if (retry.length) {
		log(`  ${locale}: retrying ${retry.length} rejected`);
		await pool(
			chunk([...retry], Math.max(10, Math.floor(batchSize / 2))).map(
				(items) => async () => save(check(items, await ask(items), true)),
			),
			concurrency,
		);
	}
	await writes;
	return result;
}
