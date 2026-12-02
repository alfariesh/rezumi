// oxlint-disable no-unused-expressions -- these descriptors exist only for Lingui to extract.
import { msg } from "@lingui/core/macro";

// The language banner's words (`messages.ts`). Declared here so Lingui extracts them into the catalogs for
// translators; `pnpm pdf:translations` copies each indexed language's translation to `suggest-catalog.json`, where
// {language} is already that language's own name. Keep in step with `bannerSourceMessages` in tooling/locales/suggest.ts.
msg({
	message: "Language options",
	comment: "Landmark name of the banner that offers the page in the visitor's language",
});
msg({ message: "See this page in {language}?", comment: "{language} is the language's own name, e.g. Deutsch" });
msg({ message: "Switch to {language}", comment: "Button; {language} is the language's own name, e.g. Deutsch" });
msg({ message: "Switch", comment: "Short button on a phone: switch the page to the offered language" });
msg`Close`;
