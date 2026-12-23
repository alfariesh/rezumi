import type { SceneRunner } from "./stage";
import { glsl } from "./glsl";

const FACES = "18";

/** What every pass knows: the crystal as the planes that cut it, and the eye above the page (all in CSS pixels). */
const CUT = glsl`
	precision highp float;
	uniform vec4 planes[${FACES}];
	uniform vec3 eye;
	uniform vec2 size;
	// How far a ray runs inside the crystal: where it goes in and out (nothing there when the first is the larger).
	vec2 through(vec3 from, vec3 way) {
		float near = -1e9;
		float far = 1e9;
		for (int i = 0; i < ${FACES}; i++) {
			float toward = dot(planes[i].xyz, way);
			float t = (planes[i].w - dot(planes[i].xyz, from)) / toward;
			if (toward < 0.) near = max(near, t); else far = min(far, t);
		}
		return vec2(near, far);
	}
	vec3 rainbow(float t) {
		return clamp(vec3(1.5 - abs(4. * t - 3.), 1.5 - abs(4. * t - 2.), 1.5 - abs(4. * t - 1.)), 0., 1.);
	}
	// The glow on the page behind the largest crystal: the glass bends it like everything else there.
	uniform vec3 halo;
	uniform vec3 accent;
	uniform vec3 second;
	uniform float night;
	vec3 bloom(vec2 p) {
		vec2 to = (p - halo.xy) / halo.z;
		vec2 off = to - vec2(.34, .26);
		return (accent * exp(-dot(to, to) * 2.4) * .042 + second * exp(-dot(off, off) * 4.) * .03) * night;
	}
	vec3 screen(vec3 c) {
		return mix(12.92 * c, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c));
	}
`;

const SHADERS = {
	quad: glsl`
		uniform vec4 area;
		uniform vec2 size;
		out vec2 at;
		void main() {
			vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1);
			at = mix(area.xy, area.zw, p);
			vec2 n = at / size * 2. - 1.;
			gl_Position = vec4(n.x, -n.y, 0., 1.);
		}
	`,
	// Light that came through the crystal and fell on the page: a soft shadow with a bright, split heart.
	fall: glsl`
		${CUT}
		in vec2 at;
		uniform vec3 lamp;
		uniform vec4 shadow;
		uniform float first;
		uniform float span;
		uniform float show;
		out vec4 colour;
		void main() {
			vec2 run = through(vec3(at, 0.), lamp);
			float deep = (run.y - run.x) / span;
			float soft = smoothstep(-.55, .6, deep);
			float a = soft * soft * shadow.a * show * mix(.5, 1., first);
			vec3 split = rainbow(clamp(.1 + deep * 1.3, 0., 1.)) * smoothstep(-.12, .4, deep) * smoothstep(.95, .25, deep);
			split *= first;
			vec3 c = bloom(at) * first + split * .012;
			colour = vec4(shadow.rgb * a + screen(c) * night * show + split * .1 * (1. - night) * show, a);
		}
	`,
	glass: glsl`
		${CUT}
		in vec2 at;
		uniform sampler2D page;
		uniform vec3 paper;
		uniform float span;
		uniform float show;
		out vec4 colour;
		float box(vec2 p, vec2 middle, vec2 half_, float blur) {
			vec2 e = smoothstep(half_ + blur, half_ - blur, abs(p - middle));
			return e.x * e.y;
		}
		// The room above the page: lamps and flags for the facets to catch. In light, glass is drawn by what is dark.
		vec3 room(vec3 r) {
			vec2 p = vec2(atan(r.x, abs(r.z) + .001), r.y);
			float top = box(p, vec2(-.35, -.72), vec2(.75, .2), .06);
			float left = box(p, vec2(-1.05, .05), vec2(.2, .62), .05);
			float right = box(p, vec2(.95, .1), vec2(.16, .7), .05);
			float low = box(p, vec2(.25, .8), vec2(.8, .1), .08);
			vec3 dark = paper * .8 + vec3(3.2) * top + accent * 2.6 * left + second * 2.4 * right + mix(accent, second, .5) * .7 * low + accent * .1 * (1. - r.y);
			vec3 light = mix(paper, vec3(1.), .5) * .94 - .9 * left * (1. - accent * .8) - .82 * right * (1. - second * .8) - .7 * low * (1. - mix(accent, second, .5) * .8) + top * .6;
			return mix(max(light, 0.), dark, night);
		}
		vec3 behind(vec3 from, vec3 way) {
			if (way.z > -.04) return room(way);
			vec3 hit = from + way * (from.z / -way.z);
			vec2 uv = hit.xy / size;
			vec2 e = smoothstep(vec2(-.02), vec2(.03), uv) * smoothstep(vec2(1.02), vec2(.97), uv);
			vec3 c = textureLod(page, uv, .6).rgb + bloom(hit.xy);
			return mix(room(way), c, e.x * e.y * smoothstep(-.04, -.2, way.z));
		}
		void main() {
			vec3 way = normalize(vec3(at, 0.) - eye);
			float near = -1e9;
			float next = -1e9;
			float far = 1e9;
			vec3 n = vec3(0., 0., 1.);
			vec3 m = n;
			for (int i = 0; i < ${FACES}; i++) {
				float toward = dot(planes[i].xyz, way);
				float t = (planes[i].w - dot(planes[i].xyz, eye)) / toward;
				if (toward < 0.) {
					if (t > near) { next = near; m = n; near = t; n = planes[i].xyz; }
					else if (t > next) { next = t; m = planes[i].xyz; }
				} else far = min(far, t);
			}
			float deep = far - near;
			if (deep <= 0.) discard;
			vec3 p = eye + way * near;
			// The edges between facets are polished off, and catch the light.
			float edge = smoothstep(span * .022, 0., near - next);
			n = normalize(mix(n, m, edge * .5));
			vec3 sum = vec3(0.);
			vec3 all = vec3(0.);
			for (int s = 0; s < 5; s++) {
				float t = float(s) / 4.;
				vec3 hue = rainbow(t);
				float bend = 1.43 + .13 * (1. - t);
				vec3 ray = refract(way, n, 1. / bend);
				vec3 at_ = p - n * .01;
				float path = 0.;
				vec3 got = vec3(0.);
				float left = 1.;
				for (int b = 0; b < 5; b++) {
					float out_ = 1e9;
					vec3 face = vec3(0.);
					for (int i = 0; i < ${FACES}; i++) {
						float toward = dot(planes[i].xyz, ray);
						if (toward <= 1e-5) continue;
						float d = (planes[i].w - dot(planes[i].xyz, at_)) / toward;
						if (d < out_) { out_ = d; face = planes[i].xyz; }
					}
					out_ = max(out_, 0.);
					at_ += ray * out_;
					path += out_;
					vec3 gone = refract(ray, -face, bend);
					if (dot(gone, gone) > 0.) {
						float turn = 1. - max(dot(gone, face), 0.);
						float back = .04 + .96 * turn * turn * turn * turn * turn;
						got += left * (1. - back) * behind(at_, gone);
						left *= back;
						if (left < .06) break;
					} else if (b == 4) {
						got += left * room(ray);
						left = 0.;
					}
					ray = reflect(ray, face);
					at_ -= face * .02;
				}
				got += left * room(ray) * .5;
				got *= exp(-path / span * mix(.62, .34, night) * (1.05 - accent));
				sum += got * hue;
				all += hue;
			}
			vec3 c = sum / all;
			float turn = 1. - max(dot(-way, n), 0.);
			float gloss = .05 + .95 * turn * turn * turn * turn * turn;
			c = mix(c, room(reflect(way, n)), gloss);
			c += edge * mix(.22, .3, night) * room(reflect(way, normalize(n + m)));
			c = c / (1. + max(max(c.r, max(c.g, c.b)) - .9, 0.) * .7);
			float a = smoothstep(0., 3.5, deep) * show;
			colour = vec4(screen(c), 1.) * a;
		}
	`,
};

const run: SceneRunner = (d, stage, shaders, settled) =>
	stage(
		d,
		settled,
		({ w, gl, host, canvas, program, colour, box, random, ...kit }) => {
			const next = random(host.dataset.pfScene || "Rezumi");
			type Turn = [number, number, number, number];
			const spin = ([x, y, z]: number[], angle: number): Turn => {
				const s = Math.sin(angle / 2);
				return [(x ?? 0) * s, (y ?? 0) * s, (z ?? 0) * s, Math.cos(angle / 2)];
			};
			const join = ([ax, ay, az, aw]: Turn, [bx, by, bz, bw]: Turn): Turn => [
				aw * bx + ax * bw + ay * bz - az * by,
				aw * by - ax * bz + ay * bw + az * bx,
				aw * bz + ax * by - ay * bx + az * bw,
				aw * bw - ax * bx - ay * by - az * bz,
			];
			const turned = ([qx, qy, qz, qw]: Turn, [x = 0, y = 0, z = 0]: number[]) => {
				const [cx, cy, cz] = [qy * z - qz * y + qw * x, qz * x - qx * z + qw * y, qx * y - qy * x + qw * z];
				return [x + 2 * (qy * cz - qz * cy), y + 2 * (qz * cx - qx * cz), z + 2 * (qx * cy - qy * cx)];
			};
			// One quartz point: six sides that are never quite even, and six facets to a tip at each end.
			const quartz = (thick: number) => {
				const faces: number[][] = [];
				const start = next() * 6;
				for (let i = 0; i < 6; i++) {
					const angle = start + ((i + (next() - 0.5) * 0.34) * Math.PI) / 3;
					const [x, z] = [Math.cos(angle), Math.sin(angle)];
					const wide = thick * (0.84 + next() * 0.24);
					faces.push([x, 0, z, wide]);
					for (const end of [-1, 1]) {
						const rise = (end < 0 ? 0.62 : 0.5) + (next() - 0.5) * 0.16;
						const [flat, up] = [Math.cos(rise), Math.sin(rise)];
						faces.push([x * flat, up * end, z * flat, up * (0.5 - next() * 0.07)]);
					}
				}
				return faces;
			};
			const slot = d.querySelector<HTMLElement>("[data-pf-scene-slot]") ?? host;
			const above = slot.dataset.pfSceneSlot === "above";
			const stones = [
				{ faces: quartz(0.2), tall: 1, x: 0, y: 0, z: 0.2, lean: 0.42, wait: 0 },
				{
					faces: quartz(0.19),
					tall: 0.32,
					...(above ? { x: -1.2, y: 0.1 } : { x: 0.3, y: 0.64 }),
					z: 0.42,
					lean: -0.7,
					wait: 0.18,
				},
				{ faces: quartz(0.21), tall: 0.25, x: 0.46, y: -0.34, z: 0.1, lean: 1.15, wait: 0.32 },
			];
			const sheet = d.createElement("canvas");
			const pen = sheet.getContext("2d");
			const page = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, page);
			for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
				gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
			const fall = program(shaders.quad ?? "", shaders.fall ?? "");
			const glass = program(shaders.quad ?? "", shaders.glass ?? "");
			gl.bindVertexArray(gl.createVertexArray());
			const intro = host.parentElement ?? host;
			let area = { x: 0, y: 0, width: 1, height: 1 };
			let tones: Record<string, number[]> = {};
			let night = 1;
			let angle = 0;
			let speed = kit.settled ? 0 : 4.2;
			let [lastX, lastScroll] = [0, 0];
			let arrived = kit.settled;

			// The page as the glass sees it: the intro's words where they stand, and its picture when it may be read.
			const trace = (pictures: boolean) => {
				if (!pen) return;
				const ratio = Math.min(1.5, canvas.width / Math.max(1, host.clientWidth));
				sheet.width = Math.max(1, Math.round(host.clientWidth * ratio));
				sheet.height = Math.max(1, Math.round(host.clientHeight * ratio));
				pen.scale(ratio, ratio);
				pen.fillStyle = w.getComputedStyle(d.body).backgroundColor;
				pen.fillRect(0, 0, sheet.width, sheet.height);
				if (pictures)
					for (const picture of intro.querySelectorAll("img")) {
						const { x, y, width, height } = box(picture);
						const [wide, tall] = [picture.naturalWidth, picture.naturalHeight];
						if (!wide || !tall || !width) continue;
						const zoom = Math.max(width / wide, height / tall);
						const round = Number.parseFloat(w.getComputedStyle(picture).borderTopLeftRadius) || 0;
						pen.save();
						pen.beginPath();
						pen.roundRect(x, y, width, height, Math.min(round, width / 2, height / 2));
						pen.clip();
						pen.drawImage(
							picture,
							x + (width - wide * zoom) / 2,
							y + (height - tall * zoom) / 2,
							wide * zoom,
							tall * zoom,
						);
						pen.restore();
					}
				const words = d.createTreeWalker(intro, w.NodeFilter.SHOW_TEXT);
				const range = d.createRange();
				const own = host.getBoundingClientRect();
				for (let node = words.nextNode(); node; node = words.nextNode()) {
					const parent = node.parentElement;
					const text = node.textContent ?? "";
					if (!parent || !text.trim() || parent.closest(".sr-only,.pf-btn")) continue;
					const look = w.getComputedStyle(parent);
					if (look.visibility === "hidden") continue;
					pen.font = `${look.fontStyle} ${look.fontWeight} ${look.fontSize} ${look.fontFamily}`;
					// A name filled with a moving gradient is see-through itself: the glass shows it in the page's colour.
					pen.fillStyle = /^rgba.*, 0\)$|\/ 0\)$/.test(look.color) ? w.getComputedStyle(intro).color : look.color;
					pen.direction = look.direction === "rtl" ? "rtl" : "ltr";
					pen.textAlign = "left";
					if ("letterSpacing" in pen) pen.letterSpacing = look.letterSpacing === "normal" ? "0px" : look.letterSpacing;
					const upper = look.textTransform === "uppercase";
					for (const { 0: word, index } of text.matchAll(/\S+/g)) {
						range.setStart(node, index);
						range.setEnd(node, index + word.length);
						const line = range.getClientRects()[0];
						if (!line?.width) continue;
						const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = pen.measureText(word);
						const top = line.top - own.top + (line.height - up - down) / 2 + up;
						pen.fillText(upper ? word.toUpperCase() : word, line.left - own.left, top);
					}
				}
			};
			const paint = () => {
				trace(true);
				gl.bindTexture(gl.TEXTURE_2D, page);
				try {
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
				} catch {
					sheet.width = 0;
					trace(false);
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
				}
				gl.generateMipmap(gl.TEXTURE_2D);
			};

			return {
				resize: () => {
					area = box(slot);
					paint();
				},
				colours: () => {
					const paper = colour("--pf-bg");
					night = (paper[0] + paper[1] + paper[2]) / 3 < 0.2 ? 1 : 0;
					tones = { accent: colour("--pf-accent"), second: colour("--kr-second"), paper };
					paint();
				},
				press: (x) => {
					speed += x > area.x + area.width / 2 ? 5 : -5;
				},
				draw: ({ time, step, x, y, near, scroll, width, height }) => {
					// The words may have moved into place meanwhile (the intro effect).
					if (!arrived && time > 1.7) {
						arrived = true;
						paint();
					}
					if (near > 0.5 && lastX) speed += (x - lastX) * 0.0045;
					speed += (scroll - lastScroll) * 5;
					lastX = near > 0.05 ? x : 0;
					lastScroll = scroll;
					speed = Math.max(-7, Math.min(7, speed * Math.exp(-step * 1.15)));
					angle += speed * step;
					const span = area.height;
					const middle = [area.x + area.width / 2, area.y + area.height / 2];
					const side = (middle[0] ?? 0) < width / 2 - 1 ? -1 : 1;
					const eye = [width / 2, height / 2, 2100];
					const lean = [((x - (middle[0] ?? 0)) / width) * near * 0.5, ((y - (middle[1] ?? 0)) / height) * near * 0.4];
					gl.clearColor(0, 0, 0, 0);
					gl.clear(gl.COLOR_BUFFER_BIT);
					gl.disable(gl.DEPTH_TEST);
					gl.enable(gl.BLEND);
					gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
					const lamp = [-0.34, -0.5, 0.8];
					const drawn = stones.map(({ faces, tall, x: sx, y: sy, z: sz, lean: tip, wait }, i) => {
						const t = kit.settled ? 1 : Math.min(1, Math.max(0, (time - wait) / 1.9));
						const come = 1 - (1 - t) ** 4;
						const size = span * tall * (0.55 + 0.45 * come);
						const orbit = Math.sin(angle * 0.35 + i) * 0.05;
						const centre = [
							(middle[0] ?? 0) +
								(sx * side + orbit) * span * (0.72 + 0.28 * come) +
								(lean[0] ?? 0) * span * (0.16 + sz * 0.3),
							(middle[1] ?? 0) +
								(sy - orbit) * span +
								(1 - come) * span * 0.35 +
								(lean[1] ?? 0) * span * (0.16 + sz * 0.3) -
								scroll * span * (0.1 + sz * 0.7),
							span * (0.12 + sz * 0.4) + (1 - come) * 700,
						];
						const turn = join(
							join(
								spin([0, 0, 1], tip + (lean[0] ?? 0) * 0.5 + (1 - come) * 1.2),
								spin([1, 0, 0], 0.34 - (lean[1] ?? 0) * 0.7),
							),
							spin([0, 1, 0], angle * (i ? 1.5 : 1) + i * 1.3),
						);
						const planes = new Float32Array(72);
						faces.forEach(([nx, ny, nz, far = 0], face) => {
							const normal = turned(turn, [nx ?? 0, ny ?? 0, nz ?? 0]);
							const off = normal.reduce((sum, part, axis) => sum + part * (centre[axis] ?? 0), 0);
							planes.set([...normal, off + far * size], face * 4);
						});
						return { planes, centre, size, come };
					});
					for (const [pass, half] of [
						[fall, 1.5],
						[glass, 0.56],
					] as const) {
						gl.useProgram(pass.program);
						gl.uniform2f(pass.at("size"), width, height);
						gl.uniform3fv(pass.at("eye"), eye);
						for (const [name, tone] of Object.entries(tones))
							if (name !== "paper" || pass === glass) gl.uniform3fv(pass.at(name), tone);
						gl.uniform1f(pass.at("night"), night);
						gl.uniform3f(pass.at("halo"), middle[0] ?? 0, middle[1] ?? 0, span * 0.8);
						if (pass === fall) {
							gl.uniform3fv(pass.at("lamp"), lamp);
							gl.uniform4fv(pass.at("shadow"), night ? [0, 0, 0, 0.35] : [0.05, 0.05, 0.14, 0.26]);
						}
						for (const { planes, centre, size, come } of [...drawn].sort(
							(a, b) => (a.centre[2] ?? 0) - (b.centre[2] ?? 0),
						)) {
							const [cx = 0, cy = 0, cz = 0] = centre;
							const zoom = (z: number) => (eye[2] ?? 1) / ((eye[2] ?? 1) - z);
							const [front, back] = [zoom(cz + size * 0.34), zoom(cz - size * 0.34)];
							const [ax, ay] = [cx - (eye[0] ?? 0), cy - (eye[1] ?? 0)];
							const [mx, my] =
								pass === fall
									? [cx - ((lamp[0] ?? 0) / (lamp[2] ?? 1)) * cz, cy - ((lamp[1] ?? 0) / (lamp[2] ?? 1)) * cz]
									: [(eye[0] ?? 0) + (ax * (front + back)) / 2, (eye[1] ?? 0) + (ay * (front + back)) / 2];
							const first = size > span * 0.5;
							const reach = size * front * (pass === fall && first ? 1.9 : half);
							const slant = pass === fall ? 0 : (front - back) / 2;
							const [wide, high] = [reach + Math.abs(ax) * slant, reach + Math.abs(ay) * slant];
							gl.uniform1f(pass.at("first"), first ? 1 : 0);
							gl.uniform4f(pass.at("area"), mx - wide, my - high, mx + wide, my + high);
							gl.uniform4fv(pass.at("planes"), planes);
							gl.uniform1f(pass.at("span"), size);
							gl.uniform1f(pass.at("show"), Math.min(1, come * 2.2));
							gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
						}
					}
					return Math.abs(speed) > 0.02 || (!kit.settled && time < 2.4);
				},
			};
		},
		false,
	);

export const KRISTAL_SCENE = { run, shaders: SHADERS };
