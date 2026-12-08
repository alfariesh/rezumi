import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { WEB_PAGE_SOURCE_MESSAGES } from "@rezumi/pdf/web-page-messages";
import { PORTFOLIO_SOURCE_MESSAGES } from "@rezumi/portfolio/messages";
import { generatePresentLabels, generateSectionTitleCatalog, generateWebPageCatalog } from "./section-titles";
import { generateBannerCatalog } from "./suggest";

const catalogs = fileURLToPath(new URL("../../apps/web/locales/", import.meta.url));

const titles = await generateSectionTitleCatalog(catalogs);
const titlesOutput = new URL("../../packages/pdf/src/section-title-catalog.json", import.meta.url);
await writeFile(titlesOutput, `${JSON.stringify(titles, null, "\t")}\n`);
console.log(`Updated PDF section titles for ${Object.keys(titles).length} locales.`);

const presentLabels = await generatePresentLabels(catalogs);
const presentOutput = new URL("../../packages/schema/src/resume/present-labels.json", import.meta.url);
await writeFile(presentOutput, `${JSON.stringify(presentLabels, null, "\t")}\n`);
console.log(`Updated "Present" for ${Object.keys(presentLabels).length} locales.`);

const webPage = await generateWebPageCatalog(catalogs, WEB_PAGE_SOURCE_MESSAGES);
// English needs no catalog: the page falls back to its source strings.
delete webPage["en-US"];
const webPageOutput = new URL("../../packages/pdf/src/html/web-page-catalog.json", import.meta.url);
await writeFile(webPageOutput, `${JSON.stringify(webPage, null, "\t")}\n`);
console.log(`Updated the web page's interface text for ${Object.keys(webPage).length} locales.`);

const portfolio = await generateWebPageCatalog(catalogs, PORTFOLIO_SOURCE_MESSAGES);
delete portfolio["en-US"];
const portfolioOutput = new URL("../../packages/portfolio/src/portfolio-catalog.json", import.meta.url);
await writeFile(portfolioOutput, `${JSON.stringify(portfolio, null, "\t")}\n`);
console.log(`Updated the portfolio page's interface text for ${Object.keys(portfolio).length} locales.`);

const banner = await generateBannerCatalog(catalogs);
const bannerOutput = new URL("../../apps/web/src/features/locale-suggest/suggest-catalog.json", import.meta.url);
await writeFile(bannerOutput, `${JSON.stringify(banner, null, "\t")}\n`);
console.log(`Updated the language banner for ${Object.keys(banner).length} locales.`);
