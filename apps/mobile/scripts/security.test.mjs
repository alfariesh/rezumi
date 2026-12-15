import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";

const serverRequire = createRequire(new URL("../../server/package.json", import.meta.url));
const { transformSync } = createRequire(serverRequire.resolve("tsx"))("esbuild");
const tag = (parts, ...values) => parts.reduce((text, part, index) => text + part + (values[index] ?? ""), "");

function load(path, mocks, development = true) {
	const module = { exports: {} };
	const code = transformSync(readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8"), {
		loader: "ts",
		format: "cjs",
		// Dynamic imports go through the mocks too.
		supported: { "dynamic-import": false },
	}).code;
	new Function("require", "module", "exports", "__DEV__", code)(
		(name) => {
			assert.ok(name in mocks, `Unexpected dependency: ${name}`);
			return mocks[name];
		},
		module,
		module.exports,
		development,
	);
	return module.exports;
}

test("AI imports retain the selecting account through parsing", async () => {
	let scope = "original-account";
	const parsed = Promise.withResolvers();
	const started = Promise.withResolvers();
	let saved = 0;
	class SessionChangedError extends Error {}
	const { importDocument } = load("features/documents/import-file.ts", {
		"@lingui/core/macro": { t: tag },
		"expo-file-system": {
			File: class {
				size = 12;
				base64 = async () => "file";
			},
		},
		"@rezumi/schema/cover-letter/data": {},
		"@rezumi/schema/templates": { templateSchema: { safeParse: () => ({ success: false }) } },
		"@orpc/client": { ORPCError: class extends Error {} },
		"@/features/billing/plan-alert": {
			describePlanProblem: () => ({ title: "", message: "" }),
			getPlanProblem: () => null,
			showPlanAlert: () => {},
		},
		"@/auth/session": { getAccountScope: () => scope },
		"@/api/client": {
			SessionChangedError,
			client: {
				ai: {
					parsePdf: (_input, options) => {
						assert.equal(options.context.scope, "original-account");
						started.resolve();
						return parsed.promise;
					},
				},
				resume: {
					import: async () => {
						saved++;
						return "id";
					},
				},
			},
		},
	});
	const result = importDocument({ name: "private.pdf", uri: "fixture" }, true, true, new AbortController().signal);
	await started.promise;
	scope = "different-account";
	parsed.resolve({ basics: { name: "Private" } });
	await assert.rejects(result, SessionChangedError);
	assert.equal(saved, 0);
});

function previewSession(values = [], development = true, modules = {}) {
	const store = new Map(values);
	const session = load(
		"auth/session.ts",
		{
			"expo-auth-session": {},
			"expo-network": {},
			"expo-web-browser": {},
			"expo-sqlite/kv-store": {},
			react: {},
			"@rezumi/utils/string": { fnv1a: () => 1 },
			"expo-secure-store": {
				getItemAsync: async (key) => store.get(key) ?? null,
				setItemAsync: async (key, value) => {
					store.set(key, value);
				},
				deleteItemAsync: async (key) => {
					store.delete(key);
				},
			},
			"./oauth": { storeKey: (kind, origin) => `${kind}:${origin}`, isAllowedServer: () => true },
			...modules,
		},
		development,
	);
	return { session, store };
}

test("signing out removes the account's reminders and temporary files, even when one cleanup fails", async () => {
	const scope = JSON.stringify(["http://localhost:3000", "rr-M3T4-preview"]);
	const cleaned = [];
	const removed = [];
	const { session, store } = previewSession([], true, {
		"expo-sqlite/kv-store": {
			getAllKeysSync: () => [`rezumi:profile-pending:${scope}:a`, "rezumi:profile-pending:other:a"],
			removeItemSync: (key) => removed.push(key),
		},
		"./google": { forgetGoogleAccount: async () => undefined },
		"@/features/documents/thumbnail-store": {
			clearStoredThumbnails: () => {
				throw new Error("in use");
			},
		},
		"@/features/account/temporary-files": { clearTemporaryFiles: () => cleaned.push("files") },
		"@/features/reminders": { clearReminders: async (keep) => cleaned.push(["reminders", keep]) },
		"@/draft/runtime": { clearDraftsFor: (value) => cleaned.push(["drafts", value]) },
	});
	await session.installDevelopmentSession("http://localhost:3000");
	await assert.rejects(session.signOut(), (error) => error.name === "SignOutCleanupError");
	assert.deepEqual(cleaned, ["files", ["reminders", undefined], ["drafts", scope]]);
	assert.deepEqual(removed, [`rezumi:profile-pending:${scope}:a`]);
	assert.equal(session.getSession().status, "signed-out");
	assert.equal(store.has("tokens:http://localhost:3000"), false);
});

test("development previews never replace real credentials", async () => {
	const values = [
		["server", "https://real.example"],
		["tokens:https://real.example", JSON.stringify({ accessToken: "real-token" })],
	];
	const { session, store } = previewSession(values);
	await assert.rejects(session.installDevelopmentSession("http://localhost:3000"), /Sign out/);
	assert.deepEqual([...store], values);
	assert.equal(session.getServer(), "https://real.example");
});

test("a development fixture changes disk and memory together and rejects remote origins", async () => {
	const { session, store } = previewSession();
	await assert.rejects(session.installDevelopmentSession("https://external.example"), /local development/);
	await session.installDevelopmentSession("http://localhost:3000");
	assert.equal(store.get("server"), "http://localhost:3000");
	assert.equal(session.getServer(), "http://localhost:3000");
	assert.equal(session.getAccountScope(), JSON.stringify(["http://localhost:3000", "rr-M3T4-preview"]));
	await assert.rejects(
		previewSession([], false).session.installDevelopmentSession("http://localhost:3000"),
		/local development/,
	);
});
