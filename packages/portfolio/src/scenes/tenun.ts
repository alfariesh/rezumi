import type { SceneRunner } from "./stage";
import { glsl } from "./glsl";

/** From a place in CSS pixels (z towards the reader) to the canvas, seen from an eye in front of the cloth. */
const VIEW = glsl`
	uniform vec2 size;
	uniform vec3 eye;
	vec4 seen(vec3 p) {
		float far = 1. - p.z / eye.z;
		vec2 at = eye.xy + (p.xy - eye.xy) / far;
		vec2 n = at / size * 2. - 1.;
		return vec4(vec2(n.x, -n.y) * far, -p.z / 900. * far, far);
	}
`;

/** The hall the cloth hangs in: one lamp above the left, a pool of its light on the cloth, and the folds' own shade. */
const LAMP = glsl`
	uniform vec4 pool;
	uniform float top;
	const vec3 lamp = vec3(-.5, -.6, .62);
	float reach(vec3 p) {
		vec2 off = (p.xy - pool.xy) / pool.z;
		float deep = mix(.4, 1., smoothstep(-38., 24., p.z));
		return mix(pool.w, 1.12, exp(-dot(off, off))) * deep * mix(.3, 1., smoothstep(0., 44., p.y - top));
	}
	float hash(vec2 p) {
		p = fract(p * vec2(123.34, 456.21));
		p += dot(p, p + 45.32);
		return fract(p.x * p.y);
	}
	vec3 screen(vec3 c) {
		c = c / (1. + max(max(c.r, max(c.g, c.b)) - .85, 0.) * .8);
		return mix(12.92 * c, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c));
	}
`;

const SHADERS = {
	cloth: glsl`
		${VIEW}
		layout(location = 0) in vec3 place;
		layout(location = 1) in vec3 facing;
		layout(location = 2) in vec2 crossing;
		uniform vec3 move;
		out vec3 spot;
		out vec3 turn;
		out vec2 knot;
		void main() {
			spot = place;
			turn = facing;
			knot = crossing;
			gl_Position = seen(place + move);
		}
	`,
	// What the cloth keeps from the lamp: laid down several times, each a little further out.
	shade: glsl`
		precision mediump float;
		uniform float dark;
		out vec4 colour;
		void main() {
			colour = vec4(0., 0., 0., dark);
		}
	`,
	// The cloth itself, thread by thread: warp runs down, weft across, and a figure is a weft that floats over the warp.
	// Each crossing is three threads wide, or two where three would be too fine for the screen and blur into a grid.
	weave: glsl`
		precision highp float;
		in vec3 spot;
		in vec3 turn;
		in vec2 knot;
		uniform sampler2D motif;
		uniform vec3 yarn[5];
		uniform float rows;
		uniform float side;
		uniform float threads;
		${LAMP}
		out vec4 colour;
		int read(vec2 c) {
			float edge = side - abs(c.x - 23.5);
			if (side > 0. && edge < 6.) return edge < 1. ? 3 : edge < 2. ? 2 : edge < 3. ? 3 : edge < 5. ? 4 : 2;
			float row = c.y < rows ? c.y : rows - 12. + mod(c.y - rows, 12.);
			return int(texelFetch(motif, ivec2(mod(c.x, 48.), max(row, 0.)), 0).r * 255. + .5);
		}
		void main() {
			vec2 thread = knot * threads;
			vec2 which = floor(thread);
			vec2 within = fract(thread) - .5;
			float fine = 1. - smoothstep(.34, .85, max(fwidth(thread.x), fwidth(thread.y)));
			// Dyed yarn is never quite in line (ikat); gold is laid in by hand, crossing by crossing (songket).
			float slip = (hash(vec2(which.y, 7.)) - .5) * .7;
			int dyed = read(floor(vec2(knot.x + slip, knot.y)));
			int laid = read(floor(knot));
			int kind = laid == 2 || dyed == 2 ? laid : dyed;
			bool across = kind > 0 ? mod(which.x + which.y * 2., 6.) > .5 : mod(which.x + which.y, 2.) > .5;
			vec3 tint = across ? (kind > 0 ? yarn[kind] : mix(yarn[0], yarn[3], .3)) : yarn[0];
			tint *= .88 + .24 * hash(across ? vec2(which.y, 3.) : vec2(which.x, 5.));
			float over = across ? within.y : within.x;
			float along = across ? within.x : within.y;
			vec3 fold = normalize(turn);
			vec3 n = normalize(fold + (across ? vec3(along * .6, over * 1.7, 0.) : vec3(over * 1.7, along * .6, 0.)) * fine);
			vec3 light = normalize(lamp);
			float lit = max(dot(n, light), 0.);
			float body = max(dot(fold, light), 0.);
			float gap = mix(.86, mix(.38, 1.06, smoothstep(.5, .2, abs(over))), fine);
			vec3 c = tint * (.1 + 1.35 * mix(body, lit, .6)) * gap;
			vec3 mid = normalize(light + vec3(0., 0., 1.));
			vec3 way = normalize(vec3(fold.z, 0., -fold.x));
			float lean = dot(way, mid) + (hash(which) - .5) * .16 * fine;
			float gleam = pow(max(1. - lean * lean, 0.), 90.);
			float glow = pow(max(1. - lean * lean, 0.), 14.);
			if (kind == 2 && across) c = c * .72 + (tint * .75 + .25) * (gleam * .95 + glow * .3) * (.35 + .8 * lit) * gap;
			else c += (tint * .7 + .06) * glow * .22 * lit * gap;
			c *= reach(spot);
			colour = vec4(screen(c), 1.);
		}
	`,
	// The fringe: the warp ends, twisted together and knotted. One strip each, bent by how far it swings.
	fringe: glsl`
		${VIEW}
		layout(location = 0) in vec3 root;
		layout(location = 1) in vec4 cord;
		uniform float thick;
		out vec3 spot;
		out vec3 strand;
		void main() {
			float t = float(gl_VertexID >> 1) / 9.;
			float s = float(gl_VertexID & 1) * 2. - 1.;
			float knot = exp(-pow((t - .16) / .07, 2.));
			float wide = thick * (.42 + knot * .34 + smoothstep(.2, 1., t) * .5);
			float swing = cord.y * t * t;
			spot = root + vec3(swing + s * wide, t * cord.x - abs(swing) * .2 * t, cord.z * t * t + 1.5);
			strand = vec3(s, t, cord.w);
			gl_Position = seen(spot);
		}
	`,
	thread: glsl`
		precision highp float;
		in vec3 spot;
		in vec3 strand;
		uniform vec3 yarn[5];
		${LAMP}
		out vec4 colour;
		void main() {
			float kind = floor(strand.z);
			float seed = fract(strand.z);
			vec3 tint = yarn[int(kind)];
			float s = strand.x;
			float t = strand.y;
			float twist = sin((t * 15. + s * 1.6 + seed * 6.) * 2.) * .5 + .5;
			float loose = abs(fract(s * 1.9 + seed + sin(t * 4. + seed * 6.) * .22) - .5) * 2.;
			float line = mix(twist, loose, smoothstep(.22, .42, t));
			float round_ = sqrt(max(1. - s * s, 0.));
			float knot = exp(-pow((t - .16) / .06, 2.));
			vec3 c = tint * (.22 + .95 * round_ * max(.5 - s * .5, .25)) * mix(.45, 1.1, line) * (1. + knot * .35);
			if (kind == 2.) c += tint * pow(line, 5.) * .5 * round_;
			float a = smoothstep(1., .72, abs(s)) * smoothstep(1., .93 - .3 * loose, t);
			colour = vec4(screen(c * reach(spot)), 1.) * a;
		}
	`,
};

const run: SceneRunner = (d, stage, shaders, settled) =>
	stage(d, settled, ({ gl, host, program, colour, box, random, ...kit }) => {
		const slot = d.querySelector<HTMLElement>("[data-pf-scene-slot]") ?? host;
		const next = random(host.dataset.pfScene || "Rezumi");
		const cloth = program(shaders.cloth ?? "", shaders.weave ?? "");
		const shade = program(shaders.cloth ?? "", shaders.shade ?? "");
		const fringe = program(shaders.fringe ?? "", shaders.thread ?? "");
		const phases = Array.from({ length: 6 }, () => next() * 6.283);

		const lines = (slot.dataset.motif ?? "0").split(" ");
		const half = lines[0]?.length ?? 1;
		const cells = new Uint8Array(half * 2 * lines.length);
		lines.forEach((line, row) => {
			for (let i = 0; i < half; i++) {
				const yarn = Number(line[i] ?? 0);
				cells[row * half * 2 + i] = yarn;
				cells[row * half * 2 + half * 2 - 1 - i] = yarn;
			}
		});
		const motif = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, motif);
		gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, half * 2, lines.length, 0, gl.RED, gl.UNSIGNED_BYTE, cells);
		for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
			gl.texParameteri(gl.TEXTURE_2D, side, gl.NEAREST);

		const sheet = gl.createVertexArray();
		const mesh = gl.createBuffer();
		const faces = gl.createBuffer();
		const cords = gl.createVertexArray();
		const ends = gl.createBuffer();
		const wire = (sizes: number[], each: number) => {
			const stride = sizes.reduce((sum, count) => sum + count, 0) * 4;
			let from = 0;
			sizes.forEach((count, place) => {
				gl.enableVertexAttribArray(place);
				gl.vertexAttribPointer(place, count, gl.FLOAT, false, stride, from);
				gl.vertexAttribDivisor(place, each);
				from += count * 4;
			});
		};
		gl.bindVertexArray(sheet);
		gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
		wire([3, 3, 2], 0);
		gl.bindVertexArray(cords);
		gl.bindBuffer(gl.ARRAY_BUFFER, ends);
		wire([3, 4], 1);

		let area = { x: 0, y: 0, width: 1, height: 1 };
		let across = 2;
		let down = 2;
		let indices = 0;
		let gapX = 1;
		let gapY = 1;
		let left = 0;
		let crossing = 8;
		let bleed = true;
		let points = new Float32Array(0);
		let push = new Float32Array(0);
		let speed = new Float32Array(0);
		let tassels: { at: number; long: number; swing: number; rate: number; kind: number }[] = [];
		let hung = new Float32Array(0);
		let yarns = new Float32Array(15);
		let night = 1;
		let wind = kit.settled ? 0 : 1;
		let drift = 0;
		let lastScroll = 0;
		let landed = kit.settled;

		const step = (seconds: number, time: number, x: number, y: number, near: number) => {
			const column = (x - left) / gapX;
			const row = (y - area.y) / gapY;
			for (let j = 1; j < down; j++)
				for (let i = 0; i < across; i++) {
					const at = j * across + i;
					const own = push[at] ?? 0;
					const around =
						(push[i > 0 ? at - 1 : at] ?? 0) +
						(push[i < across - 1 ? at + 1 : at] ?? 0) +
						(push[at - across] ?? 0) +
						(push[j < down - 1 ? at + across : at] ?? 0) -
						own * 4;
					let force = around * 760 - own * 5 - (speed[at] ?? 0) * 1.25;
					if (near > 0.01) {
						const off = (i - column) ** 2 + (j - row) ** 2;
						if (off < 90) force -= (own + 46) * Math.exp(-off / 16) * 90 * near;
					}
					if (wind > 0.01)
						force +=
							wind *
							(j / down) *
							(Math.sin(i * 0.11 - time * 2.3 + (phases[0] ?? 0)) * 190 +
								Math.sin(i * 0.27 - time * 3.9 + j * 0.12) * 120);
					speed[at] = (speed[at] ?? 0) + force * seconds;
				}
			for (let at = across; at < push.length; at++) push[at] = (push[at] ?? 0) + (speed[at] ?? 0) * seconds;
		};

		const drape = (open: number) => {
			const calm = Math.min(1, Math.max(0.55, area.width / 1100));
			const [p0 = 0, p1 = 0, p2 = 0, p3 = 0, p4 = 0] = phases;
			const height = (down - 1) * gapY;
			for (let j = 0; j < down; j++) {
				const fall = j / (down - 1);
				const slack = (0.42 + 0.58 * fall) * calm;
				for (let i = 0; i < across; i++) {
					const x = left + i * gapX;
					const at = (j * across + i) * 8;
					points[at] = x;
					points[at + 1] = area.y + fall * height + fall * Math.sin(x / 190 + p3) * 5 - (1 - open) * (height + 90);
					points[at + 2] =
						slack *
							(23 * Math.sin(x / (52 * calm) + p0 + fall * 0.7 + drift) +
								15 * Math.sin(x / (31 * calm) + p1 - fall * 1.1 - drift * 0.7) +
								8 * Math.sin(x / (87 * calm) + p2 + fall * 1.7) +
								4 * Math.sin(x / 19 + p4 + fall * 5)) +
						(push[j * across + i] ?? 0);
				}
			}
			for (let j = 0; j < down; j++)
				for (let i = 0; i < across; i++) {
					const z = (column: number, row: number) =>
						points[
							(Math.min(down - 1, Math.max(0, row)) * across + Math.min(across - 1, Math.max(0, column))) * 8 + 2
						] ?? 0;
					const at = (j * across + i) * 8;
					const nx = (z(i - 1, j) - z(i + 1, j)) / (2 * gapX);
					const ny = (z(i, j - 1) - z(i, j + 1)) / (2 * gapY);
					const size = Math.hypot(nx, ny, 1);
					points[at + 3] = nx / size;
					points[at + 4] = ny / size;
					points[at + 5] = 1 / size;
				}
		};

		return {
			resize: () => {
				area = box(slot);
				bleed = area.width >= host.clientWidth - 4;
				crossing = Math.min(8.4, Math.max(5.4, area.width / (bleed ? 168 : 84)), Math.max(5.4, area.height / 62));
				const over = bleed ? 90 : 0;
				left = area.x - over;
				const wide = area.width + over * 2;
				across = Math.min(150, Math.max(24, Math.round(wide / 11)));
				down = Math.min(60, Math.max(16, Math.round(area.height / 11)));
				gapX = wide / (across - 1);
				gapY = area.height / (down - 1);
				points = new Float32Array(across * down * 8);
				push = new Float32Array(across * down);
				speed = new Float32Array(across * down);
				const middle = area.x + area.width / 2;
				for (let j = 0; j < down; j++)
					for (let i = 0; i < across; i++) {
						const at = (j * across + i) * 8;
						points[at + 6] = (left + i * gapX - middle) / crossing + half;
						points[at + 7] = ((down - 1 - j) * gapY) / crossing;
					}
				const order = new Uint16Array((across - 1) * (down - 1) * 6);
				let fill = 0;
				for (let j = 0; j < down - 1; j++)
					for (let i = 0; i < across - 1; i++) {
						const at = j * across + i;
						order.set([at, at + across, at + 1, at + 1, at + across, at + across + 1], fill);
						fill += 6;
					}
				indices = fill;
				const every = crossing * 1.75;
				tassels = Array.from({ length: Math.floor(wide / every) }, (_, i) => ({
					at: Math.min(across - 1.001, ((i + 0.5) * every) / gapX),
					long: crossing * (6.6 + next() * 0.7),
					swing: 0,
					rate: 0,
					kind: (i % 4 === 1 ? 2 : i % 4 === 3 ? 1 : 0) + next() * 0.98,
				}));
				hung = new Float32Array(tassels.length * 7);
				gl.bindVertexArray(sheet);
				gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
				gl.bufferData(gl.ARRAY_BUFFER, points.byteLength, gl.DYNAMIC_DRAW);
				gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, order, gl.STATIC_DRAW);
				gl.bindBuffer(gl.ARRAY_BUFFER, ends);
				gl.bufferData(gl.ARRAY_BUFFER, hung.byteLength, gl.DYNAMIC_DRAW);
			},
			colours: () => {
				const paper = colour("--pf-bg");
				night = (paper[0] + paper[1] + paper[2]) / 3 < 0.2 ? 1 : 0;
				yarns = new Float32Array(
					["--tn-ground", "--tn-cotton", "--tn-gold", "--tn-dark", "--tn-bright"].flatMap((name) => colour(name)),
				);
			},
			press: (x, y) => {
				const [column, row] = [(x - left) / gapX, (y - area.y) / gapY];
				for (let j = 1; j < down; j++)
					for (let i = 0; i < across; i++) {
						const off = (i - column) ** 2 + (j - row) ** 2;
						const at = j * across + i;
						if (off < 160) speed[at] = (speed[at] ?? 0) - 900 * Math.exp(-off / 26);
					}
			},
			draw: ({ time, step: seconds, x, y, near, scroll, still, width, height }) => {
				const open = still ? 1 : Math.min(1, Math.max(0, (time - 0.1) / 1.25));
				const lowered = 1 - (1 - open) ** 3;
				if (!landed && open > 0.7) {
					landed = true;
					for (let i = 0; i < across; i++)
						for (let j = Math.floor(down * 0.5); j < down; j++)
							speed[j * across + i] =
								(speed[j * across + i] ?? 0) + (j / down) * 260 * Math.sin(i * 0.16 + (phases[5] ?? 0));
				}
				wind = Math.min(1.3, wind * Math.exp(-seconds * 0.42) + Math.abs(scroll - lastScroll) * 6);
				lastScroll = scroll;
				drift += wind * seconds * 0.35;
				const turns = seconds > 0 ? Math.max(1, Math.round(seconds * 75)) : 0;
				for (let i = 0; i < turns; i++) step(seconds / turns, time, x, y, near);
				drape(lowered);

				let liveliest = 0;
				const hem = (down - 1) * across;
				tassels.forEach((tassel, i) => {
					const column = Math.floor(tassel.at);
					const share = tassel.at - column;
					const [a, b] = [(hem + column) * 8, (hem + column + 1) * 8];
					const mix = (part: number) => (points[a + part] ?? 0) * (1 - share) + (points[b + part] ?? 0) * share;
					const blow = (speed[hem + column] ?? 0) * (1 - share) + (speed[hem + column + 1] ?? 0) * share;
					const lean = mix(3) * 9;
					tassel.rate += ((lean - tassel.swing) * 46 - tassel.rate * 3.4 + blow * 2.2) * seconds;
					tassel.swing += tassel.rate * seconds;
					if (still) tassel.swing = lean;
					liveliest = Math.max(liveliest, Math.abs(tassel.rate));
					hung.set([mix(0), mix(1) - 3, mix(2), tassel.long, tassel.swing, mix(4) * -14, tassel.kind], i * 7);
				});
				for (let at = 0; at < speed.length; at += 3) liveliest = Math.max(liveliest, Math.abs(speed[at] ?? 0));

				gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
				gl.bufferSubData(gl.ARRAY_BUFFER, 0, points);
				gl.bindBuffer(gl.ARRAY_BUFFER, ends);
				gl.bufferSubData(gl.ARRAY_BUFFER, 0, hung);

				const ratio = gl.drawingBufferHeight / Math.max(1, height);
				gl.disable(gl.SCISSOR_TEST);
				gl.clearColor(0, 0, 0, 0);
				gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
				gl.enable(gl.SCISSOR_TEST);
				gl.scissor(0, 0, gl.drawingBufferWidth, Math.max(0, Math.round((height - area.y) * ratio)));
				gl.enable(gl.BLEND);
				gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
				const eye = [area.x + area.width / 2, area.y + area.height * 0.45, 1500];
				const set = (part: ReturnType<typeof program>) => {
					gl.useProgram(part.program);
					gl.uniform2f(part.at("size"), width, height);
					gl.uniform3fv(part.at("eye"), eye);
					gl.uniform3f(part.at("move"), 0, 0, 0);
					gl.uniform1f(part.at("top"), area.y);
					gl.uniform4f(
						part.at("pool"),
						area.x + area.width * 0.36,
						area.y + area.height * 0.42,
						Math.max(area.width * 0.52, 420),
						night ? 0.34 : 0.7,
					);
					gl.uniform3fv(part.at("yarn"), yarns);
				};
				gl.disable(gl.DEPTH_TEST);
				gl.bindVertexArray(sheet);
				set(shade);
				gl.uniform1f(shade.at("dark"), night ? 0.055 : 0.028);
				for (let i = 0; i < 9; i++) {
					gl.uniform3f(shade.at("move"), 5 + i * 1.6, 7 + i * 4.2, -10);
					gl.drawElements(gl.TRIANGLES, indices, gl.UNSIGNED_SHORT, 0);
				}
				gl.enable(gl.DEPTH_TEST);
				gl.bindVertexArray(cords);
				set(fringe);
				gl.uniform1f(fringe.at("thick"), crossing * 0.82);
				gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 20, tassels.length);
				gl.bindVertexArray(sheet);
				set(cloth);
				gl.bindTexture(gl.TEXTURE_2D, motif);
				gl.uniform1f(cloth.at("rows"), lines.length);
				gl.uniform1f(cloth.at("side"), bleed ? 0 : area.width / crossing / 2);
				gl.uniform1f(cloth.at("threads"), (crossing * gl.drawingBufferWidth) / host.clientWidth < 8.5 ? 2 : 3);
				gl.drawElements(gl.TRIANGLES, indices, gl.UNSIGNED_SHORT, 0);
				return open < 1 || wind > 0.02 || liveliest > 1.2;
			},
			stop: () => gl.deleteTexture(motif),
		};
	});

/** Tenun's scene: a cloth on the loom's bar, woven thread by thread from the motif the page wrote down for it. */
export const TENUN_SCENE = { run, shaders: SHADERS };
