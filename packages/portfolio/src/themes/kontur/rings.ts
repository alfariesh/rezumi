/** Numbers from 0 to 1 that only depend on the text (the generator the scenes use). */
function numbers(text: string): () => number {
	let seed = 2166136261;
	for (const letter of text) seed = Math.imul(seed ^ (letter.codePointAt(0) ?? 0), 16777619);
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
		return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
	};
}

const POINTS = 12;

type RingOptions = {
	/** The outer ring's mean radius. */
	from: number;
	/** The inner ring's mean radius. */
	to: number;
	/** How far a ring may leave its circle, as a share of its radius. */
	wobble: number;
};

/**
 * Contour lines of an island made from `text`: closed, smooth shapes in a 400 × 400 box, the widest first. Each lies
 * inside the one before it, and the same text always gives the same island.
 */
export function contourRings(text: string, count: number, { from, to, wobble }: RingOptions): string[] {
	const next = numbers(text);
	const waves = [1, 2, 3].map((turns) => ({ turns, phase: next() * Math.PI * 2, size: (0.5 + next() * 0.5) / turns }));
	const [leanX, leanY] = [next() - 0.5, next() - 0.5];
	return Array.from({ length: count }, (_, ring) => {
		const share = count > 1 ? ring / (count - 1) : 0;
		const radius = from + (to - from) * share;
		// The peak stands a little off centre, so the lines crowd together on its steep side.
		const slack = (from - radius) * (1 - wobble) * 0.55;
		const points = Array.from({ length: POINTS }, (_unused, index): [number, number] => {
			const angle = (index / POINTS) * Math.PI * 2;
			const wave = waves.reduce(
				(sum, { turns, phase, size }) => sum + Math.sin(angle * turns + phase + share * 0.7) * size,
				0,
			);
			const reach = radius * (1 + (wave * wobble) / 2);
			return [200 + leanX * slack + Math.cos(angle) * reach, 200 + leanY * slack + Math.sin(angle) * reach];
		});
		const middle = (index: number) => {
			const [ax, ay] = points[index % POINTS] as [number, number];
			const [bx, by] = points[(index + 1) % POINTS] as [number, number];
			return `${Math.round((ax + bx) / 2)} ${Math.round((ay + by) / 2)}`;
		};
		const curves = points.map(
			(_point, index) =>
				`Q${(points[(index + 1) % POINTS] as [number, number]).map(Math.round).join(" ")} ${middle(index + 1)}`,
		);
		return `M${middle(0)}${curves.join("")}Z`;
	});
}
