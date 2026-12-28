import type { db } from "./client";
import type { Pool } from "pg";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { authRelations } from "./schema/auth";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

type DeadlineOptions = {
	/** Names the work in the log line of a failed attempt. */
	label: string;
	/** How long one attempt may take, from its connection to its commit. */
	timeoutMs?: number;
	/** How many times the work may run. */
	attempts?: number;
};

const DEADLINE_MS = 10_000;

/** An attempt that ran past its deadline: the connection stopped answering, or a lock was never released. */
export class TransactionStalledError extends Error {
	readonly code = "STALLED";

	constructor() {
		super("The database transaction stalled.");
		this.name = "TransactionStalledError";
	}
}

/**
 * The type and code of a database error, for logs. Never its message or the error itself: Drizzle puts the query's
 * parameters in both, and those are the person's resume.
 */
export function describeDatabaseError(error: unknown): { name: string; code: string } {
	let code = "UNKNOWN";
	let name = "Unknown";
	for (let current = error, depth = 0; current instanceof Error && depth < 5; current = current.cause, depth += 1) {
		name = current.name;
		if ("code" in current && typeof current.code === "string") code = current.code;
		else if (current.message.startsWith("Connection terminated")) code = "CONNECTION_TERMINATED";
	}
	return { name, code };
}

// The connection or the wait on it failed, not the work: the statement, idle-in-transaction and transaction timeouts,
// the server closing the connection, and a connection lost on the way.
const RETRYABLE = new Set([
	"STALLED",
	"57014",
	"25P03",
	"25P04",
	"57P01",
	"ECONNRESET",
	"EPIPE",
	"CONNECTION_TERMINATED",
	"CONNECTION_LOST",
]);

/**
 * A transaction that doesn't wait on a stalled connection. An attempt past its deadline is given up, its connection
 * thrown away, and the work runs again on a new one. PostgreSQL gets a slightly shorter limit for the same
 * transaction, so an abandoned attempt also lets go of its row locks instead of blocking the next one.
 *
 * `callback` can run more than once, so it must only write through `tx`. An abandoned attempt never sends its commit,
 * so it can't land later. Once the commit was sent its outcome is unknown, and the work isn't run again.
 */
export async function transactionWithDeadline<T>(
	pool: Pool,
	callback: (tx: Transaction, attempt: number) => Promise<T>,
	{ label, timeoutMs = DEADLINE_MS, attempts = 2 }: DeadlineOptions,
): Promise<T> {
	for (let attempt = 1; ; attempt += 1) {
		const startedAt = Date.now();
		const client = await pool.connect();
		let committing = false;
		let abandoned = false;
		let timer: ReturnType<typeof setTimeout> | undefined;
		// Drizzle rolls back when the work fails. On a lost connection that fails too, and its error hides the first one.
		let lost = false;
		const onLost = () => {
			lost = true;
		};
		client.on("error", onLost);

		try {
			const work = drizzle({ client, relations: authRelations }).transaction(async (tx) => {
				const serverLimit = String(Math.round(timeoutMs * 0.9));
				// Only `transaction_timeout` (PostgreSQL 17 and later) ends a transaction whose message stopped halfway; the
				// other two wait for the rest of it. Reading the names from pg_settings skips one the server doesn't have.
				await tx.execute(
					sql`select set_config(name, ${serverLimit}, true) from pg_settings where name in ('statement_timeout', 'idle_in_transaction_session_timeout', 'transaction_timeout')`,
				);
				const result = await callback(tx, attempt);
				// A reply that arrives just as the attempt is given up must not go on to commit.
				if (abandoned) throw new TransactionStalledError();
				committing = true;
				return result;
			});
			const deadline = new Promise<never>((_resolve, reject) => {
				timer = setTimeout(() => {
					abandoned = true;
					reject(new TransactionStalledError());
				}, timeoutMs);
			});
			return await Promise.race([work, deadline]);
		} catch (error) {
			const info = describeDatabaseError(error);
			if (lost && info.code === "UNKNOWN") info.code = "CONNECTION_LOST";
			if (!RETRYABLE.has(info.code)) throw error;

			abandoned = true;
			const retrying = !committing && attempt < attempts;
			console.warn(`[db] ${label} failed`, {
				...info,
				stage: committing ? "commit" : "work",
				attempt,
				durationMs: Date.now() - startedAt,
				retrying,
			});
			if (!retrying) throw error;
		} finally {
			clearTimeout(timer);
			client.off("error", onLost);
			// `true` closes the connection instead of returning it to the pool.
			client.release(abandoned);
		}
	}
}
