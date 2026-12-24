import type { PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import sharp from "sharp";
import { portfolioSampleLocales } from "@rezumi/portfolio/theme-sample";
import { PORTFOLIO_THEMES } from "@rezumi/schema/portfolio/themes";
import { localeSlug, primaryLocales } from "@rezumi/utils/locale";
import { personas as galleryPersonas } from "../templates/personas";
import { buildPersona, PERSONA_IDS, PERSONA_LANGS, PERSONA_LOCALES, THEME_PERSONAS } from "./persona";

const BORROWED_ART: Partial<Record<PortfolioTheme, PortfolioTheme>> = {
	sisi: "sintaks",
	aurora: "mozaik",
	rancang: "prima",
	galeri: "kanvas",
	balok: "sintaks",
	kristal: "lugas",
	kontur: "prima",
	tenun: "warta",
	sablon: "mozaik",
	taman: "warta",
	semilir: "warta",
	kilat: "kanvas",
	irama: "mozaik",
};

describe("portfolio sample art", () => {
	it.each(PORTFOLIO_THEMES)("%s resolves every WebP with its declared dimensions", async (theme) => {
		const persona = buildPersona(THEME_PERSONAS[theme], { theme });
		const photo = await sharp(await persona.photo.read()).metadata();
		expect(photo).toMatchObject({ format: "webp", width: 560, height: 560 });

		const clients = persona.portfolio.clients?.items ?? [];
		expect(clients.map(({ name }) => name)).toEqual([
			"Boltshift",
			"45 Degrees",
			"3portals",
			"Acme Corp",
			"Building Blocks",
		]);
		for (const client of clients) {
			expect(client.logo).toMatchObject({
				key: expect.stringContaining("/portfolio/untitled-ui-"),
				alt: client.name,
			});
		}

		const covers = persona.portfolio.works?.items?.map((work) => work.cover?.key) ?? [];
		expect(covers).toHaveLength(6);
		// A theme without art of its own shows its persona's, whose files carry that persona's first theme's name.
		const art = BORROWED_ART[theme] ?? theme;
		for (const key of covers) {
			expect(key).toContain(`/portfolio/${art}-`);
		}

		const pictures = persona.files.filter((file) => file.name.endsWith(".webp"));
		await Promise.all(
			pictures.map(async (file) => {
				const metadata = await sharp(await file.read()).metadata();
				expect(metadata, file.name).toMatchObject({
					format: "webp",
					width: file.width,
					height: file.height,
				});
			}),
		);
	});

	it.each(["paper", "brutal"] as const)("%s keeps its own portrait and gallery assets", (theme) => {
		const persona = buildPersona(THEME_PERSONAS[theme], { theme });
		expect(persona.photo.name).toBe(`${theme}-portrait.webp`);
		expect(persona.files.filter((file) => /-g[1-3]\.webp$/.test(file.name)).map((file) => file.name)).toEqual([
			`${theme}-g1.webp`,
			`${theme}-g2.webp`,
			`${theme}-g3.webp`,
		]);
	});
});

describe("portfolio samples per language", () => {
	const publicDir = new URL("../../apps/web/public/portfolio-themes/", import.meta.url);

	it("has people for exactly the languages the web shows samples for", () => {
		expect(Object.values(PERSONA_LOCALES).toSorted()).toEqual([...portfolioSampleLocales].toSorted());
		expect(Object.values(PERSONA_LOCALES).toSorted()).toEqual(primaryLocales.toSorted());
		for (const lang of PERSONA_LANGS) expect(localeSlug(PERSONA_LOCALES[lang]) || "en").toBe(lang);
	});

	it.each(PERSONA_LANGS)("%s builds every persona in its own language", (lang) => {
		for (const id of PERSONA_IDS) {
			const persona = buildPersona(id, { lang });
			expect(persona.portfolio.locale).toBe(PERSONA_LOCALES[lang]);
			expect(persona.resume.metadata.page.locale).toBe(PERSONA_LOCALES[lang]);
		}
	});

	it.each(PERSONA_LANGS)("%s has a picture and a sample page for every theme", (lang) => {
		const folder = lang === "en" ? "" : `${lang}/`;
		for (const theme of PORTFOLIO_THEMES) {
			for (const file of [
				`thumb/${folder}${theme}.webp`,
				`webp/${folder}${theme}.webp`,
				`sample/${folder}${theme}.html`,
			])
				expect(existsSync(new URL(file, publicDir)), file).toBe(true);
		}
	});

	it("credits every gallery photo a portfolio shows", () => {
		const sources = readFileSync(new URL("../../.agents/docs/template-showcase-sources.json", import.meta.url), "utf8");
		for (const lang of PERSONA_LANGS)
			for (const id of PERSONA_IDS) {
				const { name } = buildPersona(id, { lang }).photo;
				if (existsSync(new URL(`images/${name}`, import.meta.url))) continue;
				expect(existsSync(new URL(`../templates/photos/${name}`, import.meta.url)), name).toBe(true);
				expect(sources, name).toContain(`"tooling/templates/photos/${name}"`);
			}
	});

	it.each(PERSONA_LANGS.filter((lang) => lang !== "id"))(
		"%s shows the local gallery cases, portraits and city maps",
		async (lang) => {
			const locale = PERSONA_LOCALES[lang];
			for (const theme of PORTFOLIO_THEMES) {
				const persona = buildPersona(THEME_PERSONAS[theme], { lang, theme });
				const { resume, portfolio } = persona;
				expect(resume.basics.name).toBe(galleryPersonas[locale][resume.metadata.template].name);
				expect(portfolio.works?.items).toHaveLength(6);
				const data = JSON.stringify({ resume, portfolio });
				expect(data).not.toMatch(
					/Jakarta|Indonesia|Bandung|Bali|Denpasar|Yogyakarta|Semarang|Rupiah|\bIDR\b|\+62|"62\d{8,}/,
				);
				for (const url of data.match(/https?:\/\/[^"\s<]+/g) ?? []) expect(url).toBe("https://example.com");
				for (const email of data.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []) expect(email).toMatch(/@example\.com$/);
				for (const map of [portfolio.location?.map?.light, portfolio.location?.map?.dark]) {
					expect(map?.key).toContain("/map-city-");
					const file = persona.files.find((file) => file.key === map?.key);
					expect(file).toBeDefined();
					if (!file) continue;
					expect(await sharp(await file.read()).metadata()).toMatchObject({ width: 800, height: 480, format: "webp" });
				}
			}
		},
	);

	it.each(PERSONA_LANGS.filter((lang) => lang !== "en" && lang !== "id"))(
		"%s gives every service its own words and price, and shows three testimonials",
		(lang) => {
			for (const id of PERSONA_IDS) {
				const { portfolio } = buildPersona(id, { lang });
				const summaries = new Set(portfolio.works?.items?.map((item) => item.summary));
				const services = portfolio.services?.items ?? [];
				expect(services, id).toHaveLength(3);
				for (const service of services) {
					expect(service.description, id).toBeTruthy();
					expect(summaries.has(service.description), `${id}: ${service.title}`).toBe(false);
					expect(service.price, id).toBeTruthy();
				}
				expect(portfolio.testimonials?.items, id).toHaveLength(3);
				expect(JSON.stringify(portfolio), id).not.toContain("TODO");
			}
		},
	);
});
