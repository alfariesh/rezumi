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

/**
 * The yarns of the cloth, as the numbers a motif is written in: the ground the cloth is made of, undyed cotton, gold
 * thread, the dark yarn between figures, and the bright one of the person's colour.
 */
const GROUND = 0;
const COTTON = 1;
const GOLD = 2;
const DARK = 3;
const BRIGHT = 4;

/** Half of one repeat, in crossings: every figure is woven mirrored, so the other half follows from it. */
export const HALF = 24;
/** How many of the last rows go on for as long as the cloth is. */
export const REPEAT = 12;

type Row = number[];

export type Band = "hem" | "teeth" | "letters" | "field" | "lattice";

export type Motif = {
	/** Rows of half a repeat, from the hem up. */
	rows: Row[];
	/** Where each kind of band lies in `rows`: its first row and its height. */
	bands: Record<Band, { from: number; size: number }>;
};

const plain = (yarn: number): Row => Array.from({ length: HALF }, () => yarn);
const drawn = (height: number, at: (x: number, y: number) => number): Row[] =>
	Array.from({ length: height }, (_, y) => Array.from({ length: HALF }, (_unused, x) => at(x, y)));

/** Narrow stripes that part two bands. */
const stripes = (yarns: readonly number[]) => yarns.map(plain);

/** The person's name as a band: each letter is one column of five crossings, on or off as its place in the alphabet. */
function letters(name: string): Row[] {
	const signs = Array.from(name.normalize("NFD").toLowerCase())
		.filter((letter) => /\p{L}|\p{N}/u.test(letter))
		.map((letter) => ((letter.codePointAt(0) ?? 0) % 32) + 1);
	const text = signs.length > 0 ? signs : [18, 5, 26, 21, 13, 9];
	return drawn(5, (x, y) => {
		if (x % 3 === 2) return GROUND;
		const sign = text[Math.floor(x / 3) % text.length] ?? 0;
		return (sign >> y) & 1 ? GOLD : GROUND;
	});
}

/** Rows of pointed teeth along the hem, each with a smaller one inside (tumpal). */
function teeth(next: () => number): Row[] {
	const height = 12;
	const inner = next() > 0.5 ? BRIGHT : DARK;
	return drawn(height, (x, y) => {
		const off = Math.abs((x % 12) - 5.5) + 0.5;
		const wide = 6 - y / 2;
		if (off > wide) return y % 4 === 3 && Math.abs(off - 6) < 1 ? COTTON : GROUND;
		if (off > wide - 1.1) return GOLD;
		if (off > wide - 2.2) return GROUND;
		return y % 2 === 0 && off <= wide - 3.2 ? COTTON : inner;
	});
}

/**
 * The great figure of the cloth, in the middle of each repeat, and a smaller one where four of them meet: nested
 * diamonds with hooks along their steps, an eight-pointed star in a frame, diamonds that reach into each other,
 * diamonds stepped like a temple's stairs, or a tree of life.
 */
function field(next: () => number): Row[] {
	const height = 48;
	const [outer, ring] = next() > 0.5 ? [COTTON, GOLD] : [GOLD, COTTON];
	const kind = Math.floor(next() * 5);
	const heart = Math.floor(next() * 3);
	const flip = next() > 0.5;
	const dotted = next() > 0.5;
	const centre = (dx: number, dy: number) => {
		const far = dx + dy;
		if (heart === 0) return dx < 1 || dy < 1 || far < 4 ? GOLD : DARK;
		if (heart === 1) return Math.floor(far) % 4 < 2 ? COTTON : DARK;
		return Math.abs(dx - dy) < 1 || far < 3 ? COTTON : BRIGHT;
	};
	const nested = (dx: number, dy: number, size: number) => {
		const deep = size - dx - dy;
		if (deep <= 2) return outer;
		if (deep <= 4) return DARK;
		if (deep <= 5) return ring;
		if (deep <= 9) return Math.floor(Math.abs(dx - dy) / 2) % 2 === (flip ? 0 : 1) ? BRIGHT : GROUND;
		if (deep <= 10) return ring;
		return deep <= 11 ? GROUND : centre(dx, dy);
	};
	const hooked = (dx: number, dy: number) => {
		const size = 17;
		if (dx + dy < size) return nested(dx, dy, size);
		const row = Math.floor(dy);
		const place = row % 6;
		const out = dx - (size - (row - place));
		if (row >= size + 1) return row < size + 4 && dx < 2 ? outer : -1;
		if (place < 2 && out < 6) return outer;
		return place < 4 && out >= 4 && out < 6 ? outer : -1;
	};
	const star = (dx: number, dy: number) => {
		const [short, lean] = [Math.min(dx, dy), Math.abs(dx - dy)];
		if (short < 7.4 && lean < 7.4) {
			if (short < 0.9 || lean < 0.6) return GROUND;
			return short > 6 || lean > 6 ? outer : dx > dy === flip ? ring : BRIGHT;
		}
		const far = dx + dy;
		if (far >= 22 && far < 24) return outer;
		if (far >= 25 && far < 26) return DARK;
		return far >= 17 && far < 19 && lean < 2 ? ring : -1;
	};
	const linked = (dx: number, dy: number) => {
		const far = dx + dy;
		if (far < 13) return nested(dx, dy, 13);
		if (far < 15 || far >= 27) return -1;
		const place = Math.floor(far - 15) % 6;
		if (place < 2) return far < 21 ? BRIGHT : outer;
		return place === 3 && Math.floor(Math.abs(dx - dy)) % 6 < 2 ? ring : -1;
	};
	const stepped = (dx: number, dy: number) => {
		const far = Math.floor(dx / 3) + Math.floor(dy / 3);
		if (far > 7) return -1;
		if (far === 7) return Math.floor(dx) % 3 === 1 && Math.floor(dy) % 3 === 1 ? ring : -1;
		if (far === 0) return heart === 0 ? GOLD : COTTON;
		return [DARK, flip ? BRIGHT : ring, DARK, flip ? ring : BRIGHT, GROUND, outer][far - 1] ?? outer;
	};
	const tree = (dx: number, _dy: number, y: number) => {
		if (y < 9) return dx + y < 9 ? (dx + y > 7 ? outer : (y + Math.floor(dx)) % 4 < 2 ? BRIGHT : DARK) : -1;
		const crown = dx + Math.abs(y - 42);
		if (crown < 5) return crown < 2 ? DARK : crown < 3.6 ? ring : outer;
		if (y > 40) return -1;
		if (dx < 1) return outer;
		const reach = Math.min(21, 6 + y * 0.9, (47 - y) * 1.3);
		if (dx > reach) return -1;
		const branch = Math.floor(y - dx * 0.5 + 40) % 8;
		if (branch < 2) return dx > reach - 3 ? BRIGHT : outer;
		return branch === 4 && Math.floor(dx) % 4 === 2 ? (flip ? ring : BRIGHT) : -1;
	};
	const figure = [hooked, star, linked, stepped, tree][kind] ?? hooked;
	return drawn(height, (x, y) => {
		const main = figure(HALF - 0.5 - x, Math.abs(y - 23.5), y);
		if (main >= 0) return main;
		const far = x + 0.5 + Math.min(y + 0.5, height - y - 0.5);
		if (far >= 13) return GROUND;
		if (dotted) return far < 8 ? ((x + y) % 4 < 2 ? BRIGHT : DARK) : far < 10 ? ring : GROUND;
		if (far < 3) return COTTON;
		if (far < 5) return BRIGHT;
		if (far < 7) return DARK;
		if (far < 8) return GROUND;
		return far < 10 ? ring : far >= 11 ? outer : GROUND;
	});
}

/** Small figures side by side, for the upper part of the cloth: diamonds, zigzags or small flowers. */
function lattice(next: () => number): Row[] {
	const [line, dot] = next() > 0.5 ? [GOLD, COTTON] : [COTTON, GOLD];
	const kind = Math.floor(next() * 3);
	return drawn(REPEAT, (x, y) => {
		const dx = Math.abs((x % 12) - 5.5);
		const dy = Math.abs(y - 5.5);
		const far = dx + dy;
		if (kind === 1) {
			const rise = (y + Math.floor(dx)) % 12;
			return rise < 2 ? line : rise === 4 ? BRIGHT : rise === 8 ? DARK : GROUND;
		}
		if (kind === 2) {
			if (far < 7) return Math.abs(dx - dy) < 1 ? dot : far < 4 ? BRIGHT : GROUND;
			return far >= 9 && far < 11 ? line : GROUND;
		}
		if (far >= 5 && far < 7) return line;
		if (far < 2) return dot;
		return far >= 10 ? BRIGHT : GROUND;
	});
}

/**
 * The cloth made from `name`: bands of figures as they are woven across the archipelago, the name itself spelled letter
 * by letter along the hem, and right above it the great figure, so both hang in view even where the cloth is short. The
 * same name always gives the same cloth.
 */
export function weave(name: string): Motif {
	const next = numbers(name);
	const rows: Row[] = [];
	const bands = {} as Motif["bands"];
	const add = (band: Band | null, more: Row[]) => {
		if (band) bands[band] = { from: rows.length, size: more.length };
		rows.push(...more);
	};
	const line = next() > 0.5 ? COTTON : BRIGHT;
	const spelled = letters(name);
	const pointed = teeth(next);
	add("hem", stripes([DARK, GOLD, line, line]));
	add("letters", [
		plain(DARK),
		...spelled.map((row) => row.map((yarn) => (yarn === GROUND ? DARK : yarn))),
		plain(DARK),
	]);
	add(null, stripes([line, GOLD, GROUND]));
	add("field", field(next));
	add(null, stripes([GROUND, GOLD, DARK, line, DARK, GOLD]));
	add("teeth", pointed);
	add(null, stripes([GROUND, GOLD, DARK, line, DARK, GOLD, GROUND]));
	add("lattice", lattice(next));
	return { rows, bands };
}

/** The rows as text, one digit a crossing, for the scene (`scenes/tenun.ts`). */
export const motifText = ({ rows }: Motif): string => rows.map((row) => row.join("")).join(" ");

/** One path per yarn for rows `from` to `from + size` of half a repeat, a unit a crossing, the lowest row last. */
export function motifPaths({ rows }: Motif, { from, size }: { from: number; size: number }): Map<number, string> {
	const paths = new Map<number, string>();
	for (let index = 0; index < size; index++) {
		const row = rows[from + size - 1 - index] ?? [];
		for (let x = 0; x < HALF;) {
			const yarn = row[x] ?? GROUND;
			let end = x + 1;
			while (end < HALF && row[end] === yarn) end++;
			if (yarn !== GROUND) paths.set(yarn, `${paths.get(yarn) ?? ""}M${x} ${index}h${end - x}v1h${x - end}z`);
			x = end;
		}
	}
	return paths;
}
