import type { SceneRunner } from "./stage";
import { glsl } from "./glsl";

/**
 * Sablon's scene (Phase 17): the intro's photo, screen printed. The photo is read as tones and drawn as two halftone
 * plates over the paper disc: the accent for the half tones, the second ink for the shadows. The same accent plate
 * closes the disc towards its edge, so the field around it and the picture are one print.
 *
 * Where the name runs over the print, the second ink thins out behind it, so the name stays easy to read.
 *
 * It arrives the way a print does: each plate is pulled across from the top, out of register, and slides into place.
 * The dots swell under the pointer, a press sends a ring of ink through them, and the plates drift apart while the
 * intro scrolls away. Without a photo it prints the initials; a photo the page may not read keeps the CSS halftone.
 *
 * Colours are mixed as they are written (gamma space), like the page around the canvas, so the ink matches its field.
 */

const SHADERS = {
	sheet: glsl`
		uniform vec2 uSize;
		out vec2 at;
		void main() {
			vec2 corner = vec2(float(gl_VertexID == 1) * 2.0, float(gl_VertexID == 2) * 2.0);
			at = corner * uSize;
			gl_Position = vec4(corner.x * 2.0 - 1.0, 1.0 - corner.y * 2.0, 0.0, 1.0);
		}
	`,
	press: glsl`
		precision highp float;
		uniform vec2 uSize;
		uniform vec3 uDisc;
		uniform vec4 uPhoto;
		uniform vec3 uPaper;
		uniform vec3 uFirst;
		uniform vec3 uSecond;
		uniform vec4 uShift;
		uniform vec2 uPulled;
		uniform vec3 uPointer;
		uniform vec4 uRing;
		uniform vec3 uWords;
		uniform float uCell;
		uniform sampler2D uTone;
		in vec2 at;
		out vec4 ink;

		float grain(vec2 p) {
			vec3 q = fract(vec3(p.xyx) * 0.1031);
			q += dot(q, q.yzx + 33.33);
			return fract((q.x + q.y) * q.z);
		}
		float cloud(vec2 p) {
			vec2 cell = floor(p);
			vec2 f = fract(p);
			f = f * f * (3.0 - 2.0 * f);
			return mix(
				mix(grain(cell), grain(cell + vec2(1.0, 0.0)), f.x),
				mix(grain(cell + vec2(0.0, 1.0)), grain(cell + 1.0), f.x),
				f.y
			);
		}

		// How much ink the photo asks for at a point: 0 on paper white, 1 in its darkest shadow.
		float tone(vec2 p) {
			vec2 uv = (p - uPhoto.xy) / uPhoto.zw;
			vec2 inside = smoothstep(vec2(0.0), vec2(0.13, 0.08), uv) * smoothstep(vec2(0.0), vec2(0.13, 0.001), 1.0 - uv);
			if (inside.x * inside.y <= 0.0) return 0.0;
			return textureLod(uTone, uv, log2(uCell * float(textureSize(uTone, 0).x) / uPhoto.z) - 1.5).r * inside.x * inside.y;
		}

		// One plate's ink: round dots that grow until they meet, on a screen turned to its own angle.
		float plate(float cover, vec2 p, float angle) {
			float c = cos(angle);
			float s = sin(angle);
			vec2 q = mat2(c, s, -s, c) * p * 6.2831853 / uCell;
			float hill = 0.5 + 0.25 * (cos(q.x) + cos(q.y));
			float edge = mix(1.02, -0.05, cover);
			float soft = max(fwidth(hill) * 0.8, 0.02);
			return smoothstep(edge - soft, edge + soft, hill) * smoothstep(0.0, 0.03, cover);
		}

		// The squeegee's way down the sheet: what it has passed is printed, and it carries more ink at its edge.
		vec2 pull(float front) {
			float way = at.y / uSize.y + (cloud(vec2(at.x * 0.02, front * 9.0)) - 0.5) * 0.03;
			float gap = (way - front) / 0.05;
			return vec2(1.0 - smoothstep(-0.2, 0.0, gap), exp(-gap * gap) * 0.35);
		}

		void main() {
			float away = distance(at, uDisc.xy) / uDisc.z;
			float swell = 0.24 * uPointer.z * exp(-pow(distance(at, uPointer.xy) / (uCell * 15.0), 2.0));
			float wave = (distance(at, uRing.xy) - uRing.z) / (uCell * 6.0);
			swell += uRing.w * exp(-wave * wave);

			vec2 first = at - uShift.xy;
			vec2 second = at - uShift.zw;
			vec2 pulled = pull(uPulled.x);
			float half1 = smoothstep(0.04, 0.72, tone(first)) * 0.62 * pulled.x;
			float rim = pow(smoothstep(0.52, 1.0, away), 1.35);
			float cover = 1.0 - (1.0 - half1) * (1.0 - rim);
			cover = min(1.0, cover + (swell + pulled.y * 0.5) * smoothstep(0.0, 0.12, cover));
			float base = plate(cover, first, 1.309);

			pulled = pull(uPulled.y);
			float dark = smoothstep(0.3, 1.02, tone(second)) * pulled.x;
			dark *= 1.0 - uWords.y * smoothstep(-0.35, 0.65, (at.y - uWords.x) / uWords.z);
			dark = min(1.0, dark + (swell + pulled.y) * smoothstep(0.0, 0.14, dark));
			float key = plate(dark, second, 0.2618);

			float dry = smoothstep(0.74, 0.9, cloud(at * 0.9)) * (0.35 + 0.65 * cloud(at * 0.006 + 7.0));
			base *= 1.0 - dry * 0.3;
			key *= 1.0 - dry * 0.4;

			vec3 colour = mix(uPaper, uFirst, base);
			colour *= mix(vec3(1.0), uSecond, key);
			float disc = 1.0 - smoothstep(-0.75, 0.75, (away - 1.0) * uDisc.z);
			float cover3 = max(disc, max(key, dry * 0.2));
			ink = vec4(colour * cover3, cover3);
		}
	`,
};

const run: SceneRunner = (d, stage, shaders, settled) =>
	stage(
		d,
		settled,
		(kit) => {
			const { w, gl, host, box, colour } = kit;
			const slot = d.querySelector<HTMLElement>("[data-pf-scene-slot]");
			const disc = slot?.querySelector<HTMLElement>("[data-disc]");
			const pen = d.createElement("canvas").getContext("2d", { willReadFrequently: true });
			if (!slot || !disc || !pen) return null;
			const name = host.parentElement?.querySelector("h1");
			const photo = slot.parentElement?.querySelector("img");
			const sheet = pen.canvas;
			const print = kit.program(shaders.sheet ?? "", shaders.press ?? "");
			gl.bindVertexArray(gl.createVertexArray());
			gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
			for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
				gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
			gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
			let area = { x: 0, y: 0, width: 1, height: 1 };
			let round = { x: 0, y: 0, width: 1, height: 1 };
			let words = [0, 0, 1];
			let inks: number[][] = [];
			let ready = false;
			let barred = false;
			let began = -1;
			const ring = { x: 0, y: 0, size: 0, force: 0 };
			const plates = [
				{ x: 34, y: -26, vx: 0, vy: 0, restX: 2, restY: -1.5, lean: -4, drift: 26 },
				{ x: -52, y: 38, vx: 0, vy: 0, restX: -3, restY: 2.5, lean: 7, drift: -44 },
			];

			const trace = () => {
				const wide = 512;
				const tall = Math.max(1, Math.round((wide * area.height) / Math.max(1, area.width)));
				const tones = new Uint8Array(wide * tall);
				sheet.width = wide;
				sheet.height = tall;
				pen.fillStyle = "white";
				pen.fillRect(0, 0, wide, tall);
				if (photo) {
					const [across, down] = [photo.naturalWidth, photo.naturalHeight];
					if (!photo.complete || !across || !down) return;
					const zoom = Math.max(wide / across, tall / down);
					const [left, top] = [(wide - across * zoom) / 2, (tall - down * zoom) * 0.3];
					pen.drawImage(photo, left, top, across * zoom, down * zoom);
					const read = () => {
						const { data } = pen.getImageData(0, 0, wide, tall);
						const light = new Float32Array(wide * tall);
						for (let i = 0; i < light.length; i++)
							light[i] = (data[i * 4] ?? 0) * 0.3 + (data[i * 4 + 1] ?? 0) * 0.59 + (data[i * 4 + 2] ?? 0) * 0.11;
						return light;
					};
					const sharp = read();
					const [small, low] = [24, Math.max(1, Math.round((24 * tall) / wide))];
					pen.imageSmoothingQuality = "high";
					pen.drawImage(sheet, 0, 0, small, low);
					pen.drawImage(sheet, 0, 0, small, low, 0, 0, wide, tall);
					const soft = read();
					const counts = new Float32Array(256);
					let [sum, squares, sides] = [0, 0, 0];
					for (let i = 0; i < sharp.length; i++) {
						const value = sharp[i] ?? 0;
						const [column, row] = [i % wide, Math.floor(i / wide)];
						counts[Math.round(value)] = (counts[Math.round(value)] ?? 0) + 1;
						if (row > tall * 0.4 || (column > wide * 0.12 && column < wide * 0.88)) continue;
						sum += value;
						squares += value * value;
						sides++;
					}
					const mean = sum / Math.max(1, sides);
					const spread = Math.sqrt(Math.max(0, squares / Math.max(1, sides) - mean * mean));
					const level = (share: number) => {
						let left2 = share * sharp.length;
						let step = 0;
						while (step < 255 && left2 > (counts[step] ?? 0)) left2 -= counts[step++] ?? 0;
						return step;
					};
					const dark = level(0.02);
					const plain = mean > 118 && spread < 34;
					const white = Math.max(dark + 80, plain ? Math.min(level(0.97), mean - spread * 0.5) : level(0.96));
					for (let i = 0; i < tones.length; i++) {
						const value = sharp[i] ?? 0;
						const need = (white - value + ((soft[i] ?? 0) - value) * 0.7) / (white - dark);
						tones[i] = Math.max(0, Math.min(1, need)) * 255;
					}
				} else {
					const letters = slot.dataset.initials ?? "";
					const look = w.getComputedStyle(slot);
					pen.textAlign = "center";
					pen.textBaseline = "alphabetic";
					pen.font = `${look.fontWeight} 100px ${look.fontFamily}`;
					const { width, actualBoundingBoxAscent: up } = pen.measureText(letters);
					const size = Math.min((wide * 78) / Math.max(1, width), (tall * 74) / Math.max(1, up));
					pen.font = `${look.fontWeight} ${size}px ${look.fontFamily}`;
					pen.fillStyle = "black";
					pen.fillText(letters, wide / 2, tall * 0.5 + (up * size) / 200);
					const { data } = pen.getImageData(0, 0, wide, tall);
					for (let i = 0; i < tones.length; i++)
						tones[i] = (255 - (data[i * 4] ?? 0)) * (1 - (0.72 * Math.floor(i / wide)) / tall);
				}
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, wide, tall, 0, gl.RED, gl.UNSIGNED_BYTE, tones);
				gl.generateMipmap(gl.TEXTURE_2D);
				ready = true;
			};
			const expose = () => {
				try {
					trace();
				} catch {
					barred = true;
				}
			};
			const arrived = () => {
				expose();
				kit.again();
			};
			const missing = () => {
				barred = true;
				kit.again();
			};
			if (photo?.complete && !photo.naturalWidth) barred = true;
			else if (photo && !photo.complete) {
				photo.addEventListener("load", arrived);
				photo.addEventListener("error", missing);
			}

			return {
				resize: () => {
					const before = area.width / area.height;
					area = box(slot);
					round = box(disc);
					const title = name ? box(name) : null;
					const over =
						title && title.x < area.x + area.width * 0.8 && title.x + title.width > area.x + area.width * 0.2;
					const below = title ? area.y + area.height - title.y : 1;
					const ends = area.y + area.height < host.clientHeight - 8;
					words = title && over ? [title.y, ends ? 1 : 0.6, Math.max(20, below * (ends ? 0.95 : 0.3))] : [0, 0, 1];
					if (!ready || Math.abs(before - area.width / area.height) > 0.01) expose();
				},
				colours: () => {
					inks = ["--sb-paper", "--pf-accent", "--sb-key"].map((token) =>
						colour(token).map((part) => (part > 0.0031308 ? 1.055 * part ** (1 / 2.4) - 0.055 : part * 12.92)),
					);
				},
				press: (x, y) => {
					Object.assign(ring, { x, y, size: 0, force: 0.42 });
				},
				draw: ({ time, step, x, y, near, scroll, still, width, height }) => {
					if (barred) throw new w.Error("The photo can't be read here");
					if (still && !ready) return null;
					if (ready && began < 0) began = still || kit.settled ? time - 60 : time;
					const since = ready ? time - began : 0;
					const [middleX, middleY] = [round.x + round.width / 2, round.y + round.height / 2];
					const reach = Math.max(1, round.width);
					let moving = ready && since < 2.4;
					plates.forEach((plate, index) => {
						const goalX = plate.restX + near * plate.lean * Math.max(-1, Math.min(1, (x - middleX) / reach));
						const goalY =
							plate.restY + near * plate.lean * Math.max(-1, Math.min(1, (y - middleY) / reach)) + scroll * plate.drift;
						if (still) {
							Object.assign(plate, { x: goalX, y: goalY, vx: 0, vy: 0 });
							return;
						}
						if (since < 0.55 + index * 0.35) return;
						plate.vx += ((goalX - plate.x) * 60 - plate.vx * 11) * step;
						plate.vy += ((goalY - plate.y) * 60 - plate.vy * 11) * step;
						plate.x += plate.vx * step;
						plate.y += plate.vy * step;
						if (Math.abs(plate.vx) + Math.abs(plate.vy) > 0.4 || Math.abs(goalX - plate.x) > 0.1) moving = true;
					});
					ring.size += step * width * 0.75;
					ring.force *= Math.exp(-step * 1.9);
					if (ring.force > 0.01) moving = true;
					else ring.force = 0;
					const pulled = [0.1, 0.55].map((delay) => {
						const way = Math.max(0, Math.min(1, (since - delay) / 1.05));
						return ready ? way * way * (3 - 2 * way) * 1.3 - 0.15 : -0.15;
					});

					const [first, second] = plates;
					const [paper = [], accent = [], key = []] = inks;
					gl.useProgram(print.program);
					gl.uniform2f(print.at("uSize"), width, height);
					gl.uniform3f(print.at("uDisc"), middleX, middleY, round.width / 2);
					gl.uniform4f(print.at("uPhoto"), area.x, area.y, area.width, area.height);
					gl.uniform3fv(print.at("uPaper"), paper);
					gl.uniform3fv(print.at("uFirst"), accent);
					gl.uniform3fv(print.at("uSecond"), key);
					gl.uniform4f(print.at("uShift"), first?.x ?? 0, first?.y ?? 0, second?.x ?? 0, second?.y ?? 0);
					gl.uniform2f(print.at("uPulled"), pulled[0] ?? 1, pulled[1] ?? 1);
					gl.uniform3f(print.at("uPointer"), x, y, near);
					gl.uniform4f(print.at("uRing"), ring.x, ring.y, ring.size, ring.force);
					gl.uniform3fv(print.at("uWords"), words);
					gl.uniform1f(print.at("uCell"), Math.max(4.6, Math.min(9, area.width / 82)));
					gl.disable(gl.BLEND);
					gl.drawArrays(gl.TRIANGLES, 0, 3);
					return moving;
				},
				stop: () => {
					photo?.removeEventListener("load", arrived);
					photo?.removeEventListener("error", missing);
				},
			};
		},
		false,
	);

export const SABLON_SCENE = { run, shaders: SHADERS };
