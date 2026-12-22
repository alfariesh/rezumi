/**
 * What a theme's 3D scene stands on (Phase 16): one WebGL2 canvas inside the intro's `[data-pf-scene]` box, sized to
 * it, drawn only while something moves and it is on screen. Written from scratch for Rezumi, no 3D library: a page
 * must stay small. `stage` and every scene are self-contained functions of the document they run in, because the page
 * inlines their source (`sceneScript`) and the editor runs the same functions on its preview's document
 * (`playThemeScene`): no imports, no outer variables, and no comments inside the bodies (visitors download them).
 *
 * The rules the stage keeps for every scene:
 * - It is decoration. The canvas is `aria-hidden`, takes no pointer events, and sits in a box the theme already drew
 *   something into; `data-on` on that box says the scene has painted, so the theme can take its CSS drawing away. No
 *   WebGL2, a shader that doesn't compile, a lost context or an error: the CSS drawing stays (or comes back).
 * - It never holds the page up: it waits for the fonts and a quiet frame, and compiles its shaders in parallel where
 *   the browser can.
 * - It rests. A scene tells whether it still moves; at rest nothing runs until the pointer, a press, a scroll, a
 *   resize or a colour change wakes it. Off screen and in a hidden tab it stops as well.
 * - A new size empties a canvas, so the stage draws it again at once: the page never shows it blank.
 * - A slow device gets fewer pixels, and if that isn't enough the finished picture, still.
 * - Reduced motion, and a browser that draws WebGL without a graphics card, get the finished picture, still, at once.
 *   Only a new size or new colours draw it again, and each time `data-on` is set anew (`scenePictures` waits for it).
 */

/** A colour as the shaders want it: linear light, 0 to 1. */
type SceneColour = [number, number, number];

type SceneFrame = {
	/** Seconds since the scene began, as the scene saw them: it stands still while the scene rests or is off screen. */
	time: number;
	/** Seconds since the frame before, at most 1/30. */
	step: number;
	/** The pointer over the canvas in CSS pixels, smoothed, and how present it is (0 to 1). */
	x: number;
	y: number;
	near: number;
	/** How far the intro has scrolled away: 0 at rest, 1 when it has left. */
	scroll: number;
	/** This frame stays: draw the scene as it ends up, whatever was still moving. */
	still: boolean;
	/** The canvas in CSS pixels. */
	width: number;
	height: number;
};

type ScenePart = {
	/**
	 * Draws one frame, and says whether the scene still moves by itself. Null while it waits for something it can't do
	 * without (`again` draws it then): until its first frame the page keeps its own drawing.
	 */
	draw: (frame: SceneFrame) => boolean | null;
	/** The canvas has a new size: measure the page again. */
	resize?: () => void;
	/** The page's colours changed (its mode, or an edit): read them again. */
	colours?: () => void;
	/** A press or a tap at a point of the canvas, in CSS pixels. */
	press?: (x: number, y: number) => void;
	/** Frees what the scene made outside the canvas. */
	stop?: () => void;
};

type SceneProgram = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null };

type SceneKit = {
	d: Document;
	w: Window & typeof globalThis;
	gl: WebGL2RenderingContext;
	canvas: HTMLCanvasElement;
	/** The `[data-pf-scene]` box. */
	host: HTMLElement;
	/** True when the scene should begin as it ends: a still picture was asked for, or it's all this visitor gets. */
	settled: boolean;
	program: (vertex: string, fragment: string) => SceneProgram;
	/** A colour token of the page (`--pf-accent`), in linear light. */
	colour: (token: string) => SceneColour;
	/** An element's box relative to the canvas, in CSS pixels. */
	box: (element: Element) => { x: number; y: number; width: number; height: number };
	/** Something the scene waited for has arrived (a picture): draw it again, also where the picture is still. */
	again: () => void;
	/** The same numbers for the same text, 0 to 1: a person's scene is their own, and the same on every visit. */
	random: (text: string) => () => number;
	/** Column-major 4x4 matrices. */
	multiply: (a: ArrayLike<number>, b: ArrayLike<number>) => Float32Array;
	look: (eye: number[], target: number[]) => Float32Array;
	perspective: (angle: number, aspect: number, near: number, far: number) => Float32Array;
	/** The same view, made larger or smaller on the canvas and moved over it (in clip space, after the lens). */
	place: (view: ArrayLike<number>, scaleX: number, scaleY: number, x: number, y: number) => Float32Array;
};

export type Stage = (
	d: Document,
	/** One finished picture that never moves (the editor's preview). */
	settled: boolean,
	make: (kit: SceneKit) => ScenePart | null,
	/** False when the scene smooths its own edges, so the canvas needn't. */
	antialias?: boolean,
) => () => void;

/** A scene as the page inlines it: its function, and its shaders beside it so they can be written with comments. */
export type SceneRunner = (
	d: Document,
	stage: Stage,
	shaders: Readonly<Record<string, string>>,
	settled: boolean,
) => () => void;

type StagedHost = HTMLElement & { pfScene?: () => void };

export const stage: Stage = (d, settled, make, antialias = true) => {
	const w = d.defaultView as (Window & typeof globalThis) | null;
	const host = d.querySelector<StagedHost>("[data-pf-scene]");
	if (!w || !host) return () => {};
	host.pfScene?.();
	const calm = w.matchMedia("(prefers-reduced-motion: reduce)");
	const canvas = d.createElement("canvas");
	canvas.setAttribute("aria-hidden", "true");
	const wish: WebGLContextAttributes = { alpha: true, antialias, premultipliedAlpha: true };
	const fast = canvas.getContext("webgl2", { ...wish, failIfMajorPerformanceCaveat: true });
	const gl = fast ?? canvas.getContext("webgl2", wish);
	if (!gl) return () => {};
	// Chrome doesn't call its own software drawing a caveat, so it's told by its name too.
	const named = gl.getExtension("WEBGL_debug_renderer_info");
	const drawer = String(gl.getParameter(named ? named.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
	const quick = fast !== null && !/swiftshader|llvmpipe|softpipe|basic render/i.test(drawer);
	const quiet = () => settled || !quick || calm.matches;
	const probe = d.createElement("canvas").getContext("2d", { willReadFrequently: true });
	const parallel = gl.getExtension("KHR_parallel_shader_compile");
	const programs: { program: WebGLProgram; shaders: WebGLShader[] }[] = [];
	const undo: (() => void)[] = [];
	const frame = { time: quiet() ? 60 : 0, step: 0, x: 0, y: 0, near: 0, scroll: 0, still: false, width: 0, height: 0 };
	const pointer = { x: 0, y: 0, on: 0, seen: false };
	let part: ScenePart | null = null;
	let request = 0;
	let last = 0;
	let awake = 0;
	let visible = true;
	let scale = 1;
	let slow = 0;
	let counted = 0;
	let still = quiet();
	let stale = true;
	let stopped = false;

	const stop = () => {
		if (stopped) return;
		stopped = true;
		w.cancelAnimationFrame(request);
		for (const step of undo) step();
		part?.stop?.();
		canvas.remove();
		delete host.dataset.on;
		delete host.pfScene;
		gl.getExtension("WEBGL_lose_context")?.loseContext();
	};
	host.pfScene = stop;

	const listen = (target: EventTarget, name: string, run: (event: Event) => void) => {
		target.addEventListener(name, run, { passive: true });
		undo.push(() => target.removeEventListener(name, run));
	};
	const wake = () => {
		awake = 2;
		if (request || stopped || !part || !visible || d.hidden) return;
		last = 0;
		request = w.requestAnimationFrame(turn);
	};
	const measure = () => {
		const width = host.clientWidth;
		const height = host.clientHeight;
		const ratio = Math.min(w.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / Math.max(1, width * height))) * scale;
		const across = Math.max(1, Math.round(width * ratio));
		const down = Math.max(1, Math.round(height * ratio));
		const changed = canvas.width !== across || canvas.height !== down;
		if (changed) {
			canvas.width = across;
			canvas.height = down;
		}
		frame.width = width;
		frame.height = height;
		return changed;
	};
	const draw = () => {
		const box = host.getBoundingClientRect();
		frame.still = still;
		frame.scroll = still ? 0 : Math.min(1, Math.max(0, -box.top / Math.max(1, box.height)));
		stale = false;
		gl.viewport(0, 0, canvas.width, canvas.height);
		const moving = part?.draw(frame) ?? null;
		if (moving === null) return false;
		if (still || !("on" in host.dataset)) host.dataset.on = "";
		return moving;
	};
	const tick = (now: number) => {
		request = 0;
		if (stopped || !part) return;
		if (still) {
			if (!stale) return;
			frame.time = Math.max(frame.time, 60);
			frame.step = 0;
			frame.near = 0;
			draw();
			return;
		}
		const gap = last ? now - last : 16;
		last = now;
		frame.step = Math.min(gap, 33) / 1000;
		frame.time += frame.step;
		const ease = 1 - Math.exp(-frame.step * 9);
		frame.near += (pointer.on - frame.near) * ease;
		frame.x += (pointer.x - frame.x) * ease;
		frame.y += (pointer.y - frame.y) * ease;
		counted++;
		if (counted > 6) slow += Math.min(gap, 200);
		if (counted === 30 || slow > 600) {
			const each = slow / (counted - 6);
			if (each > 34) {
				// A coarser picture helps a device that nearly keeps up; one far behind gets the finished picture.
				if (scale > 0.5 && each < 120) {
					scale *= 0.7;
					measure();
					part.resize?.();
				} else {
					still = stale = true;
					wake();
					return;
				}
			}
			counted = 0;
			slow = 0;
		}
		const gliding = Math.abs(pointer.x - frame.x) + Math.abs(pointer.y - frame.y) > 0.5 && frame.near > 0.01;
		const moving = draw() || gliding || Math.abs(pointer.on - frame.near) > 0.004;
		if (!moving && awake > 0) awake -= frame.step;
		if ((moving || awake > 0) && visible && !d.hidden) request = w.requestAnimationFrame(turn);
	};
	const turn = (now: number) => {
		try {
			tick(now);
		} catch {
			stop();
		}
	};

	const kit: SceneKit = {
		d,
		w,
		gl,
		canvas,
		host,
		settled: quiet(),
		program: (vertex, fragment) => {
			const program = gl.createProgram();
			const shaders = [
				[gl.VERTEX_SHADER, vertex],
				[gl.FRAGMENT_SHADER, fragment],
			].map(([type, source]) => {
				const shader = gl.createShader(type as number) as WebGLShader;
				gl.shaderSource(shader, `#version 300 es\n${source}`);
				gl.compileShader(shader);
				gl.attachShader(program, shader);
				return shader;
			});
			gl.linkProgram(program);
			programs.push({ program, shaders });
			const places = new Map<string, WebGLUniformLocation | null>();
			return {
				program,
				at: (name) => {
					if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
					return places.get(name) ?? null;
				},
			};
		},
		colour: (token) => {
			const swatch = d.createElement("i");
			swatch.style.cssText = `display:none;color:var(${token})`;
			host.append(swatch);
			const value = w.getComputedStyle(swatch).color;
			swatch.remove();
			if (!probe) return [0.5, 0.5, 0.5];
			probe.clearRect(0, 0, 1, 1);
			probe.fillStyle = value;
			probe.fillRect(0, 0, 1, 1);
			const [red = 0, green = 0, blue = 0] = probe.getImageData(0, 0, 1, 1).data;
			return [red, green, blue].map((part) =>
				part > 10 ? ((part / 255 + 0.055) / 1.055) ** 2.4 : part / 3294.6,
			) as SceneColour;
		},
		box: (element) => {
			const own = host.getBoundingClientRect();
			const box = element.getBoundingClientRect();
			return { x: box.left - own.left, y: box.top - own.top, width: box.width, height: box.height };
		},
		again: () => {
			stale = true;
			wake();
		},
		random: (text) => {
			let seed = 2166136261;
			for (const letter of text) seed = Math.imul(seed ^ (letter.codePointAt(0) ?? 0), 16777619);
			return () => {
				seed = (seed + 0x6d2b79f5) | 0;
				let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
				mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
				return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
			};
		},
		multiply: (a, b) => {
			const out = new Float32Array(16);
			for (let column = 0; column < 4; column++)
				for (let row = 0; row < 4; row++)
					for (let i = 0; i < 4; i++)
						out[column * 4 + row] = (out[column * 4 + row] ?? 0) + (a[i * 4 + row] ?? 0) * (b[column * 4 + i] ?? 0);
			return out;
		},
		look: (eye, target) => {
			const [ex = 0, ey = 0, ez = 0] = eye;
			const [tx = 0, ty = 0, tz = 0] = target;
			const far = Math.hypot(ex - tx, ey - ty, ez - tz) || 1;
			const [fx, fy, fz] = [(ex - tx) / far, (ey - ty) / far, (ez - tz) / far];
			const flat = Math.hypot(fz, fx) || 1;
			const [sx, sz] = [fz / flat, -fx / flat];
			const [ux, uy, uz] = [fy * sz, fz * sx - fx * sz, -fy * sx];
			const moved = [-(sx * ex + sz * ez), -(ux * ex + uy * ey + uz * ez), -(fx * ex + fy * ey + fz * ez)];
			return new Float32Array([sx, ux, fx, 0, 0, uy, fy, 0, sz, uz, fz, 0, ...moved, 1]);
		},
		perspective: (angle, aspect, near, far) => {
			const f = 1 / Math.tan(angle / 2);
			const depth = 1 / (near - far);
			return new Float32Array([
				f / aspect,
				0,
				0,
				0,
				0,
				f,
				0,
				0,
				0,
				0,
				(far + near) * depth,
				-1,
				0,
				0,
				2 * far * near * depth,
				0,
			]);
		},
		place: (view, scaleX, scaleY, x, y) => {
			const out = Float32Array.from(view);
			for (let column = 0; column < 16; column += 4) {
				const deep = view[column + 3] ?? 0;
				out[column] = (view[column] ?? 0) * scaleX + deep * x;
				out[column + 1] = (view[column + 1] ?? 0) * scaleY + deep * y;
			}
			return out;
		},
	};

	const compiled = () =>
		!parallel || programs.every(({ program }) => gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR));
	const begin = (made: ScenePart) => {
		if (stopped) return;
		if (!compiled()) {
			w.requestAnimationFrame(() => begin(made));
			return;
		}
		for (const { program, shaders } of programs) {
			if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
				w.console.warn(shaders.map((shader) => gl.getShaderInfoLog(shader)).join(""));
				stop();
				return;
			}
		}
		part = made;
		host.append(canvas);
		still = quiet();
		const place = (event: Event) => {
			const { clientX, clientY, pointerType } = event as PointerEvent;
			if (pointerType === "touch") return;
			const box = host.getBoundingClientRect();
			pointer.x = clientX - box.left;
			pointer.y = clientY - box.top;
			pointer.on = pointer.y > -40 && pointer.y < box.height + 40 ? 1 : 0;
			if (!pointer.seen) {
				pointer.seen = true;
				frame.x = pointer.x;
				frame.y = pointer.y;
			}
			if (pointer.on || frame.near > 0.004) wake();
		};
		const resized = () => {
			try {
				const emptied = measure();
				part?.resize?.();
				if (emptied && "on" in host.dataset) draw();
				wake();
			} catch {
				stop();
			}
		};
		const recoloured = () => {
			part?.colours?.();
			stale = true;
			wake();
		};
		listen(w, "pointermove", place);
		listen(d.documentElement, "pointerleave", () => {
			pointer.on = 0;
			wake();
		});
		listen(w, "pointerdown", (event) => {
			const { clientX, clientY, target } = event as PointerEvent;
			const box = host.getBoundingClientRect();
			const [x, y] = [clientX - box.left, clientY - box.top];
			if (still || y < 0 || y > box.height || (target as Element | null)?.closest?.("a,button,input,textarea,summary"))
				return;
			part?.press?.(x, y);
			wake();
		});
		listen(w, "scroll", wake);
		listen(d, "visibilitychange", wake);
		listen(calm, "change", () => {
			still = quiet();
			stale = true;
			wake();
		});
		listen(w.matchMedia("(prefers-color-scheme: dark)"), "change", recoloured);
		listen(canvas, "webglcontextlost", stop);
		const sizes = new w.ResizeObserver(resized);
		sizes.observe(host);
		const looks = new w.MutationObserver(recoloured);
		looks.observe(d.documentElement, { attributes: true, attributeFilter: ["data-pf-scheme"] });
		const sight = new w.IntersectionObserver((entries) => {
			visible = entries.some((entry) => entry.isIntersecting);
			if (visible) wake();
		});
		sight.observe(host);
		undo.push(() => [sizes, looks, sight].forEach((observer) => observer.disconnect()));
		measure();
		part.resize?.();
		part.colours?.();
		wake();
	};
	const prepare = () => {
		if (stopped) return;
		try {
			const made = make(kit);
			if (made) begin(made);
			else stop();
		} catch {
			stop();
		}
	};
	(d.fonts ? d.fonts.ready : Promise.resolve()).then(() =>
		w.requestAnimationFrame(() => w.requestAnimationFrame(prepare)),
	);
	return stop;
};
