import type { Locale } from "@rezumi/utils/locale";

/**
 * The language banner's words, written in the language it offers, so the visitor can read it before switching. Kept
 * here rather than in the catalogs so a page doesn't load a second language's whole catalog for four lines. One entry
 * per language listed to search engines (`indexedLocales`) other than English; Phase 02 of the multibahasa-seo plan
 * generates this file from the catalogs, until then it's written by hand.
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

export const suggestMessages: Partial<Record<Locale, SuggestMessages>> = {
	"id-ID": {
		label: "Pilihan bahasa",
		question: "Lihat halaman ini dalam Bahasa Indonesia?",
		action: "Ganti ke Bahasa Indonesia",
		actionShort: "Ganti",
		close: "Tutup",
	},
};
