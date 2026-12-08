import type { Locale } from "@rezumi/utils/locale";
import suggestCatalog from "./suggest-catalog.json";

/**
 * The language banner's words, written in the language it offers, so the visitor can read it before switching. Kept
 * out of the catalogs a page loads so a page doesn't fetch a second language's whole catalog for four lines.
 * `pnpm pdf:translations` generates `suggest-catalog.json` from the catalogs (source text in `source-text.ts`): one
 * entry per language listed to search engines (`indexedLocales`) whose banner text is translated.
 */
export type SuggestMessages = {
	/** The banner's landmark name. */
	label: string;
	question: string;
	action: string;
	/** The button on a narrow screen. */
	actionShort: string;
	close: string;
};

export const suggestMessages: Partial<Record<Locale, SuggestMessages>> = suggestCatalog;
