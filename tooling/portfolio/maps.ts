/**
 * Captures the international sample location cards with the editor's OpenFreeMap renderer.
 * Start the web dev server, then run `pnpm --filter @rezumi/tooling portfolio:maps http://localhost:3000`.
 * The static portfolio page supplies the pin and attribution, as it does for maps saved in the editor.
 */
import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { cityMapName } from "./city-map";
import { buildPersona, PERSONA_IDS, PERSONA_LANGS } from "./persona";

const origin = new URL(process.argv[2] ?? "http://localhost:3000").origin;
const harness = `${origin}/__portfolio-map-capture`;
const cities = new Map<string, { lat: number; lng: number; label: string }>();

for (const lang of PERSONA_LANGS.filter((lang) => lang !== "id")) {
	for (const id of PERSONA_IDS) {
		const location = buildPersona(id, { lang }).portfolio.location;
		const point = location?.point;
		if (!point || !location.label) continue;
		cities.set(cityMapName(point, "light"), { lat: point.lat, lng: point.lng, label: location.label });
	}
}

const browser = await chromium.launch({ channel: "chrome" });
try {
	const page = await browser.newPage();
	await page.route(harness, (route) =>
		route.fulfill({ contentType: "text/html", body: "<!doctype html><title>Portfolio city maps</title>" }),
	);
	await page.goto(harness);
	for (const city of cities.values()) {
		const files = (["light", "dark"] as const).map((scheme) =>
			fileURLToPath(new URL(`./images/${cityMapName(city, scheme)}`, import.meta.url)),
		);
		const present = await Promise.all(
			files.map((file) =>
				access(file).then(
					() => true,
					() => false,
				),
			),
		);
		if (present.every(Boolean)) continue;
		const images = await page.evaluate(async (point) => {
			const modulePath = "/src/features/portfolio/location/map-snapshot.ts";
			const { snapshotMap } = (await import(modulePath)) as {
				snapshotMap: (
					point: { lat: number; lng: number },
					precision: "city",
					signal: AbortSignal,
				) => Promise<{ light: Blob; dark: Blob }>;
			};
			const { light, dark } = await snapshotMap(point, "city", AbortSignal.timeout(45_000));
			return Promise.all([light, dark].map(async (blob) => Array.from(new Uint8Array(await blob.arrayBuffer()))));
		}, city);
		await Promise.all(
			files.map(async (file, index) => {
				const data = images[index];
				if (!data || present[index]) return;
				await sharp(Buffer.from(data)).webp({ quality: 82 }).toFile(file);
			}),
		);
		console.log(city.label);
	}
} finally {
	await browser.close();
}
