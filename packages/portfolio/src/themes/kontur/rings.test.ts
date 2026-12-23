import { describe, expect, it } from "vite-plus/test";
import { contourRings } from "./rings";

const OPTIONS = { from: 190, to: 40, wobble: 0.3 };

/** The numbers of a path, as points. */
const points = (path: string) =>
	Array.from(path.matchAll(/(-?\d+) (-?\d+)/g), ([, x, y]) => [Number(x), Number(y)] as [number, number]);

describe("Kontur's contour lines", () => {
	it("are the same for the same name, and other lines for another", () => {
		expect(contourRings("Nadia Rahmawati", 7, OPTIONS)).toEqual(contourRings("Nadia Rahmawati", 7, OPTIONS));
		expect(contourRings("Nadia Rahmawati", 7, OPTIONS)).not.toEqual(contourRings("Raka Wijaya", 7, OPTIONS));
	});

	it("are closed shapes inside their box, each smaller than the one before", () => {
		for (const name of ["Nadia Rahmawati", "李小龍", "محمد", ""]) {
			const rings = contourRings(name, 7, OPTIONS);
			expect(rings).toHaveLength(7);
			let before = Number.POSITIVE_INFINITY;
			for (const ring of rings) {
				expect(ring).toMatch(/^M-?\d+ -?\d+(?:Q-?\d+ -?\d+ -?\d+ -?\d+)+Z$/);
				const all = points(ring);
				for (const [x, y] of all) {
					expect(x).toBeGreaterThan(-60);
					expect(x).toBeLessThan(460);
					expect(y).toBeGreaterThan(-60);
					expect(y).toBeLessThan(460);
				}
				const width = Math.max(...all.map(([x]) => x)) - Math.min(...all.map(([x]) => x));
				expect(width).toBeLessThan(before);
				before = width;
			}
		}
	});

	it("draw one line when asked for one", () => {
		expect(contourRings("Nadia", 1, OPTIONS)).toHaveLength(1);
	});
});
