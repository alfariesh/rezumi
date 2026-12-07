import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vite-plus/test";
import { openAiCompatibleClient, resolveConfig } from "./client";
import { type ChatClient, parseReply, translateLocale } from "./engine";
import { applyWork, exportWork, type WorkFile } from "./handoff";
import { readMessages } from "./po";
import { structureProblems, validateTranslation } from "./validate";

describe("validateTranslation", () => {
	const de = { locale: "de-DE", keep: ["Rezumi", "PDF"] };

	it("accepts a translation that keeps placeholders, tags and plurals", () => {
		expect(
			validateTranslation("Hello {name}, open <0>Settings</0>", "Hallo {name}, öffnen Sie <0>Einstellungen</0>", de),
		).toEqual([]);
		expect(
			validateTranslation(
				"{0, plural, one {# resume} other {# resumes}}",
				"{0, plural, one {# Lebenslauf} other {# Lebensläufe}}",
				de,
			),
		).toEqual([]);
	});

	it("rejects lost or renamed placeholders and tags", () => {
		expect(validateTranslation("Hello {name}", "Hallo {Name}", de)).toEqual([expect.stringContaining("placeholders")]);
		expect(validateTranslation("Read <0>the terms</0>", "Lesen Sie die Bedingungen", de)).toEqual([
			expect.stringContaining("tags"),
		]);
	});

	it("rejects broken ICU and missing plural cases", () => {
		expect(
			validateTranslation("{0, plural, one {# day} other {# days}}", "{0, plural, one {# Tag} other {# Tage}", de)[0],
		).toMatch(/ICU/);
		expect(validateTranslation("{0, plural, one {# day} other {# days}}", "{0, plural, one {# Tag}}", de)).toContain(
			'plural {0} needs an "other" case',
		);
		expect(
			validateTranslation("{0, plural, one {# day} other {# days}}", "{0, plural, one {Tag} other {Tage}}", de),
		).toContain("the plural count # is missing");
		// Russian has one, few, many and other: a translation must give each.
		expect(
			validateTranslation("{0, plural, one {# day} other {# days}}", "{0, plural, one {# день} other {# дней}}", {
				locale: "ru-RU",
			}),
		).toEqual([expect.stringContaining("few, many")]);
	});

	it("keeps a select's cases", () => {
		expect(
			validateTranslation(
				"{kind, select, pdf {PDF file} other {File}}",
				"{kind, select, pdf {PDF-Datei} other {Datei}}",
				de,
			),
		).toEqual([]);
		expect(
			validateTranslation("{kind, select, pdf {PDF file} other {File}}", "{kind, select, other {Datei}}", de),
		).toEqual([expect.stringContaining("select")]);
	});

	it("rejects English left untranslated, but not short labels or brand-only text", () => {
		expect(validateTranslation("Your resume is ready to download", "Your resume is ready to download", de)).toEqual([
			"left in English",
		]);
		expect(validateTranslation("Status", "Status", de)).toEqual([]);
		expect(validateTranslation("Rezumi PDF", "Rezumi PDF", de)).toEqual([]);
		expect(
			validateTranslation("Your resume is ready to download", "Your resume is ready to download", { locale: "en-GB" }),
		).toEqual([]);
	});

	it("rejects translations far longer than the language usually runs", () => {
		expect(validateTranslation("Save changes", "x".repeat(40), de)[0]).toMatch(/longer than English/);
		expect(validateTranslation("Save changes", "x".repeat(40), { ...de, lengthRatio: 1.5 })).toEqual([]);
	});

	it("checks the writing system of non-Latin languages", () => {
		expect(validateTranslation("Save changes", "Speichern", { locale: "ja-JP" })).toEqual([
			expect.stringContaining("script"),
		]);
		expect(validateTranslation("Save changes", "変更を保存", { locale: "ja-JP" })).toEqual([]);
		expect(validateTranslation("Open {name}", "فتح {name}", { locale: "ar-SA" })).toEqual([]);
	});

	it("tolerates extra plural categories in existing translations", () => {
		expect(
			structureProblems("{0, plural, one {# day} other {# days}}", "{0, plural, one {# hari} other {# hari}}", "id-ID"),
		).toEqual([]);
	});
});

describe("parseReply", () => {
	it("reads the translations object, with or without code fences", () => {
		expect(parseReply('```json\n{"translations": {"a": "Eins"}}\n```')).toEqual({ a: "Eins" });
		expect(parseReply('{"a": "Eins", "b": 2}')).toEqual({ a: "Eins" });
		expect(() => parseReply("Sorry, I can't")).toThrow();
	});
});

const header = `msgid ""
msgstr ""
"Language: de\\n"
"Plural-Forms: nplurals=2; plural=(n != 1);\\n"
`;

const entry = (id: string, translation: string, origin = "src/features/resume/editor.tsx") =>
	`\n#: ${origin}\nmsgid "${id}"\nmsgstr "${translation}"\n`;

const fixture = [
	header,
	entry("Resume", "Lebenslauf"),
	entry("Save changes", ""),
	entry("Hello {name}", ""),
	entry("Build a resume recruiters read", "", "src/features/homepage/hero.tsx"),
	entry("Download PDF", ""),
	...Array.from({ length: 25 }, (_, index) =>
		entry(`Existing message number ${index} for tone`, `Vorhandene Nachricht Nummer ${index} für den Ton`),
	),
].join("");

const german: Record<string, string> = {
	"Save changes": "Änderungen speichern",
	"Hello {name}": "Hallo {name}",
	"Build a resume recruiters read": "Erstellen Sie einen Lebenslauf, den Recruiter lesen",
	"Download PDF": "PDF herunterladen",
};

describe("translateLocale", () => {
	let directory: string;
	let reviewDirectory: string;

	beforeEach(async () => {
		directory = await mkdtemp(join(tmpdir(), "i18n-po-"));
		reviewDirectory = join(directory, "review");
		await writeFile(join(directory, "de-DE.po"), fixture);
	});
	afterEach(() => rm(directory, { recursive: true, force: true }));

	it("fills empty messages, public pages first, and lists them for review", async () => {
		const requests: { system: string; user: string }[] = [];
		const client: ChatClient = async (request) => {
			requests.push(request);
			const items = (JSON.parse(request.user) as { messages: { id: string; en: string }[] }).messages;
			return {
				content: JSON.stringify({
					translations: Object.fromEntries(items.map((item) => [item.id, german[item.en] ?? ""])),
				}),
				inputTokens: 100,
				outputTokens: 50,
			};
		};

		const result = await translateLocale({
			locale: "de-DE",
			model: "fake",
			client,
			directory,
			reviewDirectory,
			batchSize: 10,
		});

		expect(result).toMatchObject({
			pending: 4,
			written: 4,
			failed: [],
			requests: 1,
			inputTokens: 100,
			outputTokens: 50,
		});
		const first = (JSON.parse(requests[0]?.user ?? "{}") as { messages: { en: string }[] }).messages[0];
		expect(first?.en).toBe("Build a resume recruiters read");
		expect(requests[0]?.system).toMatch(/"resume":"Lebenslauf"/i);
		expect(requests[0]?.system).toContain("Sie");

		const messages = await readMessages("de-DE", directory);
		expect(messages.find((message) => message.source === "Hello {name}")?.translation).toBe("Hallo {name}");
		expect(messages.find((message) => message.source === "Resume")?.translation).toBe("Lebenslauf");
		const review = JSON.parse(await readFile(join(reviewDirectory, "de-DE.json"), "utf8")) as Record<string, string>;
		expect(Object.values(review).sort()).toEqual(Object.keys(german).sort());
	});

	it("retries a rejected translation once with its problems, then reports it without writing", async () => {
		const users: string[] = [];
		const client: ChatClient = async ({ user }) => {
			users.push(user);
			const items = (JSON.parse(user) as { messages: { id: string; en: string }[] }).messages;
			// Always drops the placeholder from "Hello {name}".
			const reply = Object.fromEntries(
				items.map((item) => [item.id, item.en === "Hello {name}" ? "Hallo" : (german[item.en] ?? "")]),
			);
			return { content: JSON.stringify({ translations: reply }), inputTokens: 1, outputTokens: 1 };
		};

		const result = await translateLocale({ locale: "de-DE", model: "fake", client, directory, reviewDirectory });

		expect(result.written).toBe(3);
		expect(result.failed).toEqual([expect.objectContaining({ source: "Hello {name}", translation: "Hallo" })]);
		expect(users[1]).toContain('"fix"');
		const messages = await readMessages("de-DE", directory);
		expect(messages.find((message) => message.source === "Hello {name}")?.translation).toBe("");
	});

	it("estimates a dry run without calling the API or writing", async () => {
		const client: ChatClient = async () => {
			throw new Error("no network in a dry run");
		};
		const before = await readFile(join(directory, "de-DE.po"), "utf8");
		const result = await translateLocale({
			locale: "de-DE",
			model: "fake",
			client,
			directory,
			reviewDirectory,
			dryRun: true,
		});

		expect(result.pending).toBe(4);
		expect(result.estimate?.requests).toBeGreaterThan(0);
		expect(result.estimate?.inputTokens).toBeGreaterThan(0);
		expect(await readFile(join(directory, "de-DE.po"), "utf8")).toBe(before);
	});

	it("keeps the catalog byte for byte apart from the new translations", async () => {
		const client: ChatClient = async ({ user }) => {
			const items = (JSON.parse(user) as { messages: { id: string; en: string }[] }).messages;
			return {
				content: JSON.stringify({
					translations: Object.fromEntries(items.map((item) => [item.id, german[item.en] ?? ""])),
				}),
				inputTokens: 0,
				outputTokens: 0,
			};
		};
		await translateLocale({ locale: "de-DE", model: "fake", client, directory, reviewDirectory, limit: 1 });
		const after = await readFile(join(directory, "de-DE.po"), "utf8");
		expect(after).toBe(
			fixture.replace(
				'msgid "Build a resume recruiters read"\nmsgstr ""',
				`msgid "Build a resume recruiters read"\nmsgstr "${german["Build a resume recruiters read"]}"`,
			),
		);
	});
});

describe("agent session hand-off", () => {
	let directory: string;

	beforeEach(async () => {
		directory = await mkdtemp(join(tmpdir(), "i18n-work-"));
		await writeFile(join(directory, "de-DE.po"), fixture);
	});
	afterEach(() => rm(directory, { recursive: true, force: true }));

	it("exports empty messages with a brief, then applies the good translations and keeps the rest", async () => {
		const work = join(directory, "work");
		const reviewDirectory = join(directory, "review");
		const exported = await exportWork("de-DE", { directory, work, size: 3 });
		expect(exported).toMatchObject({ pending: 4, files: 2 });
		expect(await readFile(join(work, "de-DE", "_brief.md"), "utf8")).toContain("Lebenslauf");

		const path = join(work, "de-DE", "001.json");
		const file = JSON.parse(await readFile(path, "utf8")) as WorkFile;
		expect(file.messages[0]?.en).toBe("Build a resume recruiters read");
		const fill: Record<string, string> = { ...german, "Hello {name}": "Hallo" };
		for (const message of file.messages) message.translation = fill[message.en] ?? "";
		await writeFile(path, JSON.stringify(file));

		const result = await applyWork("de-DE", { directory, work, reviewDirectory });
		expect(result).toMatchObject({ applied: 2, empty: 1, files: 2 });
		expect(result.rejected).toEqual([expect.objectContaining({ en: "Hello {name}" })]);
		const left = JSON.parse(await readFile(path, "utf8")) as WorkFile;
		expect(left.messages).toEqual([
			expect.objectContaining({
				en: "Hello {name}",
				translation: "Hallo",
				problems: [expect.stringContaining("placeholders")],
			}),
		]);

		const [first] = left.messages;
		if (first) first.translation = "Hallo {name}";
		await writeFile(path, JSON.stringify(left));
		expect(await applyWork("de-DE", { directory, work, reviewDirectory })).toMatchObject({
			applied: 1,
			rejected: [],
			files: 1,
		});
		const messages = await readMessages("de-DE", directory);
		expect(messages.find((message) => message.source === "Hello {name}")?.translation).toBe("Hallo {name}");
		expect(Object.keys(JSON.parse(await readFile(join(reviewDirectory, "de-DE.json"), "utf8")) as object)).toHaveLength(
			3,
		);
	});

	it("lists older translations with their present text to check, until they are applied again", async () => {
		const work = join(directory, "work");
		const reviewDirectory = join(directory, "review");
		const options = { directory, work, reviewDirectory, legacy: true };
		const path = join(work, "de-DE", "001.json");
		const translated = (await readMessages("de-DE", directory)).filter((message) => message.translation);
		expect(translated.length).toBeGreaterThan(0);

		await exportWork("de-DE", options);
		const file = JSON.parse(await readFile(path, "utf8")) as WorkFile;
		const older = file.messages.filter((message) => message.current);
		expect(older.map((message) => message.id).sort()).toEqual(translated.map((message) => message.id).sort());
		expect(older.every((message) => message.translation === "")).toBe(true);

		for (const message of older) message.translation = message.current ?? "";
		await writeFile(path, JSON.stringify(file));
		expect(await applyWork("de-DE", options)).toMatchObject({ applied: older.length, rejected: [] });

		await exportWork("de-DE", options);
		const again = JSON.parse(await readFile(path, "utf8")) as WorkFile;
		expect(again.messages.some((message) => message.current)).toBe(false);
	});
});

describe("translation API settings", () => {
	it("prefers the tooling settings and the tier 2 model", () => {
		const env = {
			I18N_TRANSLATE_API_KEY: "k",
			I18N_TRANSLATE_BASE_URL: "https://example.test/v1",
			I18N_TRANSLATE_MODEL: "big",
			I18N_TRANSLATE_MODEL_TIER2: "small",
		};
		expect(resolveConfig(env, 1)).toMatchObject({
			baseUrl: "https://example.test/v1",
			model: "big",
			source: "I18N_TRANSLATE_API_KEY",
		});
		expect(resolveConfig(env, 2)).toMatchObject({ model: "small" });
		expect(resolveConfig(env, 2, "chosen")).toMatchObject({ model: "chosen" });
	});

	it("falls back to the app's own Anthropic or OpenAI key", () => {
		expect(resolveConfig({ AI_PROVIDER: "anthropic", AI_API_KEY: "k", AI_MODEL: "m" }, 1)).toMatchObject({
			baseUrl: "https://api.anthropic.com/v1",
			model: "m",
		});
		expect(
			resolveConfig({ AI_PROVIDER: "anthropic", AI_API_KEY: "k", AI_BASE_URL: "https://gateway" }, 1),
		).toHaveProperty("error");
		expect(resolveConfig({}, 1)).toHaveProperty("error");
	});

	it("sends a chat completion and reads usage, retrying a rate limit", async () => {
		let calls = 0;
		const fetcher = (async (url: string, init: RequestInit) => {
			calls++;
			expect(url).toBe("https://example.test/v1/chat/completions");
			expect((init.headers as Record<string, string>).authorization).toBe("Bearer k");
			if (calls === 1) return new Response("slow down", { status: 429, headers: { "retry-after": "0.001" } });
			return Response.json({
				choices: [{ message: { content: "{}" } }],
				usage: { prompt_tokens: 7, completion_tokens: 3 },
			});
		}) as typeof fetch;
		const client = openAiCompatibleClient({ baseUrl: "https://example.test/v1/", apiKey: "k" }, fetcher);
		expect(await client({ model: "m", system: "s", user: "u" })).toEqual({
			content: "{}",
			inputTokens: 7,
			outputTokens: 3,
		});
		expect(calls).toBe(2);
	});
});
