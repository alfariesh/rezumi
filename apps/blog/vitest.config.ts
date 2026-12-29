import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vite-plus";
// @boundaries-ignore root shared Vitest config
import { createVitestProjectConfig } from "../../vitest.shared.mts";

// Unit tests cover the pure modules in src/lib and src/i18n and the EmDash plugin; pages are checked on a running site.
export default mergeConfig(
	createVitestProjectConfig({
		name: "blog",
		dirname: fileURLToPath(new URL(".", import.meta.url)),
	}),
	// EmDash's runtime reads `import.meta.env` and a module the Astro build writes, which plain Node has neither of.
	defineConfig({ test: { server: { deps: { inline: [/\/emdash\//] } } } }),
);
