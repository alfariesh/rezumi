// Run: node apps/mobile/scripts/layout.test.mjs
// Execute shipped layout components; native measurements and navigation are boundary fixtures.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

const serverRequire = createRequire(new URL("../../server/package.json", import.meta.url));
const { transformSync } = createRequire(serverRequire.resolve("tsx"))("esbuild");
let window = { width: 951, height: 669, fontScale: 1 };
let insets = { top: 0, bottom: 20, left: 0, right: 84 };
const element = (type, props, ...children) => ({ type, props: { ...props, children } });
const native = {
	View: "View",
	RefreshControl: "RefreshControl",
	Keyboard: { dismiss() {} },
	Platform: { OS: "ios", select: (values) => values.ios ?? values.default },
	useWindowDimensions: () => window,
};
const safe = { SafeAreaView: "SafeAreaView", useSafeAreaInsets: () => insets };
const react = { createElement: element, createContext: (current) => ({ current }), use: (context) => context.current };
const mocks = {
	react,
	"react-native": native,
	"react-native-safe-area-context": safe,
	"react-native-keyboard-controller": { KeyboardAwareScrollView: "ScrollView", useKeyboardState: () => false },
	"react-native-reanimated": { useAnimatedReaction() {}, Easing: { bezier: () => null } },
	"react-native-worklets": { scheduleOnRN: (run, ...args) => run(...args) },
};
let keyboardHeight = 0;
mocks["react-native-keyboard-controller"].useKeyboardState = (select) =>
	select({ height: keyboardHeight, isVisible: keyboardHeight > 0 });
mocks["react-native-keyboard-controller"].useReanimatedKeyboardAnimation = () => ({
	height: { get: () => keyboardHeight },
});
function load(path, extra = {}) {
	const module = { exports: {} };
	const source = readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
	const code = transformSync(source, {
		loader: path.endsWith(".tsx") ? "tsx" : "ts",
		format: "cjs",
		jsx: "transform",
	}).code;
	const dependencies = { ...mocks, ...extra };
	new Function("React", "require", "module", "exports", code)(
		react,
		(name) => {
			assert.ok(name in dependencies, `Missing boundary fixture: ${name}`);
			return dependencies[name];
		},
		module,
		module.exports,
	);
	return module.exports;
}
// Gesture state has its own timing regression; layout fixtures do not pull.
const pullRefresh = { usePullRefresh: () => ({ refreshing: false, onRefresh() {} }) };
mocks["@/ui"] = { size: { wide: 700 } };
const sectionLayout = load("shell/section-width.ts");
mocks["./section-width"] = sectionLayout;
const { useIsTablet: isTablet } = load("shell/use-is-tablet.ts");
const keyboardLayout = load("ui/keyboard.tsx");
const resizedKeyboard = keyboardLayout.KeyboardFrame({}).type;
for (const height of [0, 300, 200]) {
	keyboardHeight = height;
	resizedKeyboard.current = false;
	assert.equal(keyboardLayout.useKeyboardScrollSpace() + height, height, "Overlaid keyboards need scroll space");
	resizedKeyboard.current = true;
	assert.equal(
		keyboardLayout.useKeyboardScrollSpace() + height,
		0,
		"Resized viewports must not add keyboard space twice",
	);
}
resizedKeyboard.current = false;
keyboardHeight = 0;
const { Screen } = load("ui/screen.tsx", {
	"heroui-native": { useThemeColor: (names) => names },
	"./keyboard": keyboardLayout,
	"./tokens": load("ui/tokens.ts"),
	"./use-pull-refresh": pullRefresh,
});
const nodes = (tree) =>
	!tree || typeof tree !== "object"
		? []
		: Array.isArray(tree)
			? tree.flatMap(nodes)
			: [tree, ...nodes(tree.props.children)];
// Navigation follows window width; content measurements account for cutouts and sidebars.
for (const [width, right, expected] of [
	[466, 84, false],
	[951, 84, true],
	[669, 0, false],
	[750, 84, true],
]) {
	window = { ...window, width };
	insets = { ...insets, right };
	assert.equal(isTablet(), expected);
}
window = { ...window, width: 834 };
sectionLayout.SectionWidth.current = 418;
assert.equal(isTablet(), false, "A section beside Coach uses the space that remains");
assert.equal(isTablet("window"), true, "The sidebar remains available when the section becomes narrow");
sectionLayout.SectionWidth.current = null;
for (const scroll of [false, true]) {
	const measure = () => {};
	const screen = Screen({ scroll, edges: ["top"], onLayout: measure });
	assert.equal(screen.props.style.paddingLeft, insets.left);
	assert.equal(screen.props.style.paddingRight, insets.right);
	assert.equal(screen.props.style.paddingTop, insets.top);
	assert.equal(nodes(screen).find((node) => node.props.onLayout === measure).props.onLayout, measure);
}
const { WindowSafeAreaProvider, useWindowSafeAreaInsets: windowInsets } = load("ui/safe-area.tsx");
const provider = WindowSafeAreaProvider({ children: null });
provider.type.current = provider.props.value;
insets = { ...insets, left: 0, right: 0 };
assert.equal(Screen({}).props.style.paddingRight, 0, "Pane must not consume window insets twice");
assert.equal(windowInsets().right, 84, "Portalled sheets must retain original window cutout");
console.log("PASS safe areas, measured screen viewport, and responsive section navigation");

// An unknown decorative icon crashes its entire screen, including rows accepting ReactNode leading content.
const appIconNames = new Set(
	Object.keys(
		JSON.parse(readFileSync(new URL("../../../packages/icons/src/generated/app-icons.json", import.meta.url))),
	),
);
for (const directory of [new URL("../src/", import.meta.url), new URL("../app/", import.meta.url)]) {
	for (const path of readdirSync(directory, { recursive: true }).filter((path) => path.endsWith(".tsx"))) {
		const source = readFileSync(new URL(path, directory), "utf8");
		for (const pattern of [/\b(?:icon|leading)="([^"]+)"/g, /<Icon\b[^>]*\bname="([^"]+)"/g]) {
			for (const [, name] of source.matchAll(pattern)) {
				assert.ok(appIconNames.has(name), `${path}: icon "${name}" must resolve before its screen renders`);
			}
		}
	}
}
console.log("PASS resolvable icons");
