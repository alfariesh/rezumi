import { readFile } from "node:fs/promises";

export type Glossary = {
	/** Terms written the same in every language. */
	keep: string[];
	/** English term → the word this language uses. */
	terms: Record<string, string>;
	/** Formality, spelling and tone. */
	style?: string;
	notes: string[];
};

type GlossaryFile = Partial<Glossary> & { $comment?: string };

const glossaryDirectory = new URL("./glossary/", import.meta.url);

async function readGlossaryFile(name: string): Promise<GlossaryFile | undefined> {
	try {
		return JSON.parse(await readFile(new URL(`${name}.json`, glossaryDirectory), "utf8")) as GlossaryFile;
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
		throw error;
	}
}

/** The shared glossary merged with a language's own file (tier 1 languages have one; others use the shared one). */
export async function loadGlossary(locale: string): Promise<Glossary> {
	const shared = (await readGlossaryFile("_shared")) ?? {};
	const own = (await readGlossaryFile(locale)) ?? {};
	return {
		keep: [...(shared.keep ?? []), ...(own.keep ?? [])],
		terms: { ...shared.terms, ...own.terms },
		...((own.style ?? shared.style) ? { style: own.style ?? shared.style } : {}),
		notes: [...(shared.notes ?? []), ...(own.notes ?? [])],
	};
}
