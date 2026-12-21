import type { SceneRunner } from "./stage";
import { glsl } from "./glsl";

/**
 * The land: a height map made from the person's name, the wind that slowly moves it, the hill that rises under the
 * pointer and the rings a press sends out.
 */
const LAND = glsl`
	uniform sampler2D map;
	uniform float rise;
	uniform float drift;
	uniform vec4 hill;
	uniform vec4 ring;
	uniform vec2 extent;
	uniform vec2 shore;
	float land(vec2 p) {
		vec2 uv = p / extent * .5 + .5;
		vec2 h = texture(map, uv).rg;
		float height = mix(h.r, h.g, drift);
		vec2 to = p - hill.xy;
		height += hill.z * exp(-dot(to, to) / (hill.w * hill.w));
		float away = length(p - ring.xy);
		height += ring.w * exp(-pow((away - ring.z) * 1.9, 2.)) * smoothstep(6., 1., ring.z);
		// The coast: the land sinks towards its edge, along a line the land itself bends.
		vec2 out_ = p / shore;
		height -= smoothstep(.62, 1.16, length(out_) + (h.g - .5) * .34) * 1.25;
		return height * rise;
	}
`;

const SHADERS = {
	sheet: glsl`
		uniform mat4 view;
		uniform vec2 reach;
		uniform float level;
		uniform float lift;
		invariant gl_Position;
		out vec3 world;
		void main() {
			vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
			world = vec3(p.x * reach.x, level * lift, p.y * reach.y);
			gl_Position = view * vec4(world, 1.);
		}
	`,
	// Only which sheet is on top where, so the drawing that follows spends nothing on paper that is covered.
	solid: glsl`
		precision highp float;
		${LAND}
		in vec3 world;
		uniform float level;
		void main() {
			float h = land(world.xz) - level;
			if (h < max(fwidth(h) * .75, .0004)) discard;
		}
	`,
	paper: glsl`
		precision highp float;
		${LAND}
		in vec3 world;
		uniform float level;
		uniform float gap;
		uniform float count;
		uniform float lift;
		uniform float thick;
		uniform vec3 eye;
		uniform vec3 sun;
		uniform vec3 low;
		uniform vec3 mid;
		uniform vec3 high;
		uniform vec3 core;
		uniform vec3 shade;
		uniform vec4 shadow;
		out vec4 colour;
		float grain(vec2 p) { return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }
		void main() {
			vec2 p = world.xz;
			// The page under the model takes its shadow, and nothing else.
			if (level < 0.) {
				float dark = 0.;
				for (float i = 0.; i < 5.; i++) {
					float over = land(p + sun.xz / sun.y * lift * (.03 + i * gap)) - i * gap;
					dark = max(dark, smoothstep(-.05 - i * .035, .05 + i * .035, over) * (1. - i * .12));
				}
				colour = vec4(shadow.rgb, 1.) * dark * shadow.a;
				return;
			}
			float h = land(p) - level;
			if (h < -gap * 1.5) discard;
			float soft = max(fwidth(h) * .75, .0004);
			float top = smoothstep(-soft, soft, h);
			// The cut edge of the sheet, seen from here: where the paper's own thickness still covers what is below.
			vec3 v = eye - world;
			vec2 slope = v.xz / v.y;
			float under = land(p - slope * thick) - level;
			float wall = smoothstep(-soft, soft, max(under, land(p - slope * thick * .5) - level));
			float a = max(top, wall);
			if (a < .004) discard;
			// How steep the land is here: it turns a difference in height into a distance on the sheet.
			float steep = max(fwidth(h) / max(length(fwidth(p)), .00001), .07);
			// Shadows from the sheets above, softer the higher the sheet that casts them.
			vec2 towards = sun.xz / sun.y * lift;
			float lit = 1.;
			for (float i = 1.; i < 7.; i++) {
				float up = i * gap;
				if (level + up > count * gap) break;
				float over = land(p + towards * up) - level - up;
				float blur = .025 + .035 * i;
				lit *= 1. - smoothstep(-blur, blur, over / steep) * .9;
			}
			// The corner where the next sheet stands on this one.
			float corner = 1. - .4 * exp(min(h - gap, 0.) / steep * 9.) * step(level + gap * 1.5, count * gap);
			float t = clamp(level / (count * gap) * 1.5, 0., 1.);
			vec3 base = t < .5 ? mix(low, mid, t * 2.) : mix(mid, high, t * 2. - 1.);
			float speck = grain(gl_FragCoord.xy) - .5;
			vec3 face = base * mix(shade, vec3(1.), lit) * corner;
			face *= 1. + speck * .035;
			vec3 side = mix(base, core, .55) * mix(shade, vec3(1.), .75);
			// A thin lit lip where the top meets the cut.
			vec3 c = mix(side, face, top);
			c += core * smoothstep(soft * 3.5, 0., abs(h - soft)) * .1 * lit * top;
			colour = vec4(mix(12.92 * c, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c)), 1.) * a;
		}
	`,
};

const run: SceneRunner = (d, stage, shaders, settled) =>
	stage(
		d,
		settled,
		({ gl, host, box, program, colour, random, multiply, look, perspective, ...kit }) => {
			const next = random(host.dataset.pfScene || "Rezumi");
			const SIZE = 320;
			const SHEETS = 13;
			const GAP = 1 / SHEETS;
			const LIFT = 2;
			const DEEP = 3.8;
			const FAR = 13;
			const LENS = 0.5;
			const EXTENT = [12, 6.5];
			const lattice = new Float32Array(256 * 256).map(() => next());
			const value = (x: number, y: number) => {
				const [ix, iy] = [Math.floor(x), Math.floor(y)];
				const [fx, fy] = [x - ix, y - iy];
				const [sx, sy] = [fx * fx * fx * (fx * (fx * 6 - 15) + 10), fy * fy * fy * (fy * (fy * 6 - 15) + 10)];
				const pick = (a: number, b: number) => lattice[((iy + b) & 255) * 256 + ((ix + a) & 255)] ?? 0;
				const [a, b] = [pick(0, 0) + (pick(1, 0) - pick(0, 0)) * sx, pick(0, 1) + (pick(1, 1) - pick(0, 1)) * sx];
				return a + (b - a) * sy;
			};
			const hills = (x: number, y: number) => {
				let [sum, weight, scale] = [0, 0.74, 1];
				for (let octave = 0; octave < 3; octave++) {
					sum += value(x * scale + octave * 17.3, y * scale + octave * 9.1) * weight;
					weight *= 0.28;
					scale *= 2.03;
				}
				return sum;
			};
			const heights = new Float32Array(SIZE * SIZE * 2);
			const peaks = [0, 1, 2].map((i) => [
				(i - 1) * 3.6 + (next() - 0.5) * 2.6,
				-0.4 - next() * 1.7,
				1.1 + next() * 1,
				0.4 + next() * 0.4,
			]);
			for (let row = 0; row < SIZE; row++)
				for (let column = 0; column < SIZE; column++) {
					const x = ((column + 0.5) / SIZE - 0.5) * 2 * (EXTENT[0] ?? 1);
					const y = ((row + 0.5) / SIZE - 0.5) * 2 * (EXTENT[1] ?? 1);
					for (let turn = 0; turn < 2; turn++) {
						const bend = turn * 0.55;
						const warp = hills(x * 0.3 + 40, y * 0.3 + bend) - 0.5;
						let height =
							hills(x * 0.42 + warp * 1.8 + bend * 0.5, y * 0.42 - warp * 1.4 + 80 + bend * 0.3) * 0.98 - 0.2;
						for (const [px = 0, py = 0, wide = 1, tall = 0] of peaks)
							height += tall * Math.exp(-((x - px) ** 2 + (y - py) ** 2 * 1.4) / (wide * wide * 1.3));
						heights[(row * SIZE + column) * 2 + turn] = height;
					}
				}
			const [least, most] = heights.reduce(
				([a, b], part) => [Math.min(a, part), Math.max(b, part)] as [number, number],
				[9, -9] as [number, number],
			);
			for (let i = 0; i < heights.length; i++)
				heights[i] = (((heights[i] ?? 0) - least) / (most - least)) * 1.04 + 0.05;
			const map = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, map);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, SIZE, SIZE, 0, gl.RG, gl.FLOAT, heights);
			for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
				gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
			for (const way of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, way, gl.LINEAR);
			gl.bindVertexArray(gl.createVertexArray());
			const solid = program(shaders.sheet ?? "", shaders.solid ?? "");
			const paper = program(shaders.sheet ?? "", shaders.paper ?? "");
			let tones: Record<string, number[]> = {};
			let shadow = [0, 0, 0, 0];
			const ring = [0, 0, 9, 0];
			let hill = 0;
			const slot = d.querySelector("[data-pf-scene-slot]") ?? host;
			let area = { x: 0, y: 0, width: 1, height: 1 };

			return {
				resize: () => {
					area = box(slot);
				},
				colours: () => {
					const mix = (a: number[], b: number[], t: number) => a.map((part, i) => part + ((b[i] ?? 0) - part) * t);
					tones = {
						low: colour("--kt-low"),
						mid: colour("--kt-mid"),
						high: colour("--kt-high"),
						core: colour("--kt-core"),
					};
					const [red, green, blue] = colour("--pf-bg");
					const night = red + green + blue < 0.6;
					shadow = night ? [0, 0, 0, 0.6] : [0.04, 0.04, 0.09, 0.3];
					tones.shade = mix(night ? [0.2, 0.21, 0.27] : [0.4, 0.41, 0.52], tones.mid ?? [], 0.16);
				},
				press: (x, y) => {
					ring[3] = 0.17;
					ring[2] = 0;
					ring[1] = y;
					ring[0] = x;
					hill = -1;
				},
				draw: ({ time, step, x, y, near, scroll, still, width, height }) => {
					const opened = kit.settled ? 1 : Math.min(1, time / 2.6);
					const rise = 1 - (1 - opened) ** 4;
					const across = (x / Math.max(1, width)) * 2 - 1;
					const tilt = 0.6 + scroll * 0.6 + (1 - rise) * 0.14;
					const sway = near * across * 0.09;
					const eye = [
						Math.sin(sway) * FAR * Math.cos(tilt),
						Math.sin(tilt) * FAR,
						Math.cos(tilt) * Math.cos(sway) * FAR,
					];
					const camera = look(eye, [0, 0, 0]);
					const ratio = width / Math.max(1, height);
					const lens = multiply(perspective(LENS, ratio, 0.5, 60), camera);
					const clip = (py: number, pz: number) =>
						((lens[5] ?? 0) * py + (lens[9] ?? 0) * pz + (lens[13] ?? 0)) /
						((lens[7] ?? 0) * py + (lens[11] ?? 0) * pz + (lens[15] ?? 0));
					const [low, high] = [clip(0, DEEP * 1.02), clip(LIFT * 0.62, -DEEP * 0.72)];
					const size = ((area.height / height) * 2) / (high - low);
					const lower = 1 - ((area.y + area.height) / height) * 2 - low * size;
					const middle = ((area.x + area.width / 2) / width) * 2 - 1;
					const view = kit.place(lens, size, size, middle, lower);
					const half = Math.max(2.2, (FAR * Math.tan(LENS / 2) * ratio * area.width) / width / size);
					const ground = (px: number, py: number): [number, number] => {
						const nx = ((px / width) * 2 - 1 - middle) / size;
						const ny = (1 - (py / height) * 2 - lower) / size;
						const reach = Math.tan(LENS / 2);
						const [dx = 0, dy = 0, dz = 0] = [0, 4, 8].map(
							(axis) =>
								nx * reach * ratio * (camera[axis] ?? 0) +
								ny * reach * (camera[axis + 1] ?? 0) -
								(camera[axis + 2] ?? 0),
						);
						const along = dy < -0.05 ? ((eye[1] ?? 0) - 0.5) / -dy : 40;
						return [(eye[0] ?? 0) + dx * along, (eye[2] ?? 0) + dz * along];
					};
					if (hill === -1) {
						[ring[0], ring[1]] = ground(ring[0] ?? 0, ring[1] ?? 0);
						hill = 0;
					}
					if (still) ring[2] = 9;
					if ((ring[2] ?? 9) < 7) ring[2] = (ring[2] ?? 0) + step * 4.6;
					const [hx, hz] = ground(x, y);
					const sunAngle = -2.35 + (kit.settled ? 0 : (1 - rise) * -0.9) + near * across * 0.5;
					const sun = [Math.cos(sunAngle) * 0.8, 0.62, Math.sin(sunAngle) * 0.5];
					gl.clearColor(0, 0, 0, 0);
					gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
					gl.enable(gl.DEPTH_TEST);
					gl.depthFunc(gl.LEQUAL);
					gl.enable(gl.BLEND);
					gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
					for (const pass of [solid, paper]) {
						const first = pass === solid;
						gl.useProgram(pass.program);
						gl.colorMask(!first, !first, !first, !first);
						gl.depthMask(first);
						gl.uniformMatrix4fv(pass.at("view"), false, view);
						gl.uniform2fv(pass.at("extent"), EXTENT);
						gl.uniform1f(pass.at("rise"), rise);
						gl.uniform1f(pass.at("drift"), 0.5 - 0.5 * Math.cos(Math.min(time, 60) * 0.12));
						gl.uniform4f(pass.at("hill"), hx, hz, near * 0.26, 1.15);
						gl.uniform4fv(pass.at("ring"), ring);
						gl.uniform1f(pass.at("lift"), LIFT);
						gl.uniform2f(pass.at("shore"), half, DEEP);
						gl.uniform2f(pass.at("reach"), half * 1.34 + 1, DEEP * 1.34 + 1);
						if (!first) {
							gl.uniform1f(pass.at("gap"), GAP);
							gl.uniform1f(pass.at("count"), SHEETS);
							gl.uniform1f(pass.at("thick"), 0.035);
							gl.uniform3fv(pass.at("eye"), eye);
							gl.uniform3fv(pass.at("sun"), sun);
							gl.uniform4fv(pass.at("shadow"), shadow);
							for (const [name, tone] of Object.entries(tones)) gl.uniform3fv(pass.at(name), tone);
						}
						if (!first) {
							gl.uniform1f(pass.at("level"), -0.001);
							gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
						}
						for (let sheet = 0; sheet < SHEETS; sheet++) {
							const layer = first ? SHEETS - 1 - sheet : sheet;
							gl.uniform1f(pass.at("level"), layer * GAP);
							gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
						}
					}
					gl.depthMask(true);
					return opened < 1 || (ring[2] ?? 9) < 7;
				},
			};
		},
		false,
	);

export const KONTUR_SCENE = { run, shaders: SHADERS };
