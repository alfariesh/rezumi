// Half of a character that takes two UTF-16 units (most emoji). The database refuses JSON holding one, or a NUL.
const LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

/** Text as the database can hold it: without NULs and halves of two-unit characters. Other text is returned as is. */
export function storableText(text: string): string {
	return text.replaceAll("\0", "").replace(LONE_SURROGATE, "");
}

/** `value` with every text in it made storable; parts without such text are returned as they are, not copied. */
export function storable<T>(value: T): T {
	if (typeof value === "string") return storableText(value) as T;
	if (Array.isArray(value)) {
		const next = value.map((entry) => storable(entry));
		return (next.some((entry, index) => entry !== value[index]) ? next : value) as T;
	}
	if (typeof value !== "object" || value === null || value instanceof Date) return value;
	let changed = false;
	const next: Record<string, unknown> = {};
	for (const [key, entry] of Object.entries(value)) {
		next[key] = storable(entry);
		if (next[key] !== entry) changed = true;
	}
	return changed ? (next as T) : value;
}
