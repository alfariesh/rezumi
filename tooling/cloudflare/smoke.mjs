import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { setTimeout } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { Pool } from "pg";
import { createTestHarness, experimental_readRawConfig } from "wrangler";

// Tests the deployable bundle, not a Node mock of Workers. Only a new local database is migrated.
const root = resolve(import.meta.dirname, "../..");
const adminUrl = new URL(
	process.env.CLOUDFLARE_TEST_DATABASE_ADMIN_URL ?? "postgresql://postgres:postgres@localhost:5432/postgres",
);
assert(
	["localhost", "127.0.0.1", "[::1]"].includes(adminUrl.hostname),
	"Smoke tests require local disposable PostgreSQL",
);
const databaseName = `cloudflare_smoke_${randomBytes(8).toString("hex")}`;
const databaseUrl = new URL(adminUrl);
databaseUrl.pathname = `/${databaseName}`;
const admin = new Pool({ connectionString: adminUrl.href });
const temporary = await mkdtemp(resolve(tmpdir(), "rezumi-cloudflare-"));
let harness;
let created = false;
let ai;
const origin = "http://localhost";
try {
	await admin.query(`CREATE DATABASE "${databaseName}"`);
	created = true;
	execFileSync("pnpm", ["--filter", "@rezumi/db", "db:migrate"], {
		cwd: root,
		env: { ...process.env, DATABASE_URL: databaseUrl.href, CLOUDFLARE: "0" },
		stdio: "pipe",
	});
	const { rawConfig: config } = experimental_readRawConfig({ config: resolve(root, "wrangler.jsonc") });
	config.main = resolve(root, config.main);
	config.assets.directory = resolve(root, config.assets.directory);
	config.hyperdrive[0].localConnectionString = databaseUrl.href;
	// Analytics SQL has no local version: left in, Wrangler opens a session to Cloudflare, and this test never goes there.
	delete config.analytics;
	config.vars.APP_URL = origin;
	config.vars.AUTH_SECRET = randomBytes(32).toString("hex");
	config.vars.ENCRYPTION_SECRET = randomBytes(32).toString("hex");
	// This test checks the Worker runs, not billing: plans stay off so its user's AI goes to the provider below.
	config.vars.BILLING_MODE = "off";
	// Portfolios open to everyone, so the smoke user can publish one and its share card can be checked.
	config.vars.PORTFOLIO_MODE = "on";
	// Minimal external provider boundary; the real AI SDK and Worker stream stay under test.
	const provider = createServer((request, response) => {
		let body = "";
		request.on("data", (chunk) => {
			body += chunk;
		});
		request.on("end", () => {
			void (async () => {
				const slow = body.includes("slowly");
				response.writeHead(200, { "content-type": "text/event-stream" });
				const chunk = (delta, finish = null) =>
					response.write(
						`data: ${JSON.stringify({ id: "smoke", object: "chat.completion.chunk", created: 0, model: "stub", choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`,
					);
				for (const word of slow ? Array.from({ length: 60 }, (_, i) => `word${i} `) : ["You left the document out."]) {
					if (response.destroyed) return;
					chunk({ content: word });
					if (slow) await setTimeout(150);
				}
				chunk({}, "stop");
				response.end("data: [DONE]\n\n");
			})();
		});
	});
	await new Promise((resolve) => provider.listen(0, "127.0.0.1", resolve));
	ai = {
		baseURL: `http://127.0.0.1:${provider.address().port}/v1`,
		close: () =>
			new Promise((resolve) => {
				provider.closeAllConnections();
				provider.close(resolve);
			}),
	};
	Object.assign(config.vars, {
		AI_PROVIDER: "openai-compatible",
		AI_MODEL: "stub",
		AI_API_KEY: "local-smoke-key",
		AI_BASE_URL: ai.baseURL,
		FLAG_ALLOW_UNSAFE_AI_BASE_URL: "true",
	});
	const configPath = resolve(temporary, "wrangler.json");
	await writeFile(configPath, JSON.stringify(config));
	process.env.CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV = "false";
	harness = createTestHarness({ root, workers: [{ configPath }] });
	await harness.listen();
	const worker = harness.getWorker();
	const request = (path, options = {}) => harness.fetch(`${origin}${path}`, options);
	let response = await request("/api/health");
	assert.equal(response.status, 200);
	assert.equal((await response.json()).storage.type, "r2");
	response = await request("/");
	assert.equal(response.status, 200);
	assert.match(await response.text(), /rel="canonical"/);
	assert.equal((await request("/_prerender/home/en-US.html")).status, 404);
	assert.equal((await request("/missing.js")).status, 404);
	// Browsers keep hashed files for good and pictures for a month (apps/web/public/_headers).
	const [script] = /\/assets\/[^"]+\.js/.exec(await (await request("/dashboard")).text()) ?? [];
	assert(script, "The app shell must load a script from /assets");
	assert.equal((await request(script)).headers.get("cache-control"), "public, max-age=31536000, immutable");
	assert.equal((await request("/favicon.svg")).headers.get("cache-control"), "public, max-age=2592000");
	assert.match((await request("/dashboard")).headers.get("x-robots-tag"), /noindex/);
	// MCP loads on its first request, not at Worker startup (see createApp); both of its routes must still answer.
	response = await request("/.well-known/mcp/server-card.json");
	assert.equal(response.status, 200, await response.clone().text());
	assert.match((await response.json()).url, /\/mcp$/);
	response = await request("/mcp", {
		method: "POST",
		headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
		body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
	});
	assert.equal(response.status, 401, await response.clone().text());
	response = await request("/api/auth/sign-up/email", {
		method: "POST",
		headers: { "content-type": "application/json", origin },
		body: JSON.stringify({
			name: "Cloudflare smoke",
			email: "worker@example.invalid",
			username: "workersmoke",
			displayUsername: "workersmoke",
			password: "smoke-password-123",
		}),
	});
	assert.equal(response.status, 200, await response.clone().text());
	const cookie = response.headers
		.getSetCookie()
		.map((entry) => entry.split(";")[0])
		.join("; ");
	assert(cookie);
	const user = (await response.json()).user;
	const require = createRequire(resolve(root, "apps/server/package.json"));
	const { createORPCClient } = await import(pathToFileURL(require.resolve("@orpc/client")).href);
	const { RPCLink } = await import(pathToFileURL(require.resolve("@orpc/client/fetch")).href);
	const client = createORPCClient(
		new RPCLink({
			url: `${origin}/api/rpc`,
			headers: { cookie, origin },
			fetch: async (input, init) => {
				const outgoing = new Request(input, init);
				return harness.fetch(outgoing.url, {
					method: outgoing.method,
					headers: Object.fromEntries(outgoing.headers),
					signal: outgoing.signal,
					...(!["GET", "HEAD"].includes(outgoing.method) ? { body: await outgoing.arrayBuffer() } : {}),
				});
			},
		}),
	);
	// Native scheduled events run without an HTTP token, and repeated ticks cannot publish twice.
	assert.equal((await client.flags.get({})).careerSchedulingEnabled, true);
	assert.equal((await request("/api/career/run")).status, 404);
	// The tick below reaches this path through the SELF binding with its own token; from outside it isn't there.
	assert.equal((await request("/api/internal/scheduled", { method: "POST" })).status, 404);
	const applicationId = await client.applications.create({
		company: "Cron test company",
		role: "Reliability engineer",
	});
	const schedule = await client.career.saveSchedule({
		kind: "follow-up",
		applicationId,
		enabled: true,
		nextRunAt: new Date(Date.now() - 60_000),
		timezone: "UTC",
	});
	for (let tick = 0; tick < 2; tick++) {
		assert.equal((await worker.scheduled({ cron: "* * * * *" })).outcome, "ok");
	}
	const notifications = await client.career.notifications({});
	assert.equal(notifications.filter((notification) => notification.applicationId === applicationId).length, 1);
	assert.equal(
		(await client.career.schedules({})).find((saved) => saved.id === schedule.id).lastQueuedAt.getTime(),
		schedule.nextRunAt.getTime(),
	);
	await client.career.deleteSchedule({ id: schedule.id });
	await client.applications.delete({ id: applicationId });

	const id = await client.resume.create({ name: "Worker test", tags: [], withSampleData: true });
	const png = await readFile(resolve(root, "apps/web/public/pwa-64x64.png"));
	const upload = await client.storage.uploadFile(new File([png], "picture.png", { type: "image/png" }));
	// The IMAGES binding resizes uploads to JPEG, as sharp does on the Node server.
	assert.equal(upload.contentType, "image/jpeg");
	response = await request(new URL(upload.url).pathname);
	assert.equal(response.status, 200);
	assert.equal(response.headers.get("content-type"), "image/jpeg");
	assert.deepEqual([...Buffer.from(await response.arrayBuffer()).subarray(0, 3)], [0xff, 0xd8, 0xff]);
	const resume = await client.resume.getById({ id });
	resume.data.picture.url = upload.url;
	resume.data.picture.hidden = false;
	await client.resume.update({ id, isPublic: true, data: resume.data });
	const streamAbort = new AbortController();
	const events = await client.resume.updates.subscribe({ id }, { signal: streamAbort.signal });
	assert.equal((await events.next()).value.mutation, "sync");
	const nextEvent = events.next();
	// The first event is the initial DB snapshot; allow the following subscription handshake to finish.
	await setTimeout(100);
	await client.resume.patch({ id, operations: [{ op: "replace", path: "/basics/name", value: "Cloudflare Native" }] });
	const event = await Promise.race([
		nextEvent,
		setTimeout(10_000).then(() => {
			throw new Error("Resume update stream timed out");
		}),
	]);
	assert.equal(event.value.mutation, "patch");
	assert.equal(event.value.resumeId, id);
	streamAbort.abort();
	await events.return();
	response = await request(`/api/resumes/workersmoke/${resume.slug}/pdf`);
	assert.equal(response.status, 200, await response.clone().text());
	const pdf = Buffer.from(await response.arrayBuffer());
	assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
	assert(pdf.includes(Buffer.from("/Subtype /Image")), "Uploaded picture must be embedded in PDF");
	// Link-preview cards draw with resvg's WebAssembly, bundled beside the script: a PNG, never the banner fallback.
	const assertCard = async (path) => {
		const card = await request(path, { redirect: "manual" });
		assert.equal(card.status, 200, `${path} answered ${card.status} ${card.headers.get("location") ?? ""}`);
		assert.equal(card.headers.get("content-type"), "image/png");
		const bytes = Buffer.from(await card.arrayBuffer());
		assert.equal(bytes.subarray(1, 4).toString(), "PNG");
	};
	await assertCard(`/cards/workersmoke/${resume.slug}.png`);
	const verified = new Pool({ connectionString: databaseUrl.href });
	try {
		await verified.query(`UPDATE "user" SET email_verified = true WHERE username = 'workersmoke'`);
	} finally {
		await verified.end();
	}
	await client.portfolio.create({ sourceResumeId: id });
	await client.portfolio.setPublic({ isPublic: true });
	await assertCard("/cards/workersmoke.png");
	// A work's own page and its card (Phase 13, B2), then the password gate in front of both (B16).
	const work = (await client.portfolio.get({})).portfolio?.data.works.items.find(
		(item) => !item.hidden && item.title.trim(),
	);
	assert(work, "The sample resume's projects must give the portfolio a work");
	response = await request(`/workersmoke/work/${work.slug}`);
	assert.equal(response.status, 200, await response.clone().text());
	assert.match(
		await response.text(),
		new RegExp(`<link rel="canonical" href="${origin}/workersmoke/work/${work.slug}">`),
	);
	await assertCard(`/cards/workersmoke/work/${work.slug}.png`);
	// The portfolio's own photo, so the locked portfolio has a file to protect.
	const photo = await client.portfolio.uploadImage({ file: new File([png], "me.png", { type: "image/png" }) });
	const saved = (await client.portfolio.get({})).portfolio;
	assert(saved);
	await client.portfolio.update({
		expectedUpdatedAt: saved.updatedAt,
		data: {
			...saved.data,
			basics: { ...saved.data.basics, picture: { key: photo.key, width: 64, height: 64, alt: "" } },
		},
	});
	assert.equal((await request(`/${photo.key}`)).status, 200, "A published portfolio's photo is public");
	await client.portfolio.setPassword({ password: "smoke-password" });
	response = await request("/workersmoke", { headers: { "user-agent": "smoke" } });
	assert.equal(response.status, 401);
	assert.doesNotMatch(await response.text(), /Cloudflare Native|workersmoke resume/);
	assert.equal((await request(`/workersmoke/work/${work.slug}`)).status, 401);
	const locked = await request(`/cards/workersmoke/work/${work.slug}.png`, { redirect: "manual" });
	assert.equal(locked.status, 302, "A locked portfolio's work card is the banner");
	response = await request("/api/portfolio/workersmoke/unlock", {
		method: "POST",
		body: new URLSearchParams({ password: "smoke-password", next: `work:${work.slug}` }),
		redirect: "manual",
	});
	assert.equal(response.status, 303);
	assert.equal(response.headers.get("location"), `/workersmoke/work/${work.slug}`);
	const access = response.headers.get("set-cookie")?.split(";")[0] ?? "";
	assert.match(access, /^portfolio_access_/);
	assert.equal((await request(`/workersmoke/work/${work.slug}`, { headers: { cookie: access } })).status, 200);
	// Locked, the photo's bare address no longer works; the page opened with the cookie hands out a tokened one.
	assert.equal((await request(`/${photo.key}`)).status, 404);
	const unlocked = await (await request("/workersmoke", { headers: { cookie: access, "user-agent": "smoke" } })).text();
	const tokened = new RegExp(`/${photo.key.replaceAll("/", "\\/").replaceAll(".", "\\.")}\\?access=[\\d.a-f]+`).exec(
		unlocked,
	)?.[0];
	assert(tokened, "An unlocked page's photo carries its file token");
	response = await request(tokened);
	assert.equal(response.status, 200);
	assert.equal(response.headers.get("cache-control"), "private, no-cache");
	await client.portfolio.removePassword({});
	// The address checks behind link reading load and run under workerd (node:net BlockList).
	await assert.rejects(client.portfolio.unfurl({ url: "http://127.0.0.1/admin" }), (error) => {
		assert.equal(error.code, "PORTFOLIO_LINK_UNREADABLE");
		return true;
	});
	const updated = (await client.resume.getById({ id })).data;
	assert.equal(updated.basics.name, "Cloudflare Native");
	// Icon drawings load from Text modules beside the script; the same resume without icons draws less.
	updated.metadata.design.icons = { ...updated.metadata.design.icons, enabled: false };
	await client.resume.update({ id, data: updated });
	response = await request(`/api/resumes/workersmoke/${resume.slug}/pdf`);
	assert.equal(response.status, 200, await response.clone().text());
	assert(pdf.length > (await response.arrayBuffer()).byteLength, "Resume icons must draw in Worker PDFs");
	const thread = await client.agent.threads.start({ resumeId: id });
	const send = (text, signal) =>
		client.agent.messages.send(
			{
				threadId: thread.id,
				message: { id: randomBytes(12).toString("hex"), role: "user", parts: [{ type: "text", text }] },
				context: { document: false, posting: false },
			},
			{ signal },
		);
	const reply = await send("Reply without the document", AbortSignal.timeout(15_000));
	let transcript = "";
	for await (const chunk of reply) transcript += chunk;
	assert.match(transcript, /text-delta/);
	let conversation = await client.agent.threads.get({ id: thread.id });
	assert.equal(conversation.thread.activeRunId, null);
	assert(
		conversation.messages.some(
			(message) =>
				message.role === "assistant" &&
				message.parts.some((part) => part.type === "text" && part.text.includes("left the document out")),
		),
	);
	const replyAbort = new AbortController();
	const slow = await send("Reply slowly", replyAbort.signal);
	for await (const chunk of slow) {
		if (chunk.includes("text-delta")) break;
	}
	replyAbort.abort();
	await client.agent.messages.stop({ threadId: thread.id });
	await slow.return();
	for (let attempt = 0; attempt < 50; attempt++) {
		conversation = await client.agent.threads.get({ id: thread.id });
		if (!conversation.thread.activeRunId) break;
		await setTimeout(100);
	}
	assert.equal(conversation.thread.activeRunId, null, "Stopping an assistant must release its claim");
	assert(
		conversation.messages.some(
			(message) =>
				message.role === "assistant" &&
				message.parts.some((part) => part.type === "text" && part.text.includes("word0")),
		),
		"Stopped assistant text must persist",
	);
	// Private R2 attachments must remain behind the owning session, even with spoofed forwarding headers.
	const bindings = await worker.getEnv();
	const attachment = `uploads/${user.id}/pictures/smoke.pdf`;
	await bindings.BUCKET.put(`production/${attachment}`, "private attachment");
	assert.equal((await request(`/${attachment}`, { headers: { "x-real-ip": "8.8.8.8" } })).status, 404);
	response = await request(`/${attachment}`, { headers: { cookie } });
	assert.equal(response.status, 200);
	assert.equal(await response.text(), "private attachment");
	await client.storage.deleteFile({ filename: upload.path });
	assert.equal((await request(new URL(upload.url).pathname)).status, 404);
	// Concurrent limits must remain atomic, and persisted state must survive eviction.
	const counter = bindings.COORDINATION.get(bindings.COORDINATION.idFromName("smoke-counter"));
	const consume = () =>
		counter
			.fetch("https://coordination/", {
				method: "POST",
				body: JSON.stringify({ operation: "consume", max: 5, window: 60_000 }),
			})
			.then((r) => r.json());
	assert.equal((await Promise.all(Array.from({ length: 20 }, consume))).filter((result) => result.allowed).length, 5);
	await worker.evictDurableObject("COORDINATION", { name: "smoke-counter" });
	assert.equal((await consume()).allowed, false);
	const state = bindings.COORDINATION.get(bindings.COORDINATION.idFromName("smoke-cancellation"));
	await state.fetch("https://coordination/", {
		method: "POST",
		body: JSON.stringify({ operation: "set", value: "stop", ttl: 100 }),
	});
	await setTimeout(150);
	assert.equal(
		await (
			await state.fetch("https://coordination/", { method: "POST", body: JSON.stringify({ operation: "get" }) })
		).json(),
		null,
	);
	console.log(
		"Cloudflare smoke passed: auth, native cron, transactions, R2 privacy, live updates, PDF pictures and icons, share cards, portfolio work pages and password gate, link checks, assistant streaming/stop, atomic limits, expiry.",
	);
} catch (error) {
	for (const log of harness?.getLogs() ?? []) {
		if (["error", "warn"].includes(log.level)) console.error(log.message);
	}
	throw error;
} finally {
	await harness?.close();
	await ai?.close();
	if (created) await admin.query(`DROP DATABASE "${databaseName}" WITH (FORCE)`);
	await admin.end();
	await rm(temporary, { recursive: true, force: true });
}
