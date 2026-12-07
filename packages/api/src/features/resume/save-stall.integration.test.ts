import type { ResumeData } from "@rezumi/schema/resume/data";
import type { AddressInfo, Socket } from "node:net";
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { connect, createServer } from "node:net";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as tables from "@rezumi/db/schema";
import { defaultResumeData } from "@rezumi/schema/resume/default";

const DEADLINE_MS = 1_000;

const fixture = vi.hoisted(() => ({ db: undefined as ReturnType<typeof drizzle> | undefined }));
vi.mock("@rezumi/db/client", () => ({
	get db() {
		return fixture.db;
	},
}));
vi.mock("./events", () => ({ publishResumeUpdated: async () => undefined }));
// The same code with a shorter deadline, so a stall takes a second instead of ten.
vi.mock("@rezumi/db/transaction", async (original) => {
	const actual = await original<typeof import("@rezumi/db/transaction")>();
	const transactionWithDeadline: typeof actual.transactionWithDeadline = (pool, callback, options) =>
		actual.transactionWithDeadline(pool, callback, { ...options, timeoutMs: DEADLINE_MS });
	return { ...actual, transactionWithDeadline };
});

const databaseUrl = process.env.INTEGRATIONS_TEST_DATABASE_URL ?? process.env.COVER_LETTER_TEST_DATABASE_URL;

/**
 * PostgreSQL behind a connection that can stop halfway through a message. With `keepsServerSide`, the server's side of
 * a stalled connection stays open when the client leaves, as it can behind a pooler or a tunnel.
 */
async function stallingProxy(target: URL, keepsServerSide: boolean) {
	let pattern: string | undefined;
	let onStall: (() => void) | undefined;
	const held: { upstream: Socket; rest: Buffer[] }[] = [];
	const sockets = new Set<Socket>();

	const server = createServer((client) => {
		const upstream = connect(Number(target.port || 5432), target.hostname);
		let stalled: { upstream: Socket; rest: Buffer[] } | undefined;
		for (const socket of [client, upstream]) {
			sockets.add(socket);
			socket.on("error", () => undefined);
		}
		client.on("data", (chunk: Buffer) => {
			if (stalled) {
				stalled.rest.push(chunk);
				return;
			}
			const at = pattern === undefined ? -1 : chunk.indexOf(pattern);
			if (at === -1) {
				upstream.write(chunk);
				return;
			}
			pattern = undefined;
			// The message's last byte is missing, so PostgreSQL waits for it.
			const cut = chunk.length - 1;
			stalled = { upstream, rest: [chunk.subarray(cut)] };
			held.push(stalled);
			upstream.write(chunk.subarray(0, cut));
			onStall?.();
		});
		upstream.on("data", (chunk: Buffer) => client.write(chunk));
		client.on("close", () => {
			if (!stalled || !keepsServerSide) upstream.destroy();
		});
		upstream.on("close", () => client.destroy());
	});
	await new Promise<void>((resolve) => {
		server.listen(0, "127.0.0.1", resolve);
	});

	const url = new URL(target);
	url.hostname = "127.0.0.1";
	url.port = String((server.address() as AddressInfo).port);
	return {
		url: url.toString(),
		/** Stops the next connection that sends `text`. Resolves when it has. */
		stallOn: (text: string) => {
			pattern = text;
			return new Promise<void>((resolve) => {
				onStall = resolve;
			});
		},
		stalledCount: () => held.length,
		/** The stalled bytes arrive after all. */
		deliver: () => {
			for (const { upstream, rest } of held) if (!upstream.destroyed) upstream.write(Buffer.concat(rest));
		},
		reset: () => {
			pattern = undefined;
			for (const { upstream } of held.splice(0)) upstream.destroy();
		},
		close: () => {
			for (const socket of sockets) socket.destroy();
			server.close();
		},
	};
}

const named = (name: string): ResumeData => {
	const data = structuredClone(defaultResumeData);
	data.basics.name = name;
	return data;
};

// Real PostgreSQL, opt-in only. Every table and FK comes from shipped migrations in a unique schema.
describe.skipIf(!databaseUrl)("saving a resume over a connection that stalls", () => {
	let service: typeof import("./service").resumeService;
	let proxy: Awaited<ReturnType<typeof stallingProxy>>;
	let admin: Pool;
	let direct: Pool;
	let pool: Pool;
	const schemaName = `save_stall_test_${randomUUID().replaceAll("-", "")}`;
	const input = { id: "r1", userId: "alice", sessionId: "visit" };

	const savedName = async () => {
		const [row] = await drizzle({ client: direct }).select().from(tables.resume).where(eq(tables.resume.id, "r1"));
		return (row?.data as ResumeData | undefined)?.basics.name;
	};

	beforeAll(async () => {
		admin = new Pool({ connectionString: databaseUrl });
		await admin.query(`CREATE SCHEMA ${schemaName}`);
		const options = `-c search_path=${schemaName}`;
		direct = new Pool({ connectionString: databaseUrl, options });
		const migrations = new URL("../../../../../migrations/", import.meta.url);
		const directories = (await readdir(migrations, { withFileTypes: true }))
			.filter((entry) => entry.isDirectory() && /^\d+_/.test(entry.name))
			.map((entry) => entry.name)
			.sort();
		for (const directory of directories) {
			const file = new URL(`${directory}/migration.sql`, migrations);
			if (existsSync(file)) await direct.query((await readFile(file, "utf8")).replaceAll('"public".', ""));
		}
		// Before PostgreSQL 17 nothing ends a transaction stuck halfway through a message but its connection closing.
		const { rows } = await admin.query("SHOW server_version_num");
		proxy = await stallingProxy(new URL(databaseUrl as string), Number(rows[0].server_version_num) >= 170_000);
		// One connection, like a Worker request.
		pool = new Pool({ connectionString: proxy.url, options, max: 1, connectionTimeoutMillis: 3_000 });
		pool.on("error", () => undefined);
		pool.on("connect", (client) => client.on("error", () => undefined));
		fixture.db = drizzle({ client: pool });
		service = (await import("./service")).resumeService;
	}, 30_000);

	afterAll(async () => {
		proxy?.close();
		await pool?.end();
		await direct?.end();
		await admin?.query(`DROP SCHEMA IF EXISTS ${schemaName} CASCADE`);
		await admin?.end();
	});

	beforeEach(async () => {
		proxy.reset();
		await direct.query('TRUNCATE "user" CASCADE');
		const database = drizzle({ client: direct });
		await database.insert(tables.user).values({
			id: "alice",
			name: "Alice",
			email: "alice@example.test",
			username: "alice",
			displayUsername: "alice",
		});
		await database.insert(tables.resume).values({
			id: "r1",
			name: "Resume",
			slug: "resume",
			userId: "alice",
			data: named("Before"),
			updatedAt: new Date(Date.now() - 60_000),
		});
	});

	it("saves on a new connection, and the stalled one can't change anything later", async () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		void proxy.stallOn("Secret Name");

		const startedAt = Date.now();
		await service.update({ ...input, data: named("Secret Name") });
		expect(Date.now() - startedAt).toBeLessThan(DEADLINE_MS * 2.5);
		expect(proxy.stalledCount()).toBe(1);
		expect(await savedName()).toBe("Secret Name");

		await service.update({ ...input, data: named("Newer") });
		proxy.deliver();
		await new Promise((resolve) => {
			setTimeout(resolve, 300);
		});
		expect(await savedName()).toBe("Newer");

		expect(warn).toHaveBeenCalledWith("[db] resume save failed", expect.objectContaining({ retrying: true }));
		expect(JSON.stringify(warn.mock.calls)).not.toContain("Secret Name");
		warn.mockRestore();
	});

	it("doesn't run late over a newer save", async () => {
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const stalled = proxy.stallOn("for update");
		const old = service.update({ ...input, data: named("Old") }).then(
			() => "saved",
			(error: { code?: string }) => error.code,
		);
		await stalled;
		await drizzle({ client: direct })
			.update(tables.resume)
			.set({ data: named("Newer") })
			.where(eq(tables.resume.id, "r1"));

		expect(await old).toBe("INTERNAL_SERVER_ERROR");
		expect(await savedName()).toBe("Newer");
		vi.restoreAllMocks();
	});

	it("doesn't run again once the commit was sent", async () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
		void proxy.stallOn("commit");

		await expect(service.update({ ...input, data: named("Unknown") })).rejects.toMatchObject({
			code: "INTERNAL_SERVER_ERROR",
		});
		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn).toHaveBeenCalledWith(
			"[db] resume save failed",
			expect.objectContaining({ stage: "commit", retrying: false }),
		);
		expect(error).toHaveBeenCalledWith(
			"Couldn't update the resume.",
			expect.objectContaining({ durationMs: expect.any(Number) }),
		);
		vi.restoreAllMocks();

		// The next save gets through: the abandoned transaction has let go of the row.
		await service.update({ ...input, data: named("After") });
		expect(await savedName()).toBe("After");
	});

	it("finishes the save when only its history version stalls", async () => {
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		void proxy.stallOn('insert into "resume_version"');

		await expect(service.update({ ...input, data: named("Saved") })).resolves.toMatchObject({ id: "r1" });
		expect(proxy.stalledCount()).toBe(1);
		expect(await savedName()).toBe("Saved");
		vi.restoreAllMocks();
	});

	it("saves text holding characters PostgreSQL refuses, without them", async () => {
		await service.update({ ...input, data: named("A\0da \uD83D😀") });
		expect(await savedName()).toBe("Ada 😀");
	});
});
