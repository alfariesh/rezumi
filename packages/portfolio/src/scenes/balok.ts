import type { SceneRunner } from "./stage";
import { glsl } from "./glsl";

/** Lifts a cube's corner into the world: its place, its turn (a quaternion) and its size. */
const PLACE = glsl`
	layout(location=0) in vec3 corner;
	layout(location=1) in vec3 normal;
	layout(location=2) in vec4 spot;
	layout(location=3) in vec4 turn;
	layout(location=4) in vec4 paint;
	vec3 spin(vec3 v, vec4 q) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
`;

/**
 * How much of the key light reaches a point: a wide soft shadow that starts sharp where things touch. A few taps
 * find what stands in the way and how far off it is, and the rest blur over that distance.
 */
const SHADE = glsl`
	uniform highp sampler2D depths;
	uniform mat4 light;
	float noise(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
	vec2 spiral(float i, float count, float turn) {
		float a = i * 2.39996323 + turn;
		return sqrt((i + .5) / count) * vec2(cos(a), sin(a));
	}
	float shade(vec3 p, float reach) {
		vec3 at = (light * vec4(p, 1.)).xyz * .5 + .5;
		float turn = noise(gl_FragCoord.xy) * 6.2831853;
		float found = 0.;
		float far = 0.;
		for (float i = 0.; i < 8.; i++) {
			float d = texture(depths, at.xy + spiral(i, 8., turn) * reach).r;
			if (d < at.z - .002) { found += 1.; far += at.z - d; }
		}
		if (found < 1.) return 1.;
		float wide = clamp(far / found * .22, .0012, reach);
		float lit = 0.;
		for (float i = 0.; i < 18.; i++) lit += step(at.z - .002, texture(depths, at.xy + spiral(i, 18., turn) * wide).r);
		return lit / 18.;
	}
`;

const SHADERS = {
	cube: glsl`
		${PLACE}
		uniform mat4 view;
		out vec3 world;
		out vec3 facing;
		out vec3 local;
		out vec3 side;
		flat out vec4 tint;
		void main() {
			local = corner;
			side = normal;
			world = spot.xyz + spin(corner * spot.w, turn);
			facing = spin(normal, turn);
			tint = paint;
			gl_Position = view * vec4(world, 1.);
		}
	`,
	plastic: glsl`
		precision highp float;
		${SHADE}
		in vec3 world;
		in vec3 facing;
		in vec3 local;
		in vec3 side;
		flat in vec4 tint;
		uniform vec3 eye;
		uniform vec3 sun;
		uniform vec3 sky;
		uniform vec3 floor_;
		uniform float key;
		uniform float shine;
		out vec4 colour;
		// A studio around the cubes: a big window up front on the left, a strip light on the right, a pale ceiling.
		float studio(vec3 r, float blur) {
			vec2 a = vec2(dot(r, normalize(vec3(.8, 0., .6))), r.y);
			vec2 b = vec2(dot(r, normalize(vec3(.35, 0., -.94))), r.y);
			float window = smoothstep(.42 + blur, .42 - blur, abs(a.x + .12)) * smoothstep(.24 + blur, .24 - blur, abs(a.y - .5)) * step(0., r.z + .3);
			float strip = smoothstep(.12 + blur, .12 - blur, abs(b.x + .62)) * smoothstep(.75 + blur, .75 - blur, abs(b.y - .1));
			return window * 5. + strip * 2.6 + smoothstep(-.2, 1., r.y) * .16;
		}
		void main() {
			vec3 n = normalize(facing);
			vec3 v = normalize(eye - world);
			vec3 h = normalize(sun + v);
			float lit = shade(world + n * .06, .03);
			float ndl = max(dot(n, sun), 0.);
			// Where a cube meets its neighbour the groove between them is dark.
			vec3 edge = smoothstep(vec3(.3), vec3(.5), abs(local)) * (1. - abs(side));
			float groove = 1. - (1. - (1. - edge.x) * (1. - edge.y) * (1. - edge.z)) * tint.a * .55;
			float ground = (1. - .5 * exp(-max(world.y, 0.) * 1.3) * (.5 - .5 * n.y)) * mix(.8, 1., smoothstep(0., 9., world.y));
			vec3 around = mix(floor_, sky, n.y * .5 + .5) * ground;
			vec3 base = tint.rgb;
			vec3 c = base * (around * .5 + key * ndl * lit) * groove;
			// Light that went through one cube's colour and fell on the next.
			c += base * base * (1. - lit) * .1 * groove;
			float edgeLight = pow(1. - max(dot(n, v), 0.), 5.);
			float gloss = .045 + .4 * edgeLight;
			vec3 r = reflect(-v, n);
			c += studio(r, .16) * gloss * mix(.4, 1., lit) * groove * shine;
			float rough = .09;
			float nh = max(dot(n, h), 0.);
			float d = nh * nh * (rough - 1.) + 1.;
			c += lit * ndl * rough / (d * d) * .05;
			c = c / (1. + max(max(c.r, max(c.g, c.b)) - .82, 0.) * .8);
			colour = vec4(mix(12.92 * c, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c)), 1.);
		}
	`,
	cast: glsl`
		${PLACE}
		uniform mat4 light;
		void main() { gl_Position = light * vec4(spot.xyz + spin(corner * spot.w, turn), 1.); }
	`,
	none: glsl`
		precision mediump float;
		void main() {}
	`,
	floor: glsl`
		uniform mat4 view;
		uniform vec2 size;
		out vec3 world;
		void main() {
			vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
			world = vec3(p.x * size.x, 0., p.y * size.y);
			gl_Position = view * vec4(world, 1.);
		}
	`,
	shadow: glsl`
		precision highp float;
		${SHADE}
		in vec3 world;
		uniform vec2 size;
		uniform vec4 dark;
		uniform vec3 pool;
		out vec4 colour;
		// The page itself is the floor: in light, only the shadow is drawn on it; in the dark, a pool of light too.
		void main() {
			vec2 e = world.xz / size;
			float lit = shade(world, .06);
			float a = (1. - lit) * dark.a * smoothstep(1., .55, max(abs(e.x), abs(e.y)));
			float glow = max(0., 1. - dot(e, e));
			colour = vec4(dark.rgb * a + pool * glow * glow * lit, a);
		}
	`,
};

/** The numbers one cube carries to the graphics card: place and size, turn, colour and whether it has neighbours. */
const run: SceneRunner = (d, stage, shaders, settled) =>
	stage(d, settled, ({ w, gl, host, program, colour, box, random, multiply, look, perspective, ...kit }) => {
		const text = host.dataset.pfScene || "R";
		const next = random(text);
		const family = w.getComputedStyle(host).getPropertyValue("--pf-font-heading") || "sans-serif";
		const LAYERS = 3;
		const ROWS = 14;
		const sheet = d.createElement("canvas");
		const pen = sheet.getContext("2d", { willReadFrequently: true });
		if (!pen) return null;

		const raster = (letters: string, rows: number, nudge: number) => {
			const CELL = 8;
			const font = (size: number) => `800 ${size}px ${family}`;
			pen.font = font(100);
			const probe = pen.measureText(letters);
			const tall = probe.actualBoundingBoxAscent + probe.actualBoundingBoxDescent;
			const size = ((rows * CELL) / Math.max(1, tall)) * 100;
			sheet.width = Math.ceil((probe.actualBoundingBoxLeft + probe.actualBoundingBoxRight) * (size / 100)) + CELL * 4;
			sheet.height = rows * CELL;
			pen.font = font(size);
			pen.fillText(
				letters,
				(probe.actualBoundingBoxLeft * size) / 100 + nudge,
				(probe.actualBoundingBoxAscent * size) / 100,
			);
			const { data, width } = pen.getImageData(0, 0, sheet.width, sheet.height);
			const columns = Math.floor(width / CELL);
			const cells: boolean[][] = [];
			let crisp = 0;
			for (let row = 0; row < rows; row++) {
				const line: boolean[] = [];
				for (let column = 0; column < columns; column++) {
					let ink = 0;
					for (let y = 0; y < CELL; y++)
						for (let x = 0; x < CELL; x++) ink += data[((row * CELL + y) * width + column * CELL + x) * 4 + 3] ?? 0;
					ink /= CELL * CELL * 255;
					crisp += Math.abs(ink - 0.5);
					line.push(ink > 0.5);
				}
				cells.push(line);
			}
			return { cells, columns, crisp: crisp / columns };
		};
		type Cell = { x: number; y: number; z: number; letter: number };
		const cells: Cell[] = [];
		let across = 0;
		const graphemes = Intl.Segmenter
			? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (part) => part.segment)
			: [...text];
		const joined = /[\u0600-\u06ff\u0900-\u0dff]/.test(text) ? [text] : graphemes.slice(0, 3);
		joined.forEach((letter, index) => {
			let best = raster(letter, ROWS, 0);
			for (let nudge = 1; nudge < 8; nudge++) {
				const other = raster(letter, ROWS, nudge);
				if (other.crisp > best.crisp) best = other;
			}
			let from = best.columns;
			let to = -1;
			best.cells.forEach((line) =>
				line.forEach((on, column) => {
					if (!on) return;
					from = Math.min(from, column);
					to = Math.max(to, column);
				}),
			);
			if (to < 0) return;
			best.cells.forEach((line, row) =>
				line.forEach((on, column) => {
					if (!on) return;
					for (let z = 0; z < LAYERS; z++)
						cells.push({ x: across + column - from, y: ROWS - 1 - row, z, letter: index });
				}),
			);
			across += to - from + 3;
		});
		across -= 2;
		if (!cells.length) return null;

		const count = cells.length;
		const filled = new Set(cells.map(({ x, y, z }) => `${x},${y},${z}`));
		const home = new Float32Array(count * 3);
		const at = new Float32Array(count * 3);
		const speed = new Float32Array(count * 3);
		const turn = new Float32Array(count * 4);
		const whirl = new Float32Array(count * 3);
		const wait = new Float32Array(count);
		const mode = new Uint8Array(count);
		const luck = new Float32Array(count);
		const data = new Float32Array(count * 12);
		cells.forEach(({ x, y, z, letter }, i) => {
			home.set([x - (across - 1) / 2, y + 0.5, (LAYERS - 1) / 2 - z], i * 3);
			at.set(home.subarray(i * 3, i * 3 + 3), i * 3);
			turn[i * 4 + 3] = 1;
			luck[i] = next();
			if (kit.settled) return;
			mode[i] = 1;
			wait[i] = y * 0.05 + x * 0.012 + letter * 0.12 + z * 0.02 + next() * 0.16;
			at[i * 3 + 1] = y + ROWS + 6 + next() * 8;
			at[i * 3] = (at[i * 3] ?? 0) + (next() - 0.5) * 1.4;
			at[i * 3 + 2] = (at[i * 3 + 2] ?? 0) + (next() - 0.5) * 1.4;
			const lean = next() * 1.6 - 0.8;
			turn.set([Math.sin(lean) * 0.7, Math.sin(lean) * 0.3, Math.sin(lean) * 0.6, Math.cos(lean)], i * 4);
		});

		const corners: number[] = [];
		const faces: number[] = [];
		const ROUND = 0.13;
		const steps = [-0.5, -0.5 + ROUND * 0.35, -0.5 + ROUND, 0.5 - ROUND, 0.5 - ROUND * 0.35, 0.5];
		for (let axis = 0; axis < 3; axis++)
			for (const sign of [-1, 1]) {
				const start = corners.length / 6;
				for (const a of steps)
					for (const b of steps) {
						const point = [0, 0, 0];
						point[axis] = sign * 0.5;
						point[(axis + 1) % 3] = a * sign;
						point[(axis + 2) % 3] = b;
						const inner = point.map((value) => Math.min(0.5 - ROUND, Math.max(ROUND - 0.5, value)));
						const out = point.map((value, i) => value - (inner[i] ?? 0));
						const long = Math.hypot(...out);
						const normal = out.map((value) => value / long);
						corners.push(...inner.map((value, i) => value + (normal[i] ?? 0) * ROUND), ...normal);
					}
				for (let a = 0; a < 5; a++)
					for (let b = 0; b < 5; b++) {
						const i = start + a * 6 + b;
						faces.push(i, i + 6, i + 1, i + 1, i + 6, i + 7);
					}
			}
		const shape = gl.createVertexArray();
		gl.bindVertexArray(shape);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(corners), gl.STATIC_DRAW);
		[0, 1].forEach((place) => {
			gl.enableVertexAttribArray(place);
			gl.vertexAttribPointer(place, 3, gl.FLOAT, false, 24, place * 12);
		});
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
		const cubes = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, cubes);
		gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
		[2, 3, 4].forEach((place) => {
			gl.enableVertexAttribArray(place);
			gl.vertexAttribPointer(place, 4, gl.FLOAT, false, 48, (place - 2) * 16);
			gl.vertexAttribDivisor(place, 1);
		});

		const plastic = program(shaders.cube ?? "", shaders.plastic ?? "");
		const caster = program(shaders.cast ?? "", shaders.none ?? "");
		const floor = program(shaders.floor ?? "", shaders.shadow ?? "");
		const MAP = 1536;
		const depths = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, depths);
		gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, MAP, MAP);
		for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
		for (const way of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, way, gl.NEAREST);
		const target = gl.createFramebuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, target);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depths, 0);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);

		const sun = [-0.42, 0.74, 0.62].map((value) => value / Math.hypot(0.42, 0.74, 0.62));
		const reach = Math.max(across, ROWS) * 1.05 + 5;
		const [sunX = 0, sunY = 0, sunZ = 0] = sun;
		const light = multiply(
			new Float32Array([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -1 / 60, 0, 0, 0, 0, 1]),
			look([sunX * 30, sunY * 30 + ROWS / 2, sunZ * 30], [0, ROWS / 2, 0]),
		);

		let tones: number[][] = [];
		let mood = { sky: [1, 1, 1], floor: [1, 1, 1], dark: [0, 0, 0, 0.3], pool: [0, 0, 0], key: 1, shine: 1 };
		const slot = d.querySelector("[data-pf-scene-slot]") ?? host;
		let area = { x: 0, y: 0, width: 1, height: 1 };
		let bump: { x: number; y: number; age: number } | null = null;

		return {
			resize: () => {
				area = box(slot);
			},
			colours: () => {
				const accent = colour("--pf-accent");
				const text = colour("--pf-text");
				const bg = colour("--pf-bg");
				const pale = (bg[0] + bg[1] + bg[2]) / 3 > 0.25;
				const mix = (a: number[], b: number[], t: number) => a.map((value, i) => value + ((b[i] ?? 0) - value) * t);
				const white = [0.9, 0.9, 0.9];
				const spark = colour("--bl-spark");
				tones = [accent, mix(accent, white, 0.09), mix(accent, [0, 0, 0], 0.14), spark, pale ? text : white];
				mood = pale
					? {
							sky: mix(bg, [1, 1, 1], 0.6),
							floor: mix(mix(bg, accent, 0.18), [0, 0, 0], 0.25),
							dark: [...mix(text, accent, 0.25).map((value) => value * 0.6), 0.34],
							pool: [0, 0, 0],
							key: 0.95,
							shine: 0.9,
						}
					: {
							sky: [0.42, 0.44, 0.5],
							floor: mix([0.05, 0.05, 0.06], accent, 0.12),
							dark: [0, 0, 0, 0.55],
							pool: mix([0.075, 0.078, 0.09], accent, 0.06),
							key: 1.15,
							shine: 1.1,
						};
			},
			press: (x, y) => {
				bump = { x, y, age: 0 };
			},
			draw: ({ time, step, x, y, near, scroll, still, width, height }) => {
				const ratio = area.width / Math.max(1, area.height);
				const drift = still ? 0 : near;
				const swing = -0.5 + ((x / Math.max(1, width)) * 2 - 1) * 0.16 * drift + scroll * 1.1;
				const tilt = 0.2 - ((y / Math.max(1, height)) * 2 - 1) * 0.07 * drift + scroll * 0.35;
				const middle = [0, ROWS * 0.5, 0];
				const eyeAt = (far: number) => [
					Math.sin(swing) * Math.cos(tilt) * far,
					(middle[1] as number) + Math.sin(tilt) * far,
					Math.cos(swing) * Math.cos(tilt) * far,
				];
				const lens = perspective(0.42, ratio, 1, 400);
				let far = 60;
				let view = lens;
				let centre = [0, 0];
				for (let pass = 0; pass < 4; pass++) {
					view = multiply(lens, look(eyeAt(far), middle));
					let [left, right, low, high] = [9, -9, 9, -9];
					for (let corner = 0; corner < 8; corner++) {
						const px = ((corner & 1) * 2 - 1) * (across / 2);
						const py = corner & 2 ? ROWS : 0;
						const pz = ((corner >> 2) * 2 - 1) * (LAYERS / 2);
						const clip = [0, 1, 3].map(
							(row) =>
								(view[row] ?? 0) * px + (view[row + 4] ?? 0) * py + (view[row + 8] ?? 0) * pz + (view[row + 12] ?? 0),
						);
						const deep = clip[2] ?? 1;
						left = Math.min(left, (clip[0] ?? 0) / deep);
						right = Math.max(right, (clip[0] ?? 0) / deep);
						low = Math.min(low, (clip[1] ?? 0) / deep);
						high = Math.max(high, (clip[1] ?? 0) / deep);
					}
					centre = [(left + right) / 2, (low + high) / 2];
					if (pass < 3) far *= Math.max(right - left, high - low) / 1.8;
				}
				const eye = eyeAt(far);
				const scaleX = area.width / width;
				const scaleY = area.height / height;
				const midX = ((area.x + area.width / 2) / width) * 2 - 1;
				const midY = 1 - ((area.y + area.height / 2) / height) * 2;
				const whole = kit.place(
					view,
					scaleX,
					scaleY,
					midX - (centre[0] ?? 0) * scaleX,
					midY - (centre[1] ?? 0) * scaleY,
				);
				const spots = new Float32Array(count * 2);
				for (let i = 0; i < count; i++) {
					const [hx = 0, hy = 0, hz = 0] = home.subarray(i * 3, i * 3 + 3);
					const deep = (whole[3] ?? 0) * hx + (whole[7] ?? 0) * hy + (whole[11] ?? 0) * hz + (whole[15] ?? 0);
					spots[i * 2] =
						((((whole[0] ?? 0) * hx + (whole[4] ?? 0) * hy + (whole[8] ?? 0) * hz + (whole[12] ?? 0)) / deep) * 0.5 +
							0.5) *
						width;
					spots[i * 2 + 1] =
						(0.5 -
							(((whole[1] ?? 0) * hx + (whole[5] ?? 0) * hy + (whole[9] ?? 0) * hz + (whole[13] ?? 0)) / deep) * 0.5) *
						height;
				}
				const unit = area.height / (ROWS + 4);
				if (bump) {
					for (let i = 0; i < count; i++) {
						const dx = (spots[i * 2] ?? 0) - bump.x;
						const dy = bump.y - (spots[i * 2 + 1] ?? 0);
						const off = Math.hypot(dx, dy) / unit;
						if (off > 7.5) continue;
						const force = (1 - off / 7.5) ** 1.5;
						const lucky = luck[i] ?? 0;
						speed[i * 3] = (speed[i * 3] ?? 0) + (dx / unit / (off + 0.6)) * 11 * force + (lucky - 0.5) * 5 * force;
						speed[i * 3 + 1] =
							(speed[i * 3 + 1] ?? 0) + (dy / unit / (off + 0.6)) * 7 * force + (7 + 9 * lucky) * force;
						speed[i * 3 + 2] = (speed[i * 3 + 2] ?? 0) + (0.6 + lucky) * 12 * force;
						for (let axis = 0; axis < 3; axis++)
							whirl[i * 3 + axis] = (((lucky * (17 + axis * 31)) % 1) - 0.5) * 22 * force;
						mode[i] = 2;
						wait[i] = 0.55 + lucky * 0.55 + force * 0.35;
					}
					bump = null;
				}
				if (still) {
					at.set(home);
					for (let i = 0; i < count; i++) turn.set([0, 0, 0, 1], i * 4);
					for (const list of [speed, whirl, mode]) list.fill(0);
				}
				let moving = false;
				const parts = Math.max(1, Math.ceil(step / 0.009));
				const dt = step / parts;
				for (let part = 0; part < parts && !still; part++) {
					for (let i = 0; i < count; i++) {
						const j = i * 3;
						const kind = mode[i];
						const hold = wait[i] ?? 0;
						if (kind === 1) {
							moving = true;
							if (hold > 0) {
								wait[i] = hold - dt;
								continue;
							}
							speed[j + 1] = (speed[j + 1] ?? 0) - 88 * dt;
							at[j + 1] = (at[j + 1] ?? 0) + (speed[j + 1] ?? 0) * dt;
							if ((at[j + 1] ?? 0) <= (home[j + 1] ?? 0)) {
								at[j + 1] = home[j + 1] ?? 0;
								const hit = speed[j + 1] ?? 0;
								speed[j + 1] = -hit * 0.24;
								if (hit > -7) mode[i] = 0;
							}
							const pull = 1 - Math.exp(-dt * 7);
							at[j] = (at[j] ?? 0) + ((home[j] ?? 0) - (at[j] ?? 0)) * pull;
							at[j + 2] = (at[j + 2] ?? 0) + ((home[j + 2] ?? 0) - (at[j + 2] ?? 0)) * pull;
							for (let axis = 0; axis < 3; axis++) turn[i * 4 + axis] = (turn[i * 4 + axis] ?? 0) * (1 - pull);
						} else if (kind === 2) {
							moving = true;
							wait[i] = hold - dt;
							speed[j + 1] = (speed[j + 1] ?? 0) - 46 * dt;
							for (let axis = 0; axis < 3; axis++) at[j + axis] = (at[j + axis] ?? 0) + (speed[j + axis] ?? 0) * dt;
							if ((at[j + 1] ?? 0) < 0.5) {
								at[j + 1] = 0.5;
								speed[j + 1] = Math.abs(speed[j + 1] ?? 0) * 0.42;
								speed[j] = (speed[j] ?? 0) * 0.7;
								speed[j + 2] = (speed[j + 2] ?? 0) * 0.7;
								for (let axis = 0; axis < 3; axis++) whirl[j + axis] = (whirl[j + axis] ?? 0) * 0.6;
							}
							if (hold < 0) mode[i] = 0;
						} else {
							const dx = (spots[i * 2] ?? 0) - x;
							const dy = y - (spots[i * 2 + 1] ?? 0);
							const off = Math.hypot(dx, dy) / unit;
							const press = near * Math.exp(-off * off * 0.085);
							const wantX = (home[j] ?? 0) + (dx / unit / (off + 0.8)) * press * 0.55;
							const wantY = (home[j + 1] ?? 0) + (dy / unit / (off + 0.8)) * press * 0.55;
							const wantZ = (home[j + 2] ?? 0) - press * (1.9 + (luck[i] ?? 0) * 0.7);
							let sum = 0;
							[wantX, Math.max(0.5, wantY), wantZ].forEach((want, axis) => {
								const gap = want - (at[j + axis] ?? 0);
								const fast = ((speed[j + axis] ?? 0) + gap * 150 * dt) * Math.exp(-15 * dt);
								speed[j + axis] = fast;
								at[j + axis] = (at[j + axis] ?? 0) + fast * dt;
								sum += Math.abs(fast) + Math.abs(gap);
							});
							if (sum > 0.02) moving = true;
						}
						const q = i * 4;
						let [qx = 0, qy = 0, qz = 0, qw = 1] = turn.subarray(q, q + 4);
						if (kind !== 1) {
							const pull = kind === 2 ? 0 : 120;
							const drag = Math.exp(-(kind === 2 ? 0.4 : 13) * dt);
							const way = qw < 0 ? -1 : 1;
							const [wx, wy, wz] = [qx, qy, qz].map((value, axis) => {
								const fast = ((whirl[j + axis] ?? 0) - value * way * 2 * pull * dt) * drag;
								whirl[j + axis] = fast;
								return fast * dt * 0.5;
							}) as [number, number, number];
							[qx, qy, qz, qw] = [
								qx + wx * qw + wy * qz - wz * qy,
								qy + wy * qw + wz * qx - wx * qz,
								qz + wz * qw + wx * qy - wy * qx,
								qw - wx * qx - wy * qy - wz * qz,
							];
						}
						const long = Math.hypot(qx, qy, qz, qw) || 1;
						turn.set([qx / long, qy / long, qz / long, qw / long], q);
					}
				}
				for (let i = 0; i < count; i++) {
					const { x: cx, y: cy, z: cz, letter } = cells[i] as Cell;
					const lucky = luck[i] ?? 0;
					const second = letter % 2 === 1;
					const tone =
						lucky > 0.97 ? 3 : lucky > 0.95 ? (second ? 0 : 4) : second ? 4 : lucky > 0.62 ? 1 : lucky > 0.3 ? 0 : 2;
					const paint = tones[tone] ?? [0.5, 0.5, 0.5];
					const off =
						Math.abs((at[i * 3] ?? 0) - (home[i * 3] ?? 0)) +
						Math.abs((at[i * 3 + 1] ?? 0) - (home[i * 3 + 1] ?? 0)) +
						Math.abs((at[i * 3 + 2] ?? 0) - (home[i * 3 + 2] ?? 0));
					data.set(at.subarray(i * 3, i * 3 + 3), i * 12);
					data[i * 12 + 3] = 0.975;
					data.set(turn.subarray(i * 4, i * 4 + 4), i * 12 + 4);
					for (let axis = 0; axis < 3; axis++)
						data[i * 12 + 4 + axis] = (data[i * 12 + 4 + axis] ?? 0) + (((lucky * (13 + axis * 29)) % 1) - 0.5) * 0.034;
					data.set(paint, i * 12 + 8);
					data[i * 12 + 11] = filled.has(`${cx},${cy},${cz}`) ? Math.max(0, 1 - off * 2.5) : 0;
				}
				gl.bindVertexArray(shape);
				gl.bindBuffer(gl.ARRAY_BUFFER, cubes);
				gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
				const [wide, tall] = [gl.drawingBufferWidth, gl.drawingBufferHeight];
				gl.enable(gl.DEPTH_TEST);
				gl.enable(gl.CULL_FACE);
				gl.disable(gl.BLEND);
				gl.bindFramebuffer(gl.FRAMEBUFFER, target);
				gl.viewport(0, 0, MAP, MAP);
				gl.clear(gl.DEPTH_BUFFER_BIT);
				gl.useProgram(caster.program);
				gl.uniformMatrix4fv(caster.at("light"), false, light);
				gl.drawElementsInstanced(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0, count);
				gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				gl.viewport(0, 0, wide, tall);
				gl.clearColor(0, 0, 0, 0);
				gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, depths);
				gl.useProgram(plastic.program);
				gl.uniformMatrix4fv(plastic.at("view"), false, whole);
				gl.uniformMatrix4fv(plastic.at("light"), false, light);
				gl.uniform3fv(plastic.at("eye"), eye);
				gl.uniform3fv(plastic.at("sun"), sun);
				gl.uniform3fv(plastic.at("sky"), mood.sky);
				gl.uniform3fv(plastic.at("floor_"), mood.floor);
				gl.uniform1f(plastic.at("key"), mood.key);
				gl.uniform1f(plastic.at("shine"), mood.shine);
				gl.drawElementsInstanced(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0, count);
				gl.enable(gl.BLEND);
				gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
				gl.disable(gl.CULL_FACE);
				gl.depthMask(false);
				gl.useProgram(floor.program);
				gl.uniformMatrix4fv(floor.at("view"), false, whole);
				gl.uniformMatrix4fv(floor.at("light"), false, light);
				gl.uniform2f(floor.at("size"), reach * 0.94, reach * 0.8);
				gl.uniform4fv(floor.at("dark"), mood.dark);
				gl.uniform3fv(floor.at("pool"), mood.pool);
				gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
				gl.depthMask(true);
				return moving || time < 0.5;
			},
		};
	});

export const BALOK_SCENE = { run, shaders: SHADERS };
