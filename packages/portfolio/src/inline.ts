const compact = (source: string) =>
	source
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean)
		.join("\n");

/** A self-contained function's own source, as an expression for a page's inline script. */
export function inlineSource(fn: (...args: never[]) => unknown): string {
	const source = compact(String(fn));
	// A transpiler that keeps function names (tsx) may still call its `__name` helper: give it a harmless one.
	return source.includes("__name") ? `((__name)=>(${source}))((f)=>f)` : `(${source})`;
}
