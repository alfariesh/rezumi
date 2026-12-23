import { describe, expect, it } from "vite-plus/test";
import { HALF, motifPaths, motifText, weave } from "./motif";

const NAMES = ["Nadia Rahmawati", "Raka Wijaya", "李小龍", "محمد", "O", ""];

describe("Tenun's motif", () => {
	it("is the same cloth for the same name, and another one for another name", () => {
		expect(motifText(weave("Nadia Rahmawati"))).toBe(motifText(weave("Nadia Rahmawati")));
		expect(new Set(NAMES.map((name) => motifText(weave(name)))).size).toBe(NAMES.length);
	});

	it("is a full cloth for any name: rows of one width in the five yarns, with every band inside it", () => {
		for (const name of NAMES) {
			const { rows, bands } = weave(name);
			for (const row of rows) {
				expect(row).toHaveLength(HALF);
				for (const yarn of row) expect([0, 1, 2, 3, 4]).toContain(yarn);
			}
			for (const [band, { from, size }] of Object.entries(bands)) {
				expect(size, band).toBeGreaterThan(0);
				expect(from, band).toBeGreaterThanOrEqual(0);
				expect(from + size, band).toBeLessThanOrEqual(rows.length);
				// A plain stretch of ground would leave its ribbon empty.
				expect(
					rows
						.slice(from, from + size)
						.flat()
						.some(Boolean),
					`${name}: ${band}`,
				).toBe(true);
			}
		}
	});

	it("draws every crossing that isn't ground once, in its yarn's own path", () => {
		const motif = weave("Nadia Rahmawati");
		const tall = motif.rows.length;
		const drawn = new Map<string, number>();
		for (const [yarn, path] of motifPaths(motif, { from: 0, size: tall })) {
			expect(yarn).not.toBe(0);
			for (const [, x, y, wide] of path.matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/gi))
				for (let step = 0; step < Number(wide); step++) {
					const at = `${Number(x) + step} ${y}`;
					expect(drawn.has(at), at).toBe(false);
					drawn.set(at, yarn);
				}
		}
		expect(drawn.size).toBe(motif.rows.flat().filter(Boolean).length);
	});
});
