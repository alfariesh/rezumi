import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as tables from "@rezumi/db/schema";
import { stallingProxy } from "../../testing/stalling-proxy";
import { fakeListing } from "./test-helpers";

const DEADLINE_MS = 1_000;

const fixture = vi.hoisted(() => ({ db: undefined as ReturnType<typeof drizzle> | undefined }));
vi.mock("@rezumi/db/client", () => ({
	get db() {
		return fixture.db;
	},
}));
vi.mock("@rezumi/env/server", async () => {
	const actual = await vi.importActual<typeof import("@rezumi/env/server")>("@rezumi/env/server");
	return { ...actual, env: { ...actual.env, TREG_API_KEY: "test-only-treg-token" } };
});
// The same code with a shorter deadline, so a stall takes a second instead of ten.
vi.mock("@rezumi/db/transaction", async (original) => {
	const actual = await original<typeof import("@rezumi/db/transaction")>();
	const transactionWithDeadline: typeof actual.transactionWithDeadline = (pool, callback, options) =>
		actual.transactionWithDeadline(pool, callback, { ...options, timeoutMs: DEADLINE_MS });
	return { ...actual, transactionWithDeadline };
});

const databaseUrl = process.env.INTEGRATIONS_TEST_DATABASE_URL ?? process.env.COVER_LETTER_TEST_DATABASE_URL;

/** 20:00 UTC, after the upkeep's hour. */
const NIGHT = new Date("2026-11-20T20:00:00.000Z");
const nextMinute = new Date(NIGHT.getTime() + 60_000);

/** One full page of Hirebase's closed-jobs feed: a listing Rezumi holds between 999 it has never seen. */
const page = Array.from({ length: 1000 }, (_, index) => ({ _id: index === 500 ? "hirebase-1" : `elsewhere-${index}` }));
const treg = {
	fetch: (() =>
		Promise.resolve(
			Response.json({ jobs: page, total_count: 1000, page: 1, limit: 1000, total_pages: 1 }),
		)) as typeof globalThis.fetch,
};

// Real PostgreSQL, opt-in only. Every table and FK comes from shipped migrations in a unique schema.
describe.skipIf(!databaseUrl)("daily job listing upkeep over a connection that stalls", () => {
	let run: typeof import("./maintenance").runJobListingJobs;
	let proxy: Awaited<ReturnType<typeof stallingProxy>>;
	let admin: Pool;
	let direct: Pool;
	let pool: Pool;
	const schemaName = `job_stall_test_${randomUUID().replaceAll("-", "")}`;

	const state = async () => (await drizzle({ client: direct }).select().from(tables.jobMaintenance))[0];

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
		run = (await import("./maintenance")).runJobListingJobs;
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
		await direct.query("TRUNCATE job_listing, job_maintenance CASCADE");
		const { externalId, title, company, location, description, postingUrl, raw } = fakeListing("hirebase", 1);
		await drizzle({ client: direct })
			.insert(tables.jobListing)
			.values({
				provider: "hirebase",
				externalId,
				title,
				company: { name: company.name },
				location: { text: location.text },
				description,
				postingUrl,
				raw,
				searchText: title,
				lastSeenAt: NIGHT,
				lastVerifiedAt: NIGHT,
			});
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		vi.spyOn(console, "info").mockImplementation(() => undefined);
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("sends the database only the closed jobs Rezumi holds", async () => {
		expect(await run({ now: NIGHT, treg })).toMatchObject({ completed: true, closed: 1 });
		expect(proxy.sent()).toContain("hirebase-1");
		expect(proxy.sent()).not.toContain("elsewhere-");
	});

	it.each([
		["taking the day's run", 'update "job_maintenance" set "lease_until"'],
		["reading the open listings", 'select "external_id" from "job_listing"'],
		["closing listings", 'update "job_listing" set "closed_at"'],
		["saving the feed's page", 'update "job_maintenance" set "next_page"'],
		["deleting closed listings", 'delete from "job_listing"'],
	])("finishes the day in the same tick when %s stalls", async (_step, text) => {
		void proxy.stallOn(text);
		const startedAt = Date.now();
		expect(await run({ now: NIGHT, treg })).toMatchObject({ ran: true, completed: true, closed: 1 });
		expect(Date.now() - startedAt).toBeLessThan(DEADLINE_MS * 2.5);
		expect(proxy.stalledCount()).toBe(1);
		// Counted once, though the work ran twice.
		expect(await state()).toMatchObject({ closed: 1, nextPage: null, leaseUntil: null });
		expect(await direct.query("SELECT 1 FROM job_listing")).toMatchObject({ rowCount: 0 });
	});

	it("finishes the day in the same tick when the connection closes in the middle of its work", async () => {
		void proxy.stallOn('update "job_listing" set "closed_at"', { failure: "dropped" });
		expect(await run({ now: NIGHT, treg })).toMatchObject({ ran: true, completed: true, closed: 1 });
		expect(proxy.stalledCount()).toBe(1);
		expect(await state()).toMatchObject({ closed: 1, nextPage: null, leaseUntil: null });
	});

	it("leaves the day to the next tick when the retry stalls too", async () => {
		void proxy.stallOn('update "job_listing" set "closed_at"', { times: 2 });
		await expect(run({ now: NIGHT, treg })).rejects.toThrow();
		expect(proxy.stalledCount()).toBe(2);
		expect(await state()).toMatchObject({ closed: 0, nextPage: 1, leaseUntil: null });

		expect(await run({ now: nextMinute, treg })).toMatchObject({ completed: true, closed: 1 });
	});

	it("doesn't hold the day when the claim was saved but its answer got lost", async () => {
		void proxy.stallOn("commit", { failure: "unanswered" });
		await expect(run({ now: NIGHT, treg })).rejects.toMatchObject({ code: "STALLED" });
		expect(proxy.stalledCount()).toBe(1);
		expect(await state()).toMatchObject({ day: "2026-11-20", leaseUntil: null });

		expect(await run({ now: nextMinute, treg })).toMatchObject({ completed: true, closed: 1 });
	});
});
