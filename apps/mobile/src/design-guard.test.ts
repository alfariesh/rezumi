// The design-system guard (plans/mobile 02-teknis 9.1): screens, routes and shell code style through src/ui and the
// global.css tokens. No file may hold a hex color, a static inline style object, or an import of the removed legacy UI.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(__dirname, "..");
const scanned = ["src/features", "app", "src/shell", "src/dev", "src/draft", "scripts/parity"];

function sources(directory: string): string[] {
	return readdirSync(join(root, directory), { withFileTypes: true }).flatMap((entry) => {
		const path = join(directory, entry.name);
		if (entry.isDirectory()) return sources(path);
		return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [path] : [];
	});
}

const rules = [
	{ name: "hex color", pattern: /["']#[0-9a-fA-F]{3,8}["']/ },
	// Values computed at run time go in `style={value}` or `style={[…]}`; a literal object is a static style.
	{ name: "static style object (use className)", pattern: /style=\{\{/ },
	// The old design system (src/ui-legacy) was removed in Phase 15; nothing may bring it back.
	{ name: "legacy UI import (use @/ui)", pattern: /ui-legacy/ },
];

describe("design-system guard", () => {
	it.each(scanned.flatMap(sources))("%s uses src/ui and tokens only", (file) => {
		const source = readFileSync(join(root, file), "utf8");
		for (const rule of rules)
			expect({ file, rule: rule.name, found: rule.pattern.test(source) }).toMatchObject({ found: false });
	});
});
